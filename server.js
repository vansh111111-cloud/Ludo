/**
 * ==========================================================
 * LUDO X
 * Main Server File
 * ==========================================================
 */

require("dotenv").config();
const connectDB = require("./config/database");
connectDB();
const express = require("express");
const http = require("http");
const path = require("path");
const { Server } = require("socket.io");
const MatchService =
    require("./server/services/match.service");
const app = express();
const server = http.createServer(app);
const GameManager = require("./server/game-manager");
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

const session = require("express-session");
const helmet = require("helmet");
const walletRoutes = require("./routes/wallet");
const cookieParser = require("cookie-parser");
app.use(cookieParser());
const dashboardRoutes = require("./routes/dashboard");
const authRoutes = require("./routes/auth");
const gameRoutes = require("./routes/game");
const roomRoutes =

    require("./server/routes/room");
const Matchmaking =
    require("./server/matchmaking");
/* =============================================
   APP CONFIG
========================================================== */
const registerSocketHandlers =
    require("./server/sockets");
const PORT = process.env.PORT || 3000;

/* ==========================================================
   MIDDLEWARE
========================================================== */
app.use((req, res, next) => {

    res.locals.user = req.user || null;

    next();

});

app.use("/match", require("./server/routes/match"));
app.use(

    "/data",

    express.static("data")
);
app.get("/", (req, res) => {

    res.redirect("/dashboard");

});


app.use(
    helmet({

        contentSecurityPolicy:{

            directives:{

                defaultSrc:["'self'"],

                scriptSrc:[
                    "'self'",
                    "'unsafe-inline'",
                    "https://www.google.com",
                    "https://www.gstatic.com"
                ],

                styleSrc:[
                    "'self'",
                    "'unsafe-inline'",
                    "https://fonts.googleapis.com"
                ],

                imgSrc:[
                    "'self'",
                    "data:",
                    "https://www.gstatic.com",
                    "https://www.google.com"
                ],

                frameSrc:[
                    "'self'",
                    "https://www.google.com"
                ],

                connectSrc:[
                    "'self'",
                    "https://www.google.com"
                ],

                fontSrc:[
                    "'self'",
                    "https://fonts.gstatic.com",
                    "data:"
                ]

            }

        }

    })
);


app.use(cookieParser())

app.use(session({

    secret: process.env.SESSION_SECRET,

    resave:false,

    saveUninitialized:false,

    cookie:{

        httpOnly:true,

        secure:false, // true after HTTPS deployment

        maxAge:1000 * 60 * 60 * 24

    }

}));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

/* ==========================================================
   GLOBAL VARIABLES
========================================================== */

app.use((req, res, next) => {

    // Will become true after login
    res.locals.user = null;

    next();

});

/* ==========================================================
   ROUTES
========================================================== */
app.use("/", dashboardRoutes);
app.use("/", authRoutes);
app.use("/", gameRoutes);
app.use(

    "/room",

    roomRoutes

);
app.use("/wallet", walletRoutes);
/* ==========================================================
   SOCKET.IO
========================================================== */

       /* ==========================================================
   SOCKET.IO
========================================================== */

io.on("connection", (socket) => {

    registerSocketHandlers(

        io,

        socket

    );

});

/* ==========================================================
   404
========================================================== */

app.use((req, res) => {

    res.status(404).send("404 | Page Not Found");

});

/* ==========================================================
   SERVER
========================================================== */

server.listen(PORT, () => {

    console.log("==================================");
    console.log("🚀 LUDO X SERVER STARTED");
    console.log(`🌐 http://localhost:${PORT}`);
    console.log("==================================");

});
