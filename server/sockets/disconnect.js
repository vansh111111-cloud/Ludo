const GameManager =
    require("../game-manager");

const onlineUsers =
    require("../online-users");

module.exports = function (

    io,

    socket

) {

    socket.on(

        "disconnect",

        () => {

            const userId =
                socket.data.userId;

            const roomId =
                socket.data.roomId;

            if (userId) {

                onlineUsers.delete(userId);

            }

            if (roomId) {

                const game =
                    GameManager.getGame(roomId);

                if (game) {

                    game.sockets.delete(userId);

                }

            }

            console.log(

                "Disconnected:",

                socket.id

            );

        }

    );

};
