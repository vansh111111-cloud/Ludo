const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({

    /* =====================================================
       RECEIVER
    ===================================================== */

    receiver:{

        type:mongoose.Schema.Types.ObjectId,

        ref:"User",

        required:true,

        index:true

    },



    /* =====================================================
       SENDER
    ===================================================== */

    sender:{

        type:mongoose.Schema.Types.ObjectId,

        ref:"User",

        default:null

    },



    /* =====================================================
       NOTIFICATION
    ===================================================== */

    title:{

        type:String,

        required:true,

        trim:true,

        maxlength:100

    },

    message:{

        type:String,

        required:true,

        trim:true,

        maxlength:500

    },



    /* =====================================================
       TYPE
    ===================================================== */

    type:{

        type:String,

        enum:[

            "friend_request",

            "friend_accepted",

            "game_request",

            "game_started",

            "game_completed",

            "wallet_credit",

            "wallet_debit",

            "deposit",

            "withdraw",

            "system",

            "admin",

            "promotion"

        ],

        default:"system"

    },



    /* =====================================================
       RELATED DATA
    ===================================================== */

    room:{

        type:mongoose.Schema.Types.ObjectId,

        ref:"Room",

        default:null

    },

    game:{

        type:mongoose.Schema.Types.ObjectId,

        ref:"Game",

        default:null

    },

    transaction:{

        type:mongoose.Schema.Types.ObjectId,

        ref:"Transaction",

        default:null

    },



    /* =====================================================
       STATUS
    ===================================================== */

    isRead:{

        type:Boolean,

        default:false

    },

    isDeleted:{

        type:Boolean,

        default:false

    },



    /* =====================================================
       ACTION BUTTON
    ===================================================== */

    actionText:{

        type:String,

        default:null

    },

    actionUrl:{

        type:String,

        default:null

    }

},{
    timestamps:true
});

module.exports = mongoose.model("Notification", notificationSchema);
