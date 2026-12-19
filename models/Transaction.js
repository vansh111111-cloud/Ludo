const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({

    /* =====================================================
       USER
    ===================================================== */

    user:{

        type:mongoose.Schema.Types.ObjectId,

        ref:"User",

        required:true,

        index:true

    },



    /* =====================================================
       TRANSACTION
    ===================================================== */

    transactionId:{

        type:String,

        required:true,

        unique:true

    },

    type:{

        type:String,

        enum:[
            "deposit",
            "withdraw",
            "game_entry",
            "game_win",
            "refund",
            "bonus",
            "referral_bonus",
            "admin_credit",
            "admin_debit"
        ],

        required:true

    },

    amount:{

        type:Number,

        required:true,

        min:0

    },



    /* =====================================================
       WALLET
    ===================================================== */

    openingBalance:{

        type:Number,

        required:true

    },

    closingBalance:{

        type:Number,

        required:true

    },



    /* =====================================================
       STATUS
    ===================================================== */

    status:{

        type:String,

        enum:[
            "pending",
            "success",
            "failed",
            "cancelled"
        ],

        default:"pending"

    },



    /* =====================================================
       PAYMENT
    ===================================================== */

    paymentGateway:{

        type:String,

        default:null

    },

    gatewayTransactionId:{

        type:String,

        default:null

    },



    /* =====================================================
       GAME
    ===================================================== */

    game:{

        type:mongoose.Schema.Types.ObjectId,

        ref:"Game",

        default:null

    },

       roomId:{
    type:String,
    default:null,
    index:true
},

   sessionId:{
    type:String,
    default:null,
    index:true
},

    /* =====================================================
       DESCRIPTION
    ===================================================== */

    description:{

        type:String,

        default:""

    },

      metadata:{
    type:Object,
    default:{}
},

    /* =====================================================
       ADMIN
    ===================================================== */

    createdBy:{

        type:mongoose.Schema.Types.ObjectId,

        ref:"User",

        default:null

    }

},{
    timestamps:true
});


module.exports = mongoose.model("Transaction", transactionSchema);
