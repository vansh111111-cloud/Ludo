/**
 * ============================================================================
 * server/game/rules/winner.js
 * ============================================================================
 *
 * Winner Detection
 *
 * A player wins when ALL FOUR tokens
 * have reached TOKEN_STATE.FINISHED.
 * ============================================================================
 */

const {

    TOKEN_STATE,

    TOKENS_PER_PLAYER

} = require("../constants");

/**
 * Returns true if one player
 * has finished all tokens.
 */

function hasPlayerWon(player) {

    if (

        !player ||

        !Array.isArray(player.tokens)

    ) {

        return false;

    }

    if (

        player.tokens.length !==

        TOKENS_PER_PLAYER

    ) {

        return false;

    }

    return player.tokens.every(

        token =>

            token.state ===

            TOKEN_STATE.FINISHED

    );

}

/**
 * Returns the winning player
 * or null.
 */

function getWinner(players) {

    if (!Array.isArray(players)) {

        return null;

    }

    for (const player of players) {

        if (

            hasPlayerWon(player)

        ) {

            return player;

        }

    }

    return null;

}

module.exports = {

    hasPlayerWon,

    getWinner

};
