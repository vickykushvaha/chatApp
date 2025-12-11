import jwt from 'jsonwebtoken'

export const isRegister=(req,res,next)=>{
    try{
       const token=req.cookies.token || req.headers['authorization'].replace("Bearer ","");


    
       if(!token){
        return res.status(500).json({message:"token not found"})
       }

      const tokenData=jwt.verify(token,process.env.JWT_SECRET);
    //   console.log(tokenData);

    //   vvi ////////////////////////// 
      req.user=tokenData;
     

      
        
    }catch(error){
        return res.status(500).json({message:" please login or register"})
    }
    next()
}