/**
 * ============================================================================
 * server/sockets/movement.js
 * ============================================================================
 * Handles token movement.
 * Server authoritative.
 * ============================================================================
 */
const onlineUsers =
    require("../online-users");
const GameManager = require("../game-manager");

module.exports = function (io, socket) {

    socket.on(

        "moveToken",

        ({ roomId, tokenId }) => {

            const game =

                GameManager.getGame(roomId);

            if (!game) {

                return;

            }

            const board = game.board;

            /*
             * Must be player's turn.
             */

            const currentPlayer =

                board.getCurrentPlayer();

            if (

                !currentPlayer ||

                currentPlayer.id !== socket.data.userId

            ) {

                socket.emit(

                    "invalidTurn"

                );

                return;

            }

            /*
             * Dice must exist.
             */

            if (

                board.getDice() === null

            ) {

                return;

            }

            /*
             * Perform move.
             */

            const result =

                board.moveToken(

                    socket.data.userId,

                    tokenId

                );

            /*
             * Illegal move.
             */

            if (

                !result ||

                !result.moved

            ) {

                socket.emit(

                    "invalidMove"

                );

                return;

            }

            /*
             * Synchronize everyone.
             */

            io.to(roomId).emit(

                "gameState",

                {

                    state:

                        board.serialize(),

                    result

                }

            );

        }

    );

};
