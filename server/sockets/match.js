/**
 * ---------------------------------------------------------
 * Multiplayer Match Socket
 * ---------------------------------------------------------
 */

const Matchmaking =
    require("../matchmaking");

const onlineUsers =
    require("../online-users");


module.exports = function (

    io,

    socket

) {

    /*
     * Find Match
     */

    socket.on(

        "findMatch",

        async ({ userId, betAmount }) => {


console.log(
    "FIND MATCH:",
    userId,
    betAmount
);
            try {

                if (!userId || !betAmount) {

                    socket.emit(

                        "matchError",

                        {
                            message:
                                "Invalid matchmaking request."
                        }

                    );

                    return;

                }


                /*
                 * Make sure this player
                 * is online.
                 */

                if (!onlineUsers.has(userId)) {

                    socket.emit(

                        "matchError",

                        {
                            message:
                                "Player is not online."
                        }

                    );

                    return;

                }


                /*
                 * Add player to queue.
                 */

                const match =
                    await Matchmaking.enqueue({



                        userId,

                        betAmount

                    });

console.log(
    "MATCH RESULT:",
    match
);


                /*
                 * Nobody found yet.
                 */

                if (!match) {

                    return;

                }


                /*
                 * Get both sockets.
                 */

                const socket1 =
                    onlineUsers.get(
                        match.player1.userId
                    );

                const socket2 =
                    onlineUsers.get(
                        match.player2.userId
                    );


                /*
                 * Match created successfully.
                 */

                if (socket1) {

                    io.to(socket1).emit(

                        "matchFound",

                        {

                            roomId:
                                match.roomId,

                            gameId:
                                match.game.gameId,

                            betAmount:
                                match.betAmount,

                            opponent:
                                match.player2

                        }

                    );

                }


                if (socket2) {

                    io.to(socket2).emit(

                        "matchFound",

                        {

                            roomId:
                                match.roomId,

                            gameId:
                                match.game.gameId,

                            betAmount:
                                match.betAmount,

                            opponent:
                                match.player1

                        }

                    );

                }

            }

            catch (err) {

                console.error(

                    "Matchmaking error:",

                    err

                );

                socket.emit(

                    "matchError",

                    {

                        message:
                            err.message ||
                            "Unable to find match."

                    }

                );

            }

        }

    );


    /*
     * Cancel Matchmaking
     */

    socket.on(

        "cancelMatchmaking",

        ({ userId }) => {

            if (!userId) {

                return;

            }

            Matchmaking.remove(userId);

        }

    );

};
