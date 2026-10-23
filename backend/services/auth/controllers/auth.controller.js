import { getAuth } from "firebase-admin/auth";
import { app } from "../config/firebase.js";
import User from "../models/user.model.js";
import crypto from "crypto";

import redis from "../../../shared/redis/redis.js";

export const login = async (req, res) => {
  
  try {
    // console.log("zero")
    const { token } = req.body;
    const decoded = await getAuth().verifyIdToken(token);

    let user = await User.findOne({ firebaseUid: decoded.uid });
    
    // console.log("first ")
    if (!user) {
      user = await User.create({
        firebaseUid: decoded.uid,
        email: decoded.email,
        name: decoded.name,
        avatar: decoded.picture,
      });
    }



    const sessionId = crypto.randomUUID();
// console.log("second")

 try{ 
  await redis.set(`session-${sessionId}`,JSON.stringify({
    userId:user._id,
    name:user.name,
    email:user.email,
    avatar:user.avatar
   }),"EX",7*24*60*60) 
  }


  catch(error){
    console.log(error)
  }
// console.log("session created",sessionId)

  
    res.cookie("session", sessionId, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge:7*24*60*60*1000, // 7 days
    });


  // console.log("COOKIE HEADER:", res.getHeader("Set-Cookie"));

return res.status(200).json({ message: "Login successful", user });

  } catch (error) {
console.log("error")
return res.status(500).json({ message: "Login failed", error: error.message });

  }
};


export const logOut=async (req,res)=>{


  try{
    const sessionId=req.cookies?.session
    await redis.del(`session-${sessionId}`)

res.clearCookie("session")
return res.status(200).json({message:"logout successfully"})
  } catch(error){
   return res.status(500).json({message: `login error ${error}`})
  }
}
