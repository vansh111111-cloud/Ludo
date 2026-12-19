const bcrypt = require("bcryptjs");
const crypto = require("crypto");

const {
    User,
    PendingUser
} = require("../models");

const sendOtp = require("../utils/sendOtp");



/*
    POST /signup
*/

exports.signup = async(req,res)=>{

    try{


        const {
            username,
            email,
            password,
            confirmPassword
        } = req.body;



        // Basic validation

        if(!username || !email || !password || !confirmPassword){

            return res.status(400).send(
                "All fields are required"
            );

        }



        if(password !== confirmPassword){

            return res.status(400).send(
                "Passwords do not match"
            );

        }



        if(password.length < 8){

            return res.status(400).send(
                "Password must contain minimum 8 characters"
            );

        }



        const cleanEmail = email
        .toLowerCase()
        .trim();



        const cleanUsername = username
        .trim();



        // Check existing account

        const existingUser = await User.findOne({

            email:cleanEmail

        });



        if(existingUser){

            return res.status(400).send(
                "Email already registered"
            );

        }



        const existingUsername = await User.findOne({

            username:cleanUsername

        });



        if(existingUsername){

            return res.status(400).send(
                "Username already taken"
            );

        }



        // Remove old pending signup

        await PendingUser.deleteOne({

            email:cleanEmail

        });



        // Generate OTP

        const otp = Math.floor(
            100000 + Math.random()*900000
        ).toString();



        // Hash password

        const hashedPassword =
        await bcrypt.hash(password,12);



        // Hash OTP

        const hashedOtp =
        await bcrypt.hash(otp,12);



        // Save temporary user

        await PendingUser.create({

            username:cleanUsername,

            email:cleanEmail,

            password:hashedPassword,

            otp:hashedOtp,

            otpExpiresAt:
            new Date(Date.now()+3*60*1000)

        });



        // Send email

        await sendOtp(
            cleanEmail,
            cleanUsername,
            otp
        );



        return res.redirect(
            `/verify-otp?email=${cleanEmail}`
        );



    }catch(error){


        console.log(error);


        return res.status(500).send(
            "Server error"
        );


    }

};
/*
    POST /auth/verify-otp
*/

exports.verifyOtp = async(req,res)=>{

    try{


        const {
            email,
            otp
        } = req.body;



        if(!email || !otp){

            return res.status(400).send(
                "OTP required"
            );

        }



        const cleanEmail =
        email.toLowerCase().trim();



        // Find pending user

        const pendingUser =
        await PendingUser.findOne({

            email:cleanEmail

        });



        if(!pendingUser){

            return res.status(400).send(
                "Signup session expired. Please signup again."
            );

        }




        // Check OTP attempts

        if(pendingUser.otpAttempts >= 5){


            await PendingUser.deleteOne({

                email:cleanEmail

            });


            return res.status(429).send(
                "Too many OTP attempts. Signup again."
            );

        }




        // Check OTP expiry

        if(
            pendingUser.otpExpiresAt < new Date()
        ){

            return res.status(400).send(
                "OTP expired. Please request new OTP."
            );

        }





        // Compare OTP hash

        const otpMatch =
        await bcrypt.compare(
            otp,
            pendingUser.otp
        );




        if(!otpMatch){


            pendingUser.otpAttempts += 1;


            await pendingUser.save();



            return res.status(400).send(
                "Invalid OTP"
            );

        }




        // Create real user

        const user =
        await User.create({

            username:
            pendingUser.username,


            email:
            pendingUser.email,


            password:
            pendingUser.password,


            provider:"local"

        });





        // Delete temporary user

        await PendingUser.deleteOne({

            email:cleanEmail

        });




        // Create JWT

        const jwt = require("jsonwebtoken");


        const token =
        jwt.sign(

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





        // Store JWT cookie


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





        return res.redirect(
            "/dashboard"
        );



    }catch(error){


        console.log(error);


        return res.status(500).send(
            "Server error"
        );


    }

};
