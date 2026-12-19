/**
 * ============================================================================
 * server/game/move-engine/index.js
 * ============================================================================
 *
 * Central movement engine.
 *
 * Every token movement MUST pass through here.
 *
 * Order:
 *
 * 1. Leave Base
 * 2. Home Lane
 * 3. Enter Home
 * 4. Main Path
 * 5. Capture
 *
 * ============================================================================
 */

const MoveResult = require("./result");

const {

    leaveBase

} = require("./base");

const {

    moveInsideHome,

    enterHome

} = require("./home");

const {

    moveOnMainPath

} = require("./movement");

const {

    capture

} = require("./capture");

class MoveEngine {

    move({

        board,

        player,

        token,

        dice

    }) {

        const result =

            new MoveResult();

        /*
         * -----------------------------------------
         * 1. Leave Base
         * -----------------------------------------
         */

        if (

            leaveBase(

                player,

                token,

                dice,

                result

            )

        ) {

            return result;

        }

        /*
         * -----------------------------------------
         * 2. Already inside Home
         * -----------------------------------------
         */

        if (

            moveInsideHome(

                token,

                dice,

                result

            )

        ) {

            return result;

        }

        /*
         * -----------------------------------------
         * 3. Enter Home
         * -----------------------------------------
         */

        if (

            enterHome(

                token,

                dice,

                result

            )

        ) {

            return result;

        }

        /*
         * -----------------------------------------
         * 4. Normal Movement
         * -----------------------------------------
         */

        if (

            moveOnMainPath(

                token,

                dice,

                result

            )

        ) {

            /*
             * -------------------------------------
             * 5. Capture
             * -------------------------------------
             */

            capture({

                board,

                player,

                token,

                result

            });

            return result;

        }

        /*
         * Invalid move.
         */

        return result.fail(

            "Illegal move"

        );

    }

}

module.exports =

    new MoveEngine();
