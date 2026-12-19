/**
 * ============================================================================
 * server/game/move-engine/base.js
 * ============================================================================
 *
 * Handles leaving the base.
 *
 * Rules:
 * - Token must be in BASE.
 * - Dice must be 6.
 * - Token enters the player's start square.
 * ============================================================================
 */

const {
    TOKEN_STATE
} = require("../constants");

/**
 * Move token out of base.
 *
 * Returns:
 *   true  -> token left base
 *   false -> no movement
 */

function leaveBase(

    player,

    token,

    dice,

    result

) {

    /*
     * Token is not inside base.
     */

    if (

        token.state !== TOKEN_STATE.BASE

    ) {

        return false;

    }

    /*
     * Need six.
     */

    if (

        dice !== 6

    ) {

        return false;

    }

    /*
     * Token enters board.
     */

    token.state = TOKEN_STATE.MAIN;

    token.pathIndex = player.startIndex;

    token.homeIndex = null;

    /*
     * Journey begins.
     */

    token.stepsMoved = 0;

    /*
     * Movement result.
     */

    result.moved = true;

    result.leftBase = true;

    /*
     * Standard Ludo rule:
     * Leaving base with 6 gives
     * another turn.
     */

    result.extraTurn = true;

    return true;

}

module.exports = {

    leaveBase

};
