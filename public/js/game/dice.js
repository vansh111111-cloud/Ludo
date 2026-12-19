/**
 * -----------------------------------------------------------------------------
 * public/js/game/dice.js
 * -----------------------------------------------------------------------------
 * Dice UI controller.
 *
 * Responsibilities:
 *  - Display current dice value
 *  - Animate dice rolling
 *  - Enable/disable dice button
 *  - Notify the game when user rolls
 *
 * This module contains NO game rules.
 * -----------------------------------------------------------------------------
 */

export default class Dice {

    /**
     * @param {Game} game
     */
    constructor(game) {

        this.game = game;

        this.button =
            document.getElementById("rollDiceButton");

        this.display =
            document.getElementById("diceValue");

        this.value = null;

        this.rolling = false;

        this.animationTime = 700;

        this.registerEvents();

    }

    /* ---------------------------------------------------------------------- */
    /* Event Registration                                                     */
    /* ---------------------------------------------------------------------- */

    registerEvents() {

        if (!this.button) {
            return;
        }

        this.button.addEventListener(
            "click",
            () => this.roll()
        );

    }

    /* ---------------------------------------------------------------------- */
    /* Dice Roll                                                              */
    /* ---------------------------------------------------------------------- */

    roll() {

        if (this.rolling) {
            return;
        }

        if (!this.game.isHumanTurn()) {
            return;
        }

        this.game.rollDice();

    }

    /**
     * Updates the displayed dice value.
     *
     * @param {number} value
     */
    setValue(value) {

        this.value = value;

        if (this.display) {

            this.display.textContent =
                String(value);

        }

    }

    /**
     * Returns the current value.
     *
     * @returns {number|null}
     */
    getValue() {

        return this.value;

    }

    /* ---------------------------------------------------------------------- */
    /* Animation                                                              */
    /* ---------------------------------------------------------------------- */

    /**
     * Plays a simple dice rolling animation.
     *
     * @returns {Promise<void>}
     */
    async animate() {

        if (this.rolling) {
            return;
        }

        this.rolling = true;

        this.disable();

        const start = Date.now();

        while (
            Date.now() - start <
            this.animationTime
        ) {

            const value =
                Math.floor(
                    Math.random() * 6
                ) + 1;

            this.setValue(value);

            await new Promise(resolve =>
                setTimeout(resolve, 80)
            );

        }

        this.rolling = false;

        this.enable();

    }

    /* ---------------------------------------------------------------------- */
    /* Controls                                                               */
    /* ---------------------------------------------------------------------- */

    enable() {

        if (this.button) {

            this.button.disabled = false;

        }

    }

    disable() {

        if (this.button) {

            this.button.disabled = true;

        }

    }

    /**
     * Clears the displayed value.
     */
    reset() {

        this.value = null;

        if (this.display) {

            this.display.textContent = "-";

        }

    }

    /**
     * Removes references and listeners.
     */
    destroy() {

        this.button = null;

        this.display = null;

        this.game = null;

        this.value = null;

        this.rolling = false;

    }

}
