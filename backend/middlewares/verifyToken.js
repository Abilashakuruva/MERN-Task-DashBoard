
const User=require('../models/User');
const jwt=require('jsonwebtoken');
const dotEnv=require('dotenv');

dotEnv.config()

const secretKey=process.env.WhatIsYourName

const verifyToken=async(req,res,next)=>{
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({ error: "Authorization header missing" });
    }

  const token = authHeader.split(' ')[1];
    
    if(!token){
        return res.status(401).json({error:"Token is required"});
    }
    try {
        const decoded=jwt.verify(token,secretKey)
       
        
        req.user = {
      id: decoded.id,
      role: decoded.role
    };

        next()

        
    } catch (error) {        
        console.error(error);
        return res.status(500).json({ error: "Invalid token" });
    }
}

module.exports=verifyToken

