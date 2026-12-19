/**
 * ============================================================================
 * server/game/rules/capture.js
 * ============================================================================
 * Capture rule.
 * ============================================================================
 */

const {

    SAFE_INDEXES

} = require("../path");

function captureTokens(players, currentPlayer, movedToken) {

    /*
     * Can't capture while still inside base.
     */

    if (movedToken.inBase) {

        return null;

    }

    /*
     * Safe squares cannot capture.
     */

    if (

        SAFE_INDEXES.includes(

            movedToken.position

        )

    ) {

        return null;

    }

    for (const player of players) {

        if (player.id === currentPlayer.id) {

            continue;

        }

        for (const token of player.tokens) {

            if (token.inBase) {

                continue;

            }

            if (token.finished) {

                continue;

            }

            if (

                token.position ===

                movedToken.position

            ) {

                token.reset();

                return token;

            }

        }

    }

    return null;

}

module.exports = {

    captureTokens

};
