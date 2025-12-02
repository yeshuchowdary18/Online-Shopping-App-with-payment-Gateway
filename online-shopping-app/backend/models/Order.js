import mongoose from 'mongoose';
export default mongoose.model('Order', new mongoose.Schema({userId:String,items:Array,totalAmount:Number,paymentStatus:String}));