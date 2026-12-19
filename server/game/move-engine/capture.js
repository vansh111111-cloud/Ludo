/**
 * ============================================================================
 * server/game/move-engine/capture.js
 * ============================================================================
 *
 * Capture Engine
 *
 * Responsible for:
 *   • Detecting captures
 *   • Respecting safe squares
 *   • Ignoring own tokens
 *   • Returning captured tokens to base
 * * ============================================================================
 */

const { canCapture } = require("./safe");

const {
    TOKEN_STATE
} = require("../constants");

/**
 * Send a token back to base.
 */

function resetToken(token) {

    token.state = TOKEN_STATE.BASE;

    token.pathIndex = null;

    token.homeIndex = null;

    token.stepsMoved = -1;

}

/**
 * Attempt captures after one token moves.
 */

function capture({

    board,

    player,

    token,

    result

}) {

    /*
     * Only tokens on the main path
     * can capture.
     */

    if (token.state !== TOKEN_STATE.MAIN) {

        return result;

    }

    /*
     * Safe cells never capture.
     */

    if (!canCapture(token)) {

        return result;

    }

    for (const opponent of board.getPlayers()) {

        /*
         * Ignore ourselves.
         */

        if (opponent.id === player.id) {

            continue;

        }

        for (const enemyToken of opponent.tokens) {

            /*
             * Enemy must also be capturable.
             */

            if (!canCapture(enemyToken)) {

                continue;

            }

            /*
             * Same board square?
             */

            if (

                enemyToken.pathIndex !==

                token.pathIndex

            ) {

                continue;

            }

            /*
             * Capture!
             */

            resetToken(enemyToken);

            result.captured.push({

                playerId: opponent.id,

                tokenId: enemyToken.id

            });

            /*
             * Ludo rule:
             * capture gives another turn.
             */

            result.extraTurn = true;

        }

    }

    return result;

}

module.exports = {

    capture,

    resetToken

};
