const GameManager =
    require("../game-manager");
const onlineUsers =
    require("../online-users");
module.exports = function (

    io,

    socket

) {

    socket.on(

        "joinRoom",

        ({ roomId, userId }) => {

            socket.join(roomId);

            socket.data.roomId = roomId;

            socket.data.userId = userId;

        onlineUsers.set(

    userId,

    socket.id

);


            let game =

                GameManager.getGame(roomId);

            if (!game) {

                game =

                    GameManager.createGame(roomId);

            }

            game.sockets.set(

                userId,

                socket.id

            );

            let color = null;

            const players = [

                "red",

                "yellow"

            ];

            for (

                const c of players

            ) {

                if (

                    game.playerAssignments[c] === userId

                ) {

                    color = c;

                }

            }

            if (!color) {

                for (

                    const c of players

                ) {

                    if (

                        game.playerAssignments[c] === null

                    ) {

                        game.playerAssignments[c] = userId;

                        color = c;

                        break;

                    }

                }

            }

            if (!color) {

                socket.emit(

                    "roomFull"

                );

                return;

            }

            /*
             * Add player to board
             */

            const exists =

                game.board

                    .getPlayers()

                    .find(

                        p =>

                            p.id === userId

                    );

            if (!exists) {

                game.board.addPlayer({

                    id: userId,

                    username: userId,

                    socketId: socket.id,

                    color

                });

            }

            /*
             * Start automatically
             */

            if (

                game.board

                    .getPlayers()

                    .length === 2

            ) {

                game.board.start();

            }

            io.to(roomId).emit(

                "gameState",

                {

                    state:

                        game.board.serialize()

                }

            );

        }

    );

};
