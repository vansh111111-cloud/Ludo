/**
 * ============================================================================
 * server/game/move-engine/home.js
 * ============================================================================
 *
 * Handles:
 *
 * MAIN -> HOME
 * HOME movement
 * FINISHED
 * ============================================================================
 */

const {

    TOKEN_STATE,

    FINISHED_INDEX

} = require("../constants");

/**
 * Enter home lane.
 */

function enterHome(

    token,

    dice,

    result

) {

    if (

        token.state !== TOKEN_STATE.MAIN

    ) {

        return false;

    }

    /*
     * Must cross the entrance.
     */

    if (

        token.stepsMoved + dice <= 51

    ) {

        return false;

    }

    /*
     * Exact movement only.
     */

    if (

        token.stepsMoved + dice >

        FINISHED_INDEX

    ) {

        return false;

    }

    token.state =

        TOKEN_STATE.HOME;

    token.pathIndex = null;

    token.stepsMoved += dice;

    token.homeIndex =

        token.stepsMoved - 52;

    result.moved = true;

    result.enteredHome = true;

    /*
     * Finished immediately?
     */

    if (

        token.stepsMoved ===

        FINISHED_INDEX

    ) {

        token.state =

            TOKEN_STATE.FINISHED;

        token.homeIndex = 5;

        result.finished = true;

    }

    return true;

}

/**
 * Move inside home lane.
 */

function moveInsideHome(

    token,

    dice,

    result

) {

    if (

        token.state !== TOKEN_STATE.HOME

    ) {

        return false;

    }

    /*
     * Exact roll only.
     */

    if (

        token.stepsMoved + dice >

        FINISHED_INDEX

    ) {

        return false;

    }

    token.stepsMoved += dice;

    token.homeIndex += dice;

    result.moved = true;

    /*
     * Reached finish?
     */

    if (

        token.stepsMoved ===

        FINISHED_INDEX

    ) {

        token.state =

            TOKEN_STATE.FINISHED;

        token.homeIndex = 5;

        result.finished = true;

    }

    return true;

}

module.exports = {

    enterHome,

    moveInsideHome

};
