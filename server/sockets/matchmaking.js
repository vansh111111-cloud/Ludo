const Matchmaking =
    require("../matchmaking");
const onlineUsers =
    require("../online-users");
const MatchService =
    require("../services/match.service");

module.exports = function (

    io,

    socket

) {

    socket.on(

        "findMatch",

        async ({

            userId,

            betAmount

        }) => {

            try {

                const match =

                    Matchmaking.enqueue({

                        userId,

                        betAmount

                    });

                if (!match) {

                    socket.emit(

                        "waitingForOpponent"

                    );

                    return;

                }

                const game =

                    await MatchService.createMatch({

                        player1Id:

                            match.player1.userId,

                        player2Id:

                            match.player2.userId,

                        betAmount:

                            match.betAmount

                    });

                const socket1 =
    onlineUsers.get(match.player1.userId);

const socket2 =
    onlineUsers.get(match.player2.userId);

if (socket1) {

    io.to(socket1).emit(

        "matchFound",

        {

            roomId: game.roomId,

            playerColor: "red",

            opponentId: match.player2.userId,

            betAmount: match.betAmount

        }

    );

}

if (socket2) {

    io.to(socket2).emit(

        "matchFound",

        {

            roomId: game.roomId,

            playerColor: "yellow",

            opponentId: match.player1.userId,

            betAmount: match.betAmount

        }

    );

}

            }

            catch (err) {

                socket.emit(

                    "matchError",

                    {

                        message:

                            err.message

                    }

                );

            }

        }

    );

};
