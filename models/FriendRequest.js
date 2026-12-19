const mongoose = require("mongoose");

const friendRequestSchema = new mongoose.Schema({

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
       RECEIVER
    ===================================================== */

    receiver:{

        type:mongoose.Schema.Types.ObjectId,

        ref:"User",

        required:true,

        index:true

    },



    /* =====================================================
       STATUS
    ===================================================== */

    status:{

        type:String,

        enum:[
            "pending",
            "accepted",
            "rejected",
            "cancelled",
            "blocked"
        ],

        default:"pending"

    },



    /* =====================================================
       RESPONSE
    ===================================================== */

    respondedAt:{

        type:Date,

        default:null

    },



    /* =====================================================
       NOTES
    ===================================================== */

    message:{

        type:String,

        trim:true,

        maxlength:150,

        default:""

    },



    /* =====================================================
       FLAGS
    ===================================================== */

    isDeletedBySender:{

        type:Boolean,

        default:false

    },

    isDeletedByReceiver:{

        type:Boolean,

        default:false

    }

},{
    timestamps:true
});


/* =====================================================
   INDEXES
===================================================== */

// Prevent duplicate active friend requests
friendRequestSchema.index(
    {
        sender:1,
        receiver:1
    },
    {
        unique:true
    }
);

module.exports = mongoose.model(
    "FriendRequest",
    friendRequestSchema
);
