import dayjs from 'dayjs';

import {createRequire} from 'module'; //imp mehtod
const require = createRequire(import.meta.url);

import Subscription from '../model/subscription.model.js';

//{Above method is used because}=> upstash use require, but we have specifed 'module (in pkg.json)' so we need to use import/export

const {serve} = require("@upstash/workflow/express");  
const REMINDERS = [7,5,2,1]
export const sendReminders= serve(async ()=>{
        const {subscriptionId} = context.requestPayload;
        const subscription = await fetchSubscription(context,subscriptionId)

        if(!subscription || subscription.status !== 'active') return;

        //can use new Date(), but using a light pkg "dayjs" to be more efficient
        const renewalDate = dayjs(subscription.renewalDate) ; //gives current date
   
        if(renewalDate.isBefore(dayjs())){
            console.log(`Renewal date has passed for subs ${subscriptionId}. Stopping workflow`)
            return;
        }

        for (const daysBefore of REMINDERS){
            const reminderDate = renewalDate.subtract(daysBefore, 'day');
            //i.e if the renewal date is 21feb, we will have reminders like 21-7=14 feb, 14-5= 9 feb, 9-2=7 feb etc
            if(reminderDate.isAfter(dayjs())){
                await sleepUntilReminder(context,`Reminder ${daysBefore} days before`, reminderDate)
            }
        
            await triggerReminder(context, `Reminder ${daysBefore} days before`)
        }
    });

const fetchSubscription = async (context,subscriptionId)=>{
    return await context.run('get subscription', ()=>{
        return Subscription.findById(subscriptionId).populate('user','name email')
    })
}

const sleepUntilReminder = async (context,label,date)=>{
    console.log(`Sleeping until ${label} reminder at ${date}`);
    await context.sleepUntil(label, date.toDate())
    
}

const triggerReminder = async (context, label)=>{
    return await context.run(label, ()=>{
        console.log(`Triggering ${label} reminder`);
        //Send emails...
        
    })
}