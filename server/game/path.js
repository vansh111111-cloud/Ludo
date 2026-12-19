/**
 * -----------------------------------------------------------------------------
 * server/game/path.js
 * -----------------------------------------------------------------------------
 *
 * Path Engine
 *
 * Responsible ONLY for movement on the canonical path.
 *
 * It NEVER knows about:
 *
 * • dice
 * • turns
 * • captures
 * • players
 * • wins
 *
 * It only answers:
 *
 * "Where does this token go?"
 *
 * -----------------------------------------------------------------------------
 */

const BoardData =
    require("./board-data");

class Path {

    constructor() {

        this.path =
            BoardData.getPath();

        this.pathLength =
            this.path.length;

    }

    /**
     * Total path squares.
     */

    size() {

        return this.pathLength;

    }

    /**
     * Cell at index.
     */

    get(index) {

        if (

            index < 0 ||

            index >= this.pathLength

        ) {

            return null;

        }

        return this.path[index];

    }

    /**
     * Next path index.
     */

    next(index) {

        return (index + 1)

            % this.pathLength;

    }

    /**
     * Previous path index.
     */

    previous(index) {

        if (index === 0) {

            return this.pathLength - 1;

        }

        return index - 1;

    }

    /**
     * Move N steps.
     */

    advance(index, steps) {

        let current = index;

        for (

            let i = 0;

            i < steps;

            i++

        ) {

            current =

                this.next(current);

        }

        return current;

    }

    /**
     * Cell from index.
     */

    cell(index) {

        return this.get(index);

    }

}

module.exports =

    new Path();
