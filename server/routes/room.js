const express = require("express");

const router = express.Router();

const GameManager = require("../game-manager");

/*
 * Create a private room
 */

router.post("/create", (req, res) => {

    const {

        userId,

        betAmount

    } = req.body;

    if (!userId) {

        return res.status(400).json({

            success: false

        });

    }

    const game =

        GameManager.createPrivateRoom(

            userId,

            betAmount

        );

    res.json({

        success: true,

        roomId: game.roomId

    });

});

/*
 * Join a private room
 */

router.post("/join", (req, res) => {

    const {

        roomId,

        userId

    } = req.body;

    const game =

        GameManager.joinPrivateRoom(

            roomId,

            userId

        );

    if (!game) {

        return res.status(404).json({

            success: false,

            message: "Room not found"

        });

    }

    res.json({

        success: true,

        roomId

    });

});

module.exports = router;
