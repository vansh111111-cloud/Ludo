const jwt = require("jsonwebtoken");
const User = require("../models/User");
module.exports = async (req, res, next) => {

    try {

        

        const token = req.cookies.token;

        

        if (!token) {
            
            return res.redirect("/login");
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        

        const user = await User.findById(decoded.id);

        

        if (!user) {
            console.log("User not found");
            return res.redirect("/login");
        }

        req.user = user;

        next();

    } catch (err) {

        console.log(err);

        res.clearCookie("token");

        return res.redirect("/login");

    }

};
