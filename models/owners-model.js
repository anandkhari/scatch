const mongoose = require('mongoose')

mongoose.connect('mongodb:127.0.0.1:27017/scatch')

const ownerSchema = mongoose.Schema({
    fullname:{
        type:String,
        minLength:3,
        trim:true,
    },
    email:String,
    contact:Number,
    password:String,
    products:{
    type:Array,
    default:[],
    },
    isadmin:Boolean,
    picture:String,
});

module.exports = mongoose.module("owner",ownerSchema)