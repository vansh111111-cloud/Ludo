
const express = require("express");
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const router = express.Router();

/* Dashboard */



router.get(
    "/dashboard",
    auth,
    role("user", "admin"),
    (req, res) => {

        res.render("dashboard", {
            title: "Dashboard",
            user: req.user
        });

    }
);
module.exports = router;
