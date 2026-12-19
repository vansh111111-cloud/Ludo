const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema({

    /* =====================================================
       ROOM DETAILS
    ===================================================== */

    roomId:{

        type:String,

        required:true,

        unique:true

    },

    roomCode:{

        type:String,

        required:true,

        unique:true

    },



    /* =====================================================
       PLAYERS
    ===================================================== */

    host:{

        type:mongoose.Schema.Types.ObjectId,

        ref:"User",

        required:true

    },

    opponent:{

        type:mongoose.Schema.Types.ObjectId,

        ref:"User",

        default:null

    },



    /* =====================================================
       GAME SETTINGS
    ===================================================== */

    gameType:{

        type:String,

        enum:[
            "classic"
        ],

        default:"classic"

    },

    entryFee:{

        type:Number,

        default:0,

        min:0

    },

    prizePool:{

        type:Number,

        default:0,

        min:0

    },



    /* =====================================================
       ROOM STATUS
    ===================================================== */

    status:{

        type:String,

        enum:[
            "waiting",
            "matched",
            "playing",
            "completed",
            "cancelled",
            "expired"
        ],

        default:"waiting"

    },



    /* =====================================================
       ROOM OPTIONS
    ===================================================== */

    maxPlayers:{

        type:Number,

        default:2

    },

    isPrivate:{

        type:Boolean,

        default:false

    },

    password:{

        type:String,

        default:null

    },



    /* =====================================================
       TIMER
    ===================================================== */

    expiresAt:{

        type:Date,

        default:null

    },

    startedAt:{

        type:Date,

        default:null

    },

    endedAt:{

        type:Date,

        default:null

    }

},{
    timestamps:true
});


module.exports = mongoose.model("Room", roomSchema);
