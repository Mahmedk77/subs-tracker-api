import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Subscription name is required'],
        trim: true,
        minLength: 2,
        maxLength: 100,
    },
    price: {
        type: Number,
        required: [true, 'Subscription price is required'],
        min: [0, 'Price must be greater than 0']
    },
    currency: {
        type: String,
        enum: ['USD', 'EUR', 'GBP','PKR'],  //enum means FIXED OPTIONS
        default: 'USD'
    },
    frequency: {
        type: String,
        enum: ['daily', 'weekly', 'monthly', 'yearly'],
    },
    category: {
        type: String,
        enum: ['sports', 'news', 'entertainment', 'lifestyle', 'technology', 'finance', 'politics', 'other'],
        required: true,
    },
    paymentMethod: {
        type: String,
        required: true,
        trim: true,
    },
    status: {
        type: String,
        enum: ['active', 'cancelled', 'expired'],
        default: 'active'
    },
    startDate: {
        type: Date,
        required: true,
        validate: {
            validator: (value) => value <= new Date(), // new Date is current date
            message: 'Start date must be in the past' // only shows up if the conditon gets false
        }
    },
    user: {
        type: mongoose.Schema.Types.ObjectId, //a moongose ID for relationships
        ref: 'User',
        required: true,
        index: true,
    },
    renewalDate:{
        type: Date,
        validate:{
            validator: function(value){   //anonymus func as we cant use this. with arrow
                return value>this.startDate
            },
            message: "Renewal date must be after the strat date"
        }
    }
}, { timestamps: true });


// This is a Mongoose middleware (hook) that runs before saving a document.
// If renewalDate is missing, it auto-calculates it using the frequency.
// If the calculated renewalDate is already in the past, it marks the status as 'expired'.
// next() moves to the next step (i.e., saving the document).
subscriptionSchema.pre('save', function (next) {
    if (!this.renewalDate) {
        const renewalPreiods = {
            daily: 1,
            weekly: 7,
            monthly: 30,
            yearly: 365,
        };

        this.renewalDate = new Date(this.startDate);
        this.renewalDate.setDate(this.renewalDate.getDate() + renewalPreiods[this.frequency]); //getDate gets the Numeric day of month (1-31)
    }

    if (this.renewalDate < new Date()) {
        this.status = 'expired';
    }
    next();
})

const Subscription = mongoose.model('Subscription', subscriptionSchema)
export default Subscription