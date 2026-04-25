const  userModel = require('../models/user.model')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')


const userRegister = async(req,res)=>{
    const { username, email, password, role="user" } = req.body

    const isUserAlreadyRegister = await userModel.findOne({
        $or:[
            { username },
            { email }
        ]
        
    })
    if(isUserAlreadyRegister)
    {
        return res.status(409).json({
            message:"user already exist"
        })
    }


    const hashed = await bcrypt.hash(password,10)

    const user = await userModel.create({
        username,
        email,
        password:hashed,
        role
    })

   const token =  jwt.sign({id : user._id, role:user.role },process.env.JWT_SECRET,{expiresIn:"7d"})

    res.cookie('token',token)  

    res.status(201).json({
        message:"user register successfully",
        user
    })

}


const loginUser = async(req,res)=>{

    const { username, email, password} = req.body

    const user = await userModel.findOne({
        $or:[
             { username },
            { email }
        ]
    })
    if(!user)
    {
        return res.status(401).json({
            message:"no user found. firsly register the user"                          // invalid credentials
        })
    }

    const isValidPassword = await bcrypt.compare(password, user.password)

    if(!isValidPassword)
    {
        return res.status(401).json({
            message:"invalid password"
        })
    }

    const token = jwt.sign({id: user._id, role:user.role}, process.env.JWT_SECRET,{expiresIn:"7d"})

    res.cookie('token',token)
    res.status(201).json({
        message:"User logIn successfully"
    })
}

const logoutUser = async(req,res)=>{
    res.clearCookie("token")

    res.status(200).json({
        message:"user logout successfully"
    })
}

module.exports = {
    userRegister,
    loginUser,
    logoutUser
}