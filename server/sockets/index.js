
const registerMatch =
    require("./match");
const registerRoom = require("./room");
const onlineUsers =
    require("../online-users");
const registerDice = require("./dice");
/*const registerMatchmaking =
    require("./matchmaking");*/
const registerMovement =
    require("./movement");
const registerDisconnect =
    require("./disconnect");
const registerAdmin =
    require("./admin");

module.exports = function (

    io,

    socket

) {

    console.log(

        "Socket Connected:",

        socket.id

    );

   const userId =
    socket.handshake.auth.userId;

if (userId) {

    onlineUsers.set(
        userId,
        socket.id
    );

    socket.data.userId =
        userId;

 }  socket.on(
    "disconnect",
    () => {

        const userId =
            socket.data.userId;

        if (!userId) {
            return;
        }

        if (
            onlineUsers.get(userId) ===
            socket.id
        ) {

            onlineUsers.delete(userId);

        }

        console.log(
            "Socket Disconnected:",
            socket.id
        );

    }
);

  registerDisconnect(

    io,

    socket

);

    registerRoom(

        io,

        socket

    );

    registerMatch(

    io,

    socket

);

    registerDice(

        io,

        socket

    );

    registerMovement(

        io,

        socket

    );

    registerAdmin(

        io,

        socket

    );
/*
   registerMatchmaking(

    io,

    socket

);
*/
};
