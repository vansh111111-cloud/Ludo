const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({

    /* =====================================================
       SENDER
    ===================================================== */

    sender:{

        type:mongoose.Schema.Types.ObjectId,

        ref:"User",

        required:true,

        index:true

    },



    /* =====================================================
       MESSAGE
    ===================================================== */

    message:{

        type:String,

        trim:true,

        maxlength:500,

        default:""

    },



    /* =====================================================
       MESSAGE TYPE
    ===================================================== */

    type:{

        type:String,

        enum:[
            "text",
            "game_request",
            "system",
            "emoji"
        ],

        default:"text"

    },



    /* =====================================================
       GAME REQUEST
    ===================================================== */

    betAmount:{

        type:Number,

        default:null,

        min:0

    },

    room:{

        type:mongoose.Schema.Types.ObjectId,

        ref:"Room",

        default:null

    },



    /* =====================================================
       REQUEST STATUS
    ===================================================== */

    requestStatus:{

        type:String,

        enum:[
            "pending",
            "accepted",
            "rejected",
            "expired",
            "cancelled"
        ],

        default:null

    },



    /* =====================================================
       MESSAGE STATUS
    ===================================================== */

    isEdited:{

        type:Boolean,

        default:false

    },

    isDeleted:{

        type:Boolean,

        default:false

    },



    /* =====================================================
       MODERATION
    ===================================================== */

    reportedCount:{

        type:Number,

        default:0

    },

    isHidden:{

        type:Boolean,

        default:false

    }

},{
    timestamps:true
});

module.exports = mongoose.model("Message", messageSchema);
