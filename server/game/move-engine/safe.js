/**
 * ============================================================================
 * server/game/move-engine/safe.js
 * ============================================================================
 *
 * Safe Cell Detection
 *
 * A token standing on a safe cell can NEVER be captured.
 *
 * Safe cells come ONLY from the canonical board JSON.
 * No hardcoded indices.
 * ============================================================================
 */

const BoardData = require("../board-data");

/**
 * Returns true if the supplied path index
 * is marked safe in the canonical board.
 */
function isSafeCell(pathIndex) {

    if (pathIndex === null || pathIndex === undefined) {

        return false;

    }

    const cell = BoardData.cell(pathIndex);

    if (!cell) {

        return false;

    }

    return cell.safe === true;

}

/**
 * Returns true if the token can be captured.
 */
function canCapture(token) {

    /*
     * Tokens outside the main path
     * cannot be captured.
     */

    if (token.state !== "main") {

        return false;

    }

    /*
     * Safe squares cannot be captured.
     */

    if (isSafeCell(token.pathIndex)) {

        return false;

    }

    return true;

}

/**
 * Returns true if the token is protected.
 */
function isProtected(token) {

    return !canCapture(token);

}

module.exports = {

    isSafeCell,

    canCapture,

    isProtected

};
