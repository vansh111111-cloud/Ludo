/**
 * -----------------------------------------------------------------------------
 * public/js/game/computer-player.js
 * -----------------------------------------------------------------------------
 * Simple AI controller for the Classic Ludo game.
 *
 * Responsibilities:
 *  - Roll the dice
 *  - Select a legal token
 *  - Move the token
 *  - Wait between actions for a natural feel
 *
 * This file contains NO rendering code.
 * -----------------------------------------------------------------------------
 */

export default class ComputerPlayer {

    /**
     * @param {Board} board
     */
    constructor(board) {

        this.board = board;

        this.enabled = true;

        this.delay = 700;

        this.randomness = true;

    }

    /**
     * Wait helper.
     *
     * @param {number} ms
     * @returns {Promise<void>}
     */
    sleep(ms) {

        return new Promise(resolve => {

            setTimeout(resolve, ms);

        });

    }

    /**
     * Enable AI.
     */
    enable() {

        this.enabled = true;

    }

    /**
     * Disable AI.
     */
    disable() {

        this.enabled = false;

    }

    /**
     * Returns whether AI is enabled.
     *
     * @returns {boolean}
     */
    isEnabled() {

        return this.enabled;

    }

    /**
     * Sets thinking delay.
     *
     * @param {number} ms
     */
    setDelay(ms) {

        this.delay = Math.max(
            0,
            Number(ms) || 0
        );

    }

    /**
     * Returns the current player.
     *
     * @returns {Player}
     */
    getPlayer() {

        return this.board.getCurrentPlayer();

    }

    /**
     * Returns every movable token.
     *
     * @returns {Token[]}
     */
    getMovableTokens() {

        return this.board.getMovableTokens();

    }

    /**
     * Returns true if the current player
     * is controlled by the AI.
     *
     * @returns {boolean}
     */
    isMyTurn() {

        const player =
            this.getPlayer();

        return Boolean(
            player && player.isAI
        );

    }

}

    /* ---------------------------------------------------------------------- */
    /* AI Decision                                                             */
    /* ---------------------------------------------------------------------- */

    /**
     * Returns a score for a token.
     * Higher score = better move.
     *
     * @param {Token} token
     * @returns {number}
     */
    scoreToken(token) {

        let score = 0;

        if (token.inBase) {

            score += 100;

        }

        if (token.finished) {

            return -1;

        }

        if (token.isOnHomePath()) {

            score += 50;
            score += token.getHomeIndex() * 10;

        }

        if (token.isOnRing()) {

            score += token.step;

        }

        return score;

    }

    /**
     * Chooses the best movable token.
     *
     * @returns {Token|null}
     */
    chooseToken() {

        const tokens =
            this.getMovableTokens();

        if (tokens.length === 0) {

            return null;

        }

        if (
            this.randomness &&
            Math.random() < 0.15
        ) {

            return tokens[
                Math.floor(
                    Math.random() *
                    tokens.length
                )
            ];

        }

        let best = tokens[0];

        let bestScore =
            this.scoreToken(best);

        for (const token of tokens) {

            const score =
                this.scoreToken(token);

            if (score > bestScore) {

                best = token;
                bestScore = score;

            }

        }

        return best;

    }

    /**
     * Performs one complete AI turn.
     *
     * @returns {Promise<boolean>}
     */
    async playTurn() {

        if (!this.enabled) {
            return false;
        }

        if (!this.isMyTurn()) {
            return false;
        }

        await this.sleep(
            this.delay
        );

        this.board.rollDice();

        await this.sleep(
            this.delay
        );

        const token =
            this.chooseToken();

        if (!token) {

            this.board.clearDice();

            this.board.emit(
                "turnChanged",
                {
                    player:
                        this.board.getCurrentPlayer()
                }
            );

            return false;

        }

        this.board.move(token);

        return true;

    }

    /* ---------------------------------------------------------------------- */
    /* Configuration                                                           */
    /* ---------------------------------------------------------------------- */

    /**
     * Enables or disables random
     * decision making.
     *
     * @param {boolean} enabled
     */
    setRandomness(enabled) {

        this.randomness =
            Boolean(enabled);

    }

    /**
     * Returns whether random
     * decisions are enabled.
     *
     * @returns {boolean}
     */
    hasRandomness() {

        return this.randomness;

    }

    /**
     * Resets the AI to its
     * default configuration.
     */
    reset() {

        this.enabled = true;

        this.delay = 700;

        this.randomness = true;

    }

    /**
     * Cleans up the AI instance.
     */
    destroy() {

        this.board = null;

        this.enabled = false;

    }

}

