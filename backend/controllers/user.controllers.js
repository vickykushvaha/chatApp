import User from '../models/user.models.js'
import bcrypt  from 'bcrypt';
import jwt from 'jsonwebtoken'



export const register=async(req,res)=>{

    try{
        const {fullName,username,password,gender}=req.body;

        if(!username || !fullName || !password || !gender){
            return res.status(400).json({message:"all fields are required"})
        }


         const user=await User.findOne({username});
         if(user){
            return res.status(400).json({message:"user already exists"})
         }
        
        //  avatar 
        const avatarType=gender === "male"? "boy" :"girl";
        const avatar=`https://avatar.iran.liara.run/public/${avatarType}?username=${username}`

    //   hashpassword
    const hashpassword=await bcrypt.hash(password,10)

    // new user
     const newUser=await User.create({
        username,
        fullName,
        avatar,
        password:hashpassword,
        gender
     })
      await newUser.save();

    //  token using json webtoken (three things , .sign{_id and jwt_secret and expireIn})
      const tokenData={_id:newUser?._id}

    const token=jwt.sign(tokenData,process.env.JWT_SECRET,
        {expiresIn:process.env.JWT_EXPIRES})



     return res.status(200)
    .cookie("token",token,
        {expires:new Date(Date.now()+process.env.COOKIE_EXPIRE*24*60*60*1000 ),
        httpOnly:true,
        // secure:process.env.NODE_ENV === "production",

        secure:true,
        sameSite:'None',
        // secure: false,
        // sameSite: "Lax",
    })
    .json({message:"user register sucessfull",userData:{user:newUser,token}})


    }catch(error){
        return res.status(500).json({message:error.message})
    }

}





export const login=async(req,res)=>{

    try{
        const {username,password}=req.body;
        if(!username || !password){
            return res.status(400).json({message:'all fields are required'})
        }

        const user=await User.findOne({username});
        if(!user){
            return res.status(400).json({message:"user or pasword does not exists"})
        }

        const ismatch=await bcrypt.compare(password,user.password);
        if(!ismatch){
            return res.status(400).json({message:"user or pasword does not exists"})
        }

        // create token using jsonwebtoken
        const tokenData={_id:user?._id};
        const token=jwt.sign(tokenData,process.env.JWT_SECRET,{
            expiresIn:process.env.JWT_EXPIRES
        })

        return res.status(200)
        .cookie("token",token,
         {
                expires:new Date(Date.now()+process.env.COOKIE_EXPIRE*24*60*60*1000 ),
                httpOnly:true,
                // secure:process.env.NODE_ENV === "production",


                secure:true,
                sameSite:'None',
                // secure: false,
                //  sameSite: "Lax",
        })
        .json({message:"user login Sucessfull",userData:{user,token}})

    }catch(error){
        return res.status(500).json({message:error.message})
    }
}






export const userProfile= async(req,res)=>{
    try{
        const {_id}=req.user;
        const userProfile=await User.findById(_id);
        
        
        if(!userProfile){
            return res.status(400).json({message:"user not be found"})
        }

        return res.status(200).json({message:"user found",userProfile})

       
       
       
    }catch(error){
        return res.status(500).json({mesage:error.message})
    }
}



export const logout=async(req,res)=>{
    try{

       
            return res.status(200)
            .cookie('token',"",{
                expires:new Date(Date.now()),
                httpOnly:true
            })
            .json({message:"user logout sucessfull"})
        

    }catch(error){
        return res.status(500).json({message:error.message})
    }
}



export const allUser=async(req,res)=>{

    try{
        const {_id}=req.user;
        const allUser=await User.find({_id: { $ne: _id }});
        return res.status(200).json({message:"all user",allUser})

    }catch(error){
        return res.status(500).json({message:error.message})
    }
}