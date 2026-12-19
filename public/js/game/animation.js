/**
 * -----------------------------------------------------------------------------
 * public/js/game/animation.js
 * -----------------------------------------------------------------------------
 * Animation controller for Classic Ludo.
 *
 * Responsibilities:
 *  - Token movement animation
 *  - Capture animation
 *  - Finish animation
 *  - Dice animation helpers
 *  - Win animation
 *
 * Contains NO game rules.
 * -----------------------------------------------------------------------------
 */

export default class AnimationController {

    /**
     * @param {Game} game
     */
    constructor(game) {

        this.game = game;

        this.enabled = true;

        this.duration = 300;

    }

    /* ---------------------------------------------------------------------- */
    /* Configuration                                                          */
    /* ---------------------------------------------------------------------- */

    enable() {

        this.enabled = true;

    }

    disable() {

        this.enabled = false;

    }

    isEnabled() {

        return this.enabled;

    }

    setDuration(ms) {

        this.duration = Math.max(
            0,
            Number(ms) || 0
        );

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

    /* ---------------------------------------------------------------------- */
    /* CSS Helpers                                                            */
    /* ---------------------------------------------------------------------- */

    addClass(element, className) {

        if (!this.enabled || !element) {
            return;
        }

        element.classList.add(className);

    }

    removeClass(element, className) {

        if (!element) {
            return;
        }

        element.classList.remove(className);

    }

    async play(element, className) {

        if (!this.enabled || !element) {
            return;
        }

        this.addClass(
            element,
            className
        );

        await this.sleep(
            this.duration
        );

        this.removeClass(
            element,
            className
        );

    }

}

    /* ---------------------------------------------------------------------- */
    /* Token Animations                                                       */
    /* ---------------------------------------------------------------------- */

    /**
     * Plays a token movement animation.
     *
     * @param {HTMLElement} tokenElement
     * @returns {Promise<void>}
     */
    async moveToken(tokenElement) {

        await this.play(
            tokenElement,
            "token-moving"
        );

    }

    /**
     * Plays a capture animation.
     *
     * @param {HTMLElement} tokenElement
     * @returns {Promise<void>}
     */
    async captureToken(tokenElement) {

        await this.play(
            tokenElement,
            "token-captured"
        );

    }

    /**
     * Plays a finish animation.
     *
     * @param {HTMLElement} tokenElement
     * @returns {Promise<void>}
     */
    async finishToken(tokenElement) {

        await this.play(
            tokenElement,
            "token-finished"
        );

    }

    /* ---------------------------------------------------------------------- */
    /* Dice Animation                                                         */
    /* ---------------------------------------------------------------------- */

    /**
     * Plays the dice rolling animation.
     *
     * @param {HTMLElement} diceElement
     * @returns {Promise<void>}
     */
    async rollDice(diceElement) {

        await this.play(
            diceElement,
            "dice-rolling"
        );

    }

    /* ---------------------------------------------------------------------- */
    /* Winner Animation                                                       */
    /* ---------------------------------------------------------------------- */

    /**
     * Plays the winner animation.
     *
     * @param {HTMLElement} winnerElement
     * @returns {Promise<void>}
     */
    async celebrate(winnerElement) {

        await this.play(
            winnerElement,
            "winner-animation"
        );

    }
    /* ---------------------------------------------------------------------- */
    /* Generic Effects                                                        */
    /* ---------------------------------------------------------------------- */

    /**
     * Plays a pulse animation.
     *
     * @param {HTMLElement} element
     * @returns {Promise<void>}
     */
    async pulse(element) {

        await this.play(
            element,
            "pulse"
        );

    }

    /**
     * Plays a shake animation.
     *
     * @param {HTMLElement} element
     * @returns {Promise<void>}
     */
    async shake(element) {

        await this.play(
            element,
            "shake"
        );

    }

    /**
     * Plays a fade-in animation.
     *
     * @param {HTMLElement} element
     * @returns {Promise<void>}
     */
    async fadeIn(element) {

        await this.play(
            element,
            "fade-in"
        );

    }

    /**
     * Plays a fade-out animation.
     *
     * @param {HTMLElement} element
     * @returns {Promise<void>}
     */
    async fadeOut(element) {

        await this.play(
            element,
            "fade-out"
        );

    }

    /* ---------------------------------------------------------------------- */
    /* Reset                                                                  */
    /* ---------------------------------------------------------------------- */

    /**
     * Restores default settings.
     */
    reset() {

        this.enabled = true;

        this.duration = 300;

    }

    /* ---------------------------------------------------------------------- */
    /* Cleanup                                                                */
    /* ---------------------------------------------------------------------- */

    /**
     * Releases references.
     */
    destroy() {

        this.enabled = false;

        this.game = null;

    }

}
