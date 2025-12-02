import mongoose from 'mongoose';

const connectDB=async()=>{try{await mongoose.connect('mongodb://127.0.0.1:27017/shoppingApp');console.log('MongoDB Connected')}catch(e){console.log(e)}};export default connectDB;