/**
 * ============================================================================
 * server/game/rules/turn.js
 * ============================================================================
 *
 * Handles turn progression.
 *
 * Rules:
 *
 * • Rolling a 6 → Extra turn
 * • Capture → Extra turn
 * • Triple 6 → Lose turn
 * • Otherwise → Next player
 * ============================================================================
 */

function nextTurn(board, result) {

    const state = board.state;

    const dice = state.currentDice;

    /*
     * Track consecutive sixes.
     */

    if (!state.sixCount) {

        state.sixCount = 0;

    }

    if (dice === 6) {

        state.sixCount++;

    }

    else {

        state.sixCount = 0;

    }

    /*
     * Triple six.
     */

    if (state.sixCount >= 3) {

        state.sixCount = 0;

        board.clearDice();

        state.nextTurn();

        return;

    }

    /*
     * Move engine already decides
     * if an extra turn exists.
     */

    if (result.extraTurn) {

        board.clearDice();

        return;

    }

    /*
     * Normal turn.
     */

    board.clearDice();

    state.nextTurn();

}

module.exports = {

    nextTurn

};
