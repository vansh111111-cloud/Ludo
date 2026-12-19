/**
 * ============================================================================
 * server/game/move-engine.js
 * ============================================================================
 */

const Path = require("./path");

const {

    MAIN_PATH_LENGTH,

    HOME_PATH_LENGTH,

    HOME_START_INDEX,

    FINISHED_INDEX

} = require("./constants");

class MoveEngine {

    move(player, token, dice) {

        /*
         * Token still inside base
         */

        if (token.pathIndex === null) {

            if (dice !== 6) {

                return false;

            }

            token.pathIndex = player.startIndex;

            token.inBase = false;

            return true;

        }

        /*
         * Already finished
         */

        if (token.finished) {

            return false;

        }

        /*
 * Already inside home lane
 */

if (token.homeSteps > 0) {

    if (token.homeSteps + dice > 6) {

        return false;

    }

    token.homeSteps += dice;

    token.pathIndex += dice;

    if (token.homeSteps === 6) {

        token.finished = true;

        token.pathIndex = 58;

    }

    return true;

}

/*
 * Normal movement
 */

let next = Path.advance(

    token.pathIndex,

    dice

);

/*
 * Home entry
 */

if (

    token.pathIndex <= player.homeEntrance.pathIndex &&

    next > player.homeEntrance.pathIndex

) {

    const extra =

        next -

        player.homeEntrance.pathIndex;

    if (extra > HOME_PATH_LENGTH) {

        return false;

    }

    token.homeSteps = extra;

    token.pathIndex =

        HOME_START_INDEX + extra - 1;

    if (extra === HOME_PATH_LENGTH) {

        token.finished = true;

        token.pathIndex = FINISHED_INDEX;

    }

    return true;

}

token.pathIndex = next;

return true;

    }

}

module.exports = new MoveEngine();
