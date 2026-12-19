const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

    /* =====================================================
       AUTHENTICATION
    ===================================================== */

    username:{

        type:String,

        required:true,

        unique:true,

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

        unique:true,

        lowercase:true,

        trim:true

    },

    password:{

        type:String,

        default:null

    },

    provider:{

        type:String,

        enum:["local","google"],

        default:"local"

    },

    googleId:{

        type:String,

        default:null

    },

    isEmailVerified:{

        type:Boolean,

        default:false

    },



    /* =====================================================
       PROFILE
    ===================================================== */

    avatar:{

        type:String,

        default:"default.png"

    },

    bio:{

        type:String,

        default:"",

        maxlength:200

    },

    country:{

        type:String,

        default:"India"

    },

    language:{

        type:String,

        default:"English"

    },



    /* =====================================================
       PLAYER STATS
    ===================================================== */

    gamesPlayed:{

        type:Number,

        default:0

    },

    wins:{

        type:Number,

        default:0

    },

    losses:{

        type:Number,

        default:0

    },

    draws:{

        type:Number,

        default:0

    },

    currentRating:{

        type:Number,

        default:1000

    },

    highestRating:{

        type:Number,

        default:1000

    },



    /* =====================================================
       WALLET SUMMARY
    ===================================================== */

    walletBalance:{

        type:Number,

        default:0,

        min:0

    },

    totalDeposited:{

        type:Number,

        default:0

    },

    totalWithdrawn:{

        type:Number,

        default:0

    },

    totalWinnings:{

        type:Number,

        default:0

    },

    totalLosses:{

        type:Number,

        default:0

    },

  walletLocked:{

    type:Boolean,

    default:false

},
 
    currency:{

    type:String,

    default:"INR"

},

    /* =====================================================
       SECURITY
    ===================================================== */

    loginAttempts:{

        type:Number,

        default:0

    },

    lockUntil:{

        type:Date,

        default:null

    },

    twoFactorEnabled:{

        type:Boolean,

        default:false

    },

    trustedDevices:[{

        deviceId:String,

        platform:String,

        browser:String,

        lastLogin:Date

    }],



    /* =====================================================
       PRESENCE
    ===================================================== */

    isOnline:{

        type:Boolean,

        default:false

    },

    lastLogin:{

        type:Date,

        default:null

    },

    lastSeen:{

        type:Date,

        default:Date.now

    },



    /* =====================================================
       ACCOUNT STATUS
    ===================================================== */

    role:{

        type:String,

        enum:["user","admin"],

        default:"user"

    },

    status:{

        type:String,

        enum:[
            "active",
            "suspended",
            "banned"
        ],

        default:"active"

    }

},
{
    timestamps:true
});

module.exports = mongoose.model("User",userSchema);
