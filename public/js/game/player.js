/**
 * -----------------------------------------------------------------------------
 * public/js/game/player.js
 * -----------------------------------------------------------------------------
 * Represents one player.
 * -----------------------------------------------------------------------------
 */

import Token from "./token.js";

export default class Player {

    /**
     * @param {string} color
     * @param {string} name
     * @param {boolean} isComputer
     */
    constructor(color, name, isComputer = false) {

        this.color = color;

        this.name = name;

        this.isComputer = isComputer;

        this.finishedTokens = 0;

        this.tokens = [];

        // Create four tokens
        for (let i = 0; i < 4; i++) {

            this.tokens.push(
                new Token(color, i)
            );

        }

    }

    /**
     * Returns all tokens.
     */
    getTokens() {

        return this.tokens;

    }

    /**
     * Returns token by id.
     */
    getToken(id) {

        return this.tokens.find(
            token => token.id === id
        );

    }

    /**
     * Returns movable tokens.
     */
    getMovableTokens(dice) {

        return this.tokens.filter(token => {

            if (token.finished) {

                return false;

            }

            // Need a six to leave base
            if (token.inBase) {

                return dice === 6;

            }

            return true;

        });

    }

}
