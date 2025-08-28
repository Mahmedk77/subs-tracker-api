import { Router } from "express";
import authorize from '../middlewares/auth.middleware.js'
import { createSubscription, getUserSubscriptions } from "../controller/subscription.controller.js";

const subscriptionRouter= Router();


subscriptionRouter.post('/', authorize, createSubscription)
subscriptionRouter.get('/user/:id', authorize , getUserSubscriptions)


subscriptionRouter.get('/', (req,res)=>res.send({title:'GET all subs'}))
subscriptionRouter.get('/:id', (req,res)=>res.send({title:'GET all subs details'}))
subscriptionRouter.put('/:id', (req,res)=>res.send({title:'UPDATE all subs'}))
subscriptionRouter.delete('/:id', (req,res)=>res.send({title:'DELETE all subs'}))
subscriptionRouter.put('/:id/cancel', (req,res)=>res.send({title:'CANCEL all subs'}))
subscriptionRouter.get('/upcoming-renewals', (req,res)=>res.send({title:'GET upcoming all subs'}))


export default subscriptionRouter