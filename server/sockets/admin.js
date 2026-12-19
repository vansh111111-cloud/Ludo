/**
 * ============================================================================
 * server/sockets/admin.js
 * ============================================================================
 * Admin Dice Control
 * ============================================================================
 */
const onlineUsers =
    require("../online-users");
module.exports = function (io, socket) {

    socket.on(

        "adminDice",

        ({ roomId, value }) => {

            if (

                !socket.request.user ||

                socket.request.user.role !== "admin"

            ) {

                return;

            }

            if (

                value < 1 ||

                value > 6

            ) {

                return;

            }

            const GameManager =

                require("../game-manager");

            const game =

                GameManager.getGame(roomId);

            if (!game) {

                return;

            }

            game.nextDice = value;

            socket.emit(

                "adminDiceSet",

                {

                    value

                }

            );

        }

    );

};
