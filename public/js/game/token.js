/**
 * -----------------------------------------------------------------------------
 * public/js/game/token.js
 * -----------------------------------------------------------------------------
 * Represents one Ludo token.
 * -----------------------------------------------------------------------------
 */

export default class Token {

    /**
     * @param {string} color
     * @param {number} index
     */
    constructor(color, index) {

        this.id = `${color}-${index}`;

        this.color = color;

        // 0,1,2,3
        this.homeIndex = index;

        // Still inside base
        this.inBase = true;

        // Finished game
        this.finished = false;

        // Position on main path
        this.pathIndex = -1;

        // Position inside home column
        this.homePathIndex = -1;

    }

    /**
     * Leaves the base.
     */
    leaveBase(startIndex) {

        this.inBase = false;

        this.pathIndex = startIndex;

    }

    /**
     * Sends token back to base.
     */
    reset() {

        this.inBase = true;

        this.finished = false;

        this.pathIndex = -1;

        this.homePathIndex = -1;

    }

    /**
     * Move forward.
     */
    move(steps) {

        this.pathIndex += steps;

    }

}
