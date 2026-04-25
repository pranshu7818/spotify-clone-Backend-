const mongoose = require('mongoose')

const connectDb = async()=>{
   try {
     const connect = await mongoose.connect(process.env.MONGO_URI)
     console.log('connected to database')
   } catch (error) {
    console.log('error in database',error)
   }
}



module.exports = connectDb
