const express = require("express");
const auth = require("../middleware/auth");
const router = express.Router();

const User = require("../models/User");

router.get("/balance", auth , async (req, res) => {

    try {

        const user = await User.findById(req.user._id)
            .select("walletBalance");

        res.json({

            balance: user.walletBalance

        });

    }

    catch (err) {

        res.status(500).json({

            message: "Unable to fetch wallet."

        });

    }

});

module.exports = router;
