/**
 * ============================================================================
 * server/game/rules/move.js
 * ============================================================================
 */

const {

    START_INDEX,

    HOME_ENTRY,

    HOME_PATH,

    MAIN_PATH_LENGTH

} = require("../path");

function moveToken(player, token, dice) {

    /* ------------------------------
       Token inside base
    ------------------------------ */

    if (token.inBase) {

        if (dice !== 6) {

            return false;

        }

        token.inBase = false;

        token.position = START_INDEX[player.color];

        return true;

    }

    /* ------------------------------
       Finished token
    ------------------------------ */

    if (token.finished) {

        return false;

    }

    /* ------------------------------
       Already inside home lane
    ------------------------------ */

    if (token.homeSteps > 0) {

        if (token.homeSteps + dice > 6) {

            return false;

        }

        token.homeSteps += dice;

        token.position += dice;

        if (token.homeSteps === 6) {

            token.finished = true;

        }

        return true;

    }

    /* ------------------------------
       Normal movement
    ------------------------------ */

    let newPos = token.position + dice;

    if (newPos >= MAIN_PATH_LENGTH) {

        newPos -= MAIN_PATH_LENGTH;

    }

    /*
     * Check if we crossed our home entry.
     */

    const entry = HOME_ENTRY[player.color];

    const crossed =

        (token.position <= entry && newPos > entry) ||

        (entry === 51 && newPos < token.position);

    if (crossed) {

        const extra =

            (token.position + dice) -

            (entry + 1);

        if (extra > 6) {

            return false;

        }

        token.homeSteps = extra;

        token.position =

            HOME_PATH[player.color][extra - 1];

        if (extra === 6) {

            token.finished = true;

        }

        return true;

    }

    token.position = newPos;

    return true;

}

module.exports = {

    moveToken

};
