/**
 * ============================================================================
 * Move Result
 * ============================================================================
 *
 * Every movement operation returns this object.
 *
 * The server never returns booleans.
 * It returns exactly what happened.
 * ============================================================================
 */

class MoveResult {

    constructor() {

        /*
         * Was any movement made?
         */

        this.moved = false;

        /*
         * Token left base
         */

        this.leftBase = false;

        /*
         * Token entered home
         */

        this.enteredHome = false;

        /*
         * Token finished
         */

        this.finished = false;

        /*
         * Extra turn earned
         */

        this.extraTurn = false;

        /*
         * Captured tokens
         */

        this.captured = [];

        /*
         * Winner if match ended
         */

        this.winner = null;

        /*
         * Error message
         */

        this.error = null;

    }

    fail(message) {

        this.error = message;

        return this;

    }

}

module.exports = MoveResult;
