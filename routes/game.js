const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

router.get(
    "/game/:roomId",auth,
    
    (req, res) => {

        res.render("game",{
            title:"LUDO X",
user: req.user,
role: req.user.role,
userId: req.user._id,

            username: req.user.username,
roomId: req.params.roomId
        });

    }
);

module.exports = router;
