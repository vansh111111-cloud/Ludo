/**
 * ============================================================================
 * server/sockets/dice.js
 * ============================================================================
 * Handles dice rolling.
 * ============================================================================
 */
const onlineUsers =
    require("../online-users");
module.exports = function (io, socket) {

    socket.on("rollDice", ({ roomId }) => {

        const GameManager = require("../game-manager");

        const game = GameManager.getGame(roomId);

        if (!game) return;

        const board = game.board;

        const currentPlayer = board.getCurrentPlayer();

        /*
         * Not your turn.
         */

        if (

            !currentPlayer ||

            currentPlayer.id !== socket.data.userId

        ) {

            socket.emit("invalidTurn");

            return;

        }

        /*
         * Already rolled.
         */

        if (board.getDice() !== null) {

            return;

        }

        let dice;

        /*
         * Admin forced dice.
         */

        if (game.nextDice !== null) {

            dice = game.nextDice;

            game.nextDice = null;

        }

        else {

            dice = board.rollDice();

        }

        /*
         * Send updated state.
         */

        io.to(roomId).emit("gameState", {

            state: board.serialize(),

            dice

        });

    });

};
