const mongoose = require("mongoose");

const pendingUserSchema = new mongoose.Schema({

    /* =====================================================
       ACCOUNT
    ===================================================== */

    username:{

        type:String,

        required:true,

        trim:true,

        minlength:3,

        maxlength:20

    },

    displayName:{

        type:String,

        default:""

    },

    email:{

        type:String,

        required:true,

        lowercase:true,

        trim:true,

        index:true

    },

    password:{

        type:String,

        required:true

    },



    /* =====================================================
       OTP
    ===================================================== */

    otp:{

        type:String,

        required:true

    },

    otpExpiresAt:{

        type:Date,

        required:true

    },

    otpAttempts:{

        type:Number,

        default:0

    },

    resendCount:{

        type:Number,

        default:0

    },



    /* =====================================================
       SECURITY
    ===================================================== */

    captchaVerified:{

        type:Boolean,

        default:false

    },

    ipAddress:{

        type:String,

        default:""

    },

    userAgent:{

        type:String,

        default:""

    },



    /* =====================================================
       STATUS
    ===================================================== */

    isVerified:{

        type:Boolean,

        default:false

    }

},{
    timestamps:true
});


/* =====================================================
   AUTO DELETE AFTER 15 MINUTES
===================================================== */

pendingUserSchema.index(
    {
        createdAt:1
    },
    {
        expireAfterSeconds:900
    }
);


module.exports = mongoose.model(
    "PendingUser",
    pendingUserSchema
);
