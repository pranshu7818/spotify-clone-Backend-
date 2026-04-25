const jwt = require('jsonwebtoken')



const authArtist = async(req,res,next)=>{

    const token = req.cookies.token
    if(!token)
    {
        return res.status(401).json({
            message:"token is missing"
        })
    }

   try {
    
     const decoded = jwt.verify(token, process.env.JWT_SECRET)

    if(decoded.role !== "artist")
    {
       return  res.status(403).json({
            message:"you don't have access"
        })
    }

    req.user = decoded;
    next();

   } catch (error) {
    console.log(error)
    return res.status(401),json({
        message:"unauthorized"
    })
   }
}

const authUser = async(req,res,next)=>{

    const token = req.cookies.token
    if(!token)
    {
        return res.status(401).json({
            message:"token is missing"
        })
    }
     try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        if(decoded.role !== "user" && decoded.role !== "artist")
        {
            return res.status(403).json({
                message:"unauthorized (you don't have access)"
            })
        }

        req.user = decoded
        
        next()

     } catch (error) {
        console.log(error)
        return res.status(401).json({
            message:"error in token"
        })
     }

}

module.exports = {
    authArtist,
    authUser
}