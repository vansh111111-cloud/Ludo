/**
 * ============================================================================
 * server/game/move-engine/movement.js
 * ============================================================================
 *
 * Handles movement on the MAIN PATH only.
 *
 * It DOES NOT:
 *   • leave base
 *   • enter home
 *   • move inside home
 *   • capture
 *
 * Those are handled by other modules.
 * ============================================================================
 */

const Path = require("../path");

const {
    TOKEN_STATE,
    MAIN_PATH_LENGTH
} = require("../constants");

/**
 * Move token on the main path.
 */

function moveOnMainPath(

    token,

    dice,

    result

) {

    /*
     * Token must be on main path.
     */

    if (

        token.state !== TOKEN_STATE.MAIN

    ) {

        return false;

    }

    /*
     * Home entry is handled
     * by home.js.
     */

    if (

        token.stepsMoved + dice > 51

    ) {

        return false;

    }

    /*
     * Advance on circular path.
     */

    token.pathIndex =

        Path.advance(

            token.pathIndex,

            dice

        );

    token.stepsMoved += dice;

    /*
     * Movement completed.
     */

    result.moved = true;

    return true;

}

module.exports = {

    moveOnMainPath

};
