const mongoose = require("mongoose");

const gameSchema = new mongoose.Schema({

    /* =====================================================
       GAME DETAILS
    ===================================================== */

    gameId:{

        type:String,

        required:true,

        unique:true

    },

    room:{

        type:mongoose.Schema.Types.ObjectId,

        ref:"Room",

        required:true

    },



    /* =====================================================
       PLAYERS
    ===================================================== */

    playerOne:{

        type:mongoose.Schema.Types.ObjectId,

        ref:"User",

        required:true

    },

    playerTwo:{

        type:mongoose.Schema.Types.ObjectId,

        ref:"User",

        required:true

    },



    /* =====================================================
       RESULT
    ===================================================== */

    winner:{

        type:mongoose.Schema.Types.ObjectId,

        ref:"User",

        default:null

    },

    loser:{

        type:mongoose.Schema.Types.ObjectId,

        ref:"User",

        default:null

    },

    isDraw:{

        type:Boolean,

        default:false

    },



    /* =====================================================
       MONEY
    ===================================================== */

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
       GAME STATUS
    ===================================================== */

    status:{

        type:String,

        enum:[
            "waiting",
            "started",
            "playing",
            "completed",
            "cancelled",
            "abandoned"
        ],

        default:"waiting"

    },



    /* =====================================================
       GAMEPLAY
    ===================================================== */

    currentTurn:{

        type:mongoose.Schema.Types.ObjectId,

        ref:"User",

        default:null

    },

    diceValue:{

        type:Number,

        default:0,

        min:0,

        max:6

    },



    /* =====================================================
       MATCH STATS
    ===================================================== */

    totalMoves:{

        type:Number,

        default:0

    },

    durationInSeconds:{

        type:Number,

        default:0

    },



    /* =====================================================
       SECURITY
    ===================================================== */

    isRanked:{

        type:Boolean,

        default:true

    },

    disputeRaised:{

        type:Boolean,

        default:false

    },



    /* =====================================================
       TIME
    ===================================================== */

    startedAt:{

        type:Date,

        default:null

    },

    finishedAt:{

        type:Date,

        default:null

    }

},{
    timestamps:true
});

module.exports = mongoose.model("Game", gameSchema);
