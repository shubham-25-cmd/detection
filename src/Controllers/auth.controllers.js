const usermodel = require("../models/user.models")  
const bcrypt = require('bcryptjs'); 
const jwt = require('jsonwebtoken');

async function register(req,res){
  const {username,email,password} = req.body;
  const isAlreadyRegistered = await usermodel.findOne({
    $or:[
      {username},
      {email}
    ]
})
if(isAlreadyRegistered){
  return res.status(400).json({
    message:'username or email already exists'
  })
}
const hashedPassword = await bcrypt.hash(password,10);

const user = await usermodel.create({
  username,
  email,
  password:hashedPassword
})
const token = jwt.sign({
  id:user._id,
  username: user.username
},process.env.JWT_SECRET,{
  expiresIn:'3d' 

}
)
res.cookie('token',token)
return res.status(201).json({
  message:'user registerd succesfully',
  user:{
    id:user._id,
    username:user.username,
    email:user.email  
  }
})
}
 async function login(req,res){
  const {email,password,username} = req.body;
  const user = await usermodel.findOne({
    $or:[
      {username},
      {email}
    ]
  })
  if(!user){
    return res.status(400).json({
      message:'invalid credentials',
    })
  }
  const passwordMatch = await bcrypt.compare(password,user.password);
  if(!passwordMatch){
      return res.status(400).json({
        message:'invalid credentials',
      })
    }
    const token = jwt.sign({
      id:user._id,
      username:user.username
    },process.env.JWT_SECRET,{
      expiresIn:'3d'      
    })
    res.cookie('token',token)
    return res.status(200).json({
      message:'login successful',
      user:{
        id:user._id,
        username:user.username,
        email:user.email
      }
    })
  }
 
module.exports = {register,login}