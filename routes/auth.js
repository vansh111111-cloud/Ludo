/**
 * ==========================================================
 * LUDO X
 * AUTH ROUTES
 * Secure Login System
 * ==========================================================
 */


const express = require("express");
const router = express.Router();

const bcrypt = require("bcryptjs");
const axios = require("axios");
const validator = require("validator");

const rateLimit = require("express-rate-limit");
const authController = require("../controllers/authController");

const User = require("../models/User");
const jwt = require("jsonwebtoken");
// Temporary user model
// Later replace with:
// const User = require("../models/User");




// ==========================================================
// LOGIN RATE LIMIT
// Prevent brute force attacks
// ==========================================================

const loginLimiter = rateLimit({

    windowMs: 15 * 60 * 1000,

    max: 5,

    message: {
        error: "Too many login attempts. Try again later."
    },

    standardHeaders: true,

    legacyHeaders: false

});

router.get("/signup", (req,res)=>{

    res.render("signup",{

        title:"Create Account"

    });

});

router.post(
    "/auth/signup",
    authController.signup
);

// GET VERIFY OTP PAGE

router.get("/verify-otp", (req,res)=>{


    const { email } = req.query;



    if(!email){

        return res.redirect("/signup");

    }



    res.render("verify-otp",{

        email

    });


});


router.post(
    "/auth/verify-otp",
    authController.verifyOtp
);
// ==========================================================
// GET LOGIN PAGE
// ==========================================================

router.get("/login", (req,res)=>{


    res.render("login",{

        title:"Login",

        error:null

    });


});





// ==========================================================
// POST LOGIN
// ==========================================================

router.post(
"/login",
loginLimiter,
async(req,res)=>{


try{


    const {
        email,
        password,
        "g-recaptcha-response": captchaToken

    } = req.body;



    // -------------------------------
    // Validate Input
    // -------------------------------


    if(!email || !password){


        return res.render("login",{

            title:"Login",

            error:"All fields are required"

        });


    }



    if(!validator.isEmail(email)){


        return res.render("login",{

            title:"Login",

            error:"Invalid email format"

        });


    }



    // -------------------------------
    // Verify CAPTCHA
    // -------------------------------


/*    if(!captchaToken){


        return res.render("login",{

            title:"Login",

            error:"Please verify captcha"

        });


    }

    const captchaResponse =
    await axios.post(

        "https://www.google.com/recaptcha/api/siteverify",

        null,

        {

            params:{

                secret:process.env.RECAPTCHA_SECRET_KEY,

                response:captchaToken

            }

        }

    );



    if(!captchaResponse.data.success){


        return res.render("login",{

            title:"Login",

            error:"Captcha verification failed"

        });


    }

*/

// -------------------------------
// Verify CAPTCHA
// -------------------------------

if (process.env.DISABLE_RECAPTCHA !== "true") {

    if (!captchaToken) {

        return res.render("login", {
            title: "Login",
            error: "Please verify captcha"
        });

    }

    const captchaResponse = await axios.post(
        "https://www.google.com/recaptcha/api/siteverify",
        null,
        {
            params: {
                secret: process.env.RECAPTCHA_SECRET_KEY,
                response: captchaToken
            }
        }
    );

    if (!captchaResponse.data.success) {

        return res.render("login", {
            title: "Login",
            error: "Captcha verification failed"
        });

    }

}


    // -------------------------------
    // Database User Search
    // -------------------------------


  

    const user = await User.findOne({
        email:email.toLowerCase().trim()
    });


    


  




    if(!user){

    return res.render("login",{
    
            title:"Login",
    
            error:"Invalid email or password"
    
        });
    
    }


        if(user.status !== "active"){
        
            return res.render("login",{
        
                title:"Login",
        
                error:"Account is not active"

        });


    }




    // -------------------------------
    // Compare Password
    // -------------------------------


    const passwordMatch =
    await bcrypt.compare(

        password,

        user.password

    );



    if(!passwordMatch){


        return res.render("login",{

            title:"Login",

            error:"Invalid email or password"

        });


    }




    // -------------------------------
    // Create Secure Session
    // -------------------------------


    const token = jwt.sign(
    
        {
            id:user._id,
            email:user.email,
            role:user.role
        },
    
        process.env.JWT_SECRET,
    
        {
            expiresIn:"7d"
        }
    
    );
    
    
    
    res.cookie(
    
        "token",
    
        token,
    
        {
    
            httpOnly:true,
    
            secure:
            process.env.NODE_ENV === "production",
    
            sameSite:"lax",
    
            maxAge:
            7*24*60*60*1000
    
        }
    
    );




    // Redirect Dashboard

    return res.redirect("/dashboard");





}catch(error){


    console.error(error);


    return res.status(500).render("login",{

        title:"Login",

        error:"Server error"

    });


}


});

router.get("/check-auth", (req, res) => {

 

    if (req.cookies.token) {

        return res.json({
            authenticated: true
        });

    }

    return res.json({
        authenticated: false
    });

});



// ==========================================================
// LOGOUT
// ==========================================================

router.get("/logout",(req,res)=>{


    req.session.destroy(()=>{


        res.clearCookie("connect.sid");


        res.redirect("/login");


    });



});





module.exports = router;
