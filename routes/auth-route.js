import express from "express";
import User from "../models/userModel.js"
import bcrypt from "bcrypt";
import nodemailer from 'nodemailer'

import { gustRoute , protectRoute} from "../middleware/authMiddleware.js"
const router = express.Router();




// const transporter = nodemailer.createTransport({
//   host: "smtp.ethereal.email",
//   port: 587,
//   secure: false, // true for 465, false for other ports
//   auth: {
//     user: "maddison53@ethereal.email",
//     pass: "jn7jnAPss4f63QBp6D",
//   },
// });

// Looking to send emails in production? Check out our Email API/SMTP product!
// Looking to send emails in production? Check out our Email API/SMTP product!
var transport = nodemailer.createTransport({
  host: "sandbox.smtp.mailtrap.io",
  port: 587,
  auth: {
    user: "2543ad53e1cb2f",
    pass: "475760ead7d1a4"
  }
});








router.get("/login",gustRoute, (req, res) => {
    res.render("login",{title:'Login Page' , active:'login'}); 
});

router.get("/register",gustRoute, (req, res) => {
    res.render("register",{title:'Register Page', active:'register'}); 
});
router.get("/forgot-password",gustRoute, (req, res) => {
    res.render("forgot-password",{title:'Forget password Page', active:'forget'}); 
});

// when check the emailfor forget pass page  send to reset pass ///
router.get("/reset-password/:token", gustRoute,async(req, res) => {
  const {token} =req.params;
  const user = await User.findOne({token});
    if(!user){
      req.flash('error', 'link expaied or Invalied');
    return  res.redirect('/forgot-password');
    }
      res.render("reset-password",{title:'Reset password Page', active:'reset',token}); 
});




router.get("/profile", protectRoute , (req, res) => {
    res.render("profile",{title:'profile', active:'profile'}); 
});



                            // handel user register  حفظ بيانات التسجيل 

router.post('/register',gustRoute, async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const userExists = await User.findOne({ email });

    if (userExists) {
      req.flash('error', 'User already exists with this email');
      return res.redirect('/register');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword,  // ✅ store hashed password
    });

    await user.save(); // always await save()
    req.flash('success', 'User registered successfully');
    res.redirect('/login');
  } catch (error) {
    console.error(error);
    req.flash('error', 'Something went wrong. Try again');
    res.redirect('/register');
  }
});


                            // handel login ///

router.post('/login',gustRoute, async (req,res)=>{
    const {email ,password}= req.body;

    try {
      const user = await User.findOne({email});
      if(user && await( bcrypt.compare(password,user.password))){
        req.session.user= user;
        res.redirect('/profile');
      }
      else{
        req.flash('error','Invalid email or password');
        res.redirect('/login')
      }
    } catch (error) {
      console.error(error);
    req.flash('error', 'Something went wrong. Try again');
    res.redirect('/login');
    }
})


          // handel logout ///

router.post('/logout', async (req, res) => {
  req.session.destroy();
  res.redirect('/login')
;
});

                      // handel for forget password ///////

// check if email in database 
router.post('/forgot-password', async (req,res)=>{
  const {email} = req.body;
  try {
    const user = await User.findOne({email});
    if(!user){
      req.flash('error','User not found with this email');
      return res.redirect('/forgot-password');
    }


       // sent random verfication  string 
        const token= Math.random().toString(36).slice(2);
    user.token = token;
    await user.save();



      // send verivication to the checkbox email 
    const info = await transport.sendMail({
      from: '"Elsadany" <elsadany11@gmail.com>',
      to: email,
      subject: "Password Reset",
      text: "Reset Your Password",
      html: `<p>Click this link to reset your password: 
<a href='http://localhost:3000/reset-password/${token}'>Reset Password</a>
             </p>
             <p>Thanks, don't do it again 😅</p>`,
    });

    if(info.messageId){
      req.flash('success','Password reset link has been sent to email');
    } else {
      req.flash('error','Error sending email');
    }
    res.redirect('/forgot-password');

  } catch (error) {
    console.error(error);
    req.flash('error', 'Something went wrong. Try again');
    res.redirect('/forgot-password');
  }
});



router.post('/reset-password',async(req,res)=>{
    const { token ,new_password,confirm_new_password}= req.body;
    try {
      const user = await User.findOne({token});
      
      if(!user){
          req.flash('error', 'invalid token');
      return res.redirect('/forgot-password');
      }

      if(new_password !== confirm_new_password){
      req.flash('error', 'Password  do not match');
        return res.redirect(`/reset-password/${token}`);
      }

      user.password= await bcrypt.hash(new_password,10);
      user.token=null;
      await user.save();
      req.flash('success','Password Reset successful ');
      res.redirect('/login');

    } catch (error) {
      
    console.error(error);
    req.flash('error', 'Something went wrong. Try again');
    res.redirect('/forgot-password');
    }
})




export default router ;
