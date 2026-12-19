const express = require("express");

const router = express.Router();

const User = require("../../models/User");

router.post("/check-wallet", async (req, res) => {

    try {

        const {

            betAmount

        } = req.body;

        const user = await User.findById(

            req.user._id

        ).select(

            "walletBalance"

        );

        if (!user) {

            return res.status(404).json({

                success: false,

                message: "User not found."

            });

        }

        if (user.walletBalance < betAmount) {

            return res.json({

                success: false,

                balance: user.walletBalance,

                message: "Insufficient balance."

            });

        }

        return res.json({

            success: true,

            balance: user.walletBalance

        });

    }

    catch (err) {

        console.error(err);

        return res.status(500).json({

            success: false,

            message: "Internal server error."

        });

    }

});

module.exports = router;
