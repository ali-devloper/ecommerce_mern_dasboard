const mongoose =require('mongoose')

const userSchema = ({
    name:String,
    email:String,
    password:String
})


module.exports =  mongoose.model('users',userSchema)