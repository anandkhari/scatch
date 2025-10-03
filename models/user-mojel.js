const mongoose = require('mongoose')

mongoose.connect('mongodb:127.0.0.1:27017/scatch')

const userSchema = mongoose.Schema({
    fullname:{
        type:String,
        minLength:3,
        trim:true,
    },
    email:String,
    contact:Number,
    password:String,
    cart:{
    type:Array,
    default:[],
    },
    isadmin:Boolean,
    orders:{
    type:Array,
    default:[],
    },
    picture:String,
});

module.exports = mongoose.module("user",userSchema)