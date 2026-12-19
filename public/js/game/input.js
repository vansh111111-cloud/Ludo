/**
 * -----------------------------------------------------------------------------
 * public/js/game/input.js
 * -----------------------------------------------------------------------------
 * Handles all human input.
 *
 * Responsibilities:
 *  - Dice button clicks
 *  - Token clicks
 *  - Mouse events
 *  - Touch events
 *
 * This file contains NO game rules.
 * -----------------------------------------------------------------------------
 */

export default class InputController {

    /**
     * @param {Game} game
     */
    constructor(game) {

        this.game = game;

        this.enabled = true;

        this.boardElement =
            document.getElementById("boardContainer");

        this.diceButton =
            document.getElementById("rollDiceButton");

        this.registerEvents();

    }

    /* ---------------------------------------------------------------------- */
    /* Event Registration                                                     */
    /* ---------------------------------------------------------------------- */

    registerEvents() {

        if (this.diceButton) {

            this.diceButton.addEventListener(
                "click",
                () => this.onDiceClick()
            );

        }

        if (this.boardElement) {

            this.boardElement.addEventListener(
                "click",
                event => this.onBoardClick(event)
            );

        }

    }

    /* ---------------------------------------------------------------------- */
    /* Dice                                                                   */
    /* ---------------------------------------------------------------------- */

    onDiceClick() {

        if (!this.enabled) {
            return;
        }

        if (!this.game.isHumanTurn()) {
            return;
        }

        this.game.rollDice();

    }

    /* ---------------------------------------------------------------------- */
    /* Board Click                                                            */
    /* ---------------------------------------------------------------------- */

    onBoardClick(event) {

        if (!this.enabled) {
            return;
        }

        if (!this.game.isHumanTurn()) {
            return;
        }

        const tokenId =
            event.target.dataset.token;

        if (!tokenId) {
            return;
        }

        const player =
            this.game.getCurrentPlayer();

        const token =
            player.getToken(tokenId);

        if (!token) {
            return;
        }

        this.game.moveToken(token);

    }

}
    /* ---------------------------------------------------------------------- */
    /* Touch Support                                                          */
    /* ---------------------------------------------------------------------- */

    onBoardTouch(event) {

        if (!this.enabled) {
            return;
        }

        const touch = event.changedTouches[0];

        if (!touch) {
            return;
        }

        const element = document.elementFromPoint(
            touch.clientX,
            touch.clientY
        );

        if (!element) {
            return;
        }

        const tokenId =
            element.dataset.token;

        if (!tokenId) {
            return;
        }

        const player =
            this.game.getCurrentPlayer();

        const token =
            player.getToken(tokenId);

        if (!token) {
            return;
        }

        this.game.moveToken(token);

    }

    /* ---------------------------------------------------------------------- */
    /* Enable / Disable                                                       */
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

    /* ---------------------------------------------------------------------- */
    /* Keyboard Shortcuts                                                     */
    /* ---------------------------------------------------------------------- */

    onKeyDown(event) {

        if (!this.enabled) {
            return;
        }

        switch (event.key) {

            case " ":
            case "Enter":

                event.preventDefault();

                this.onDiceClick();

                break;

            default:
                break;

        }

    }

    /* ---------------------------------------------------------------------- */
    /* Cleanup                                                                */
    /* ---------------------------------------------------------------------- */

    destroy() {

        this.disable();

        this.boardElement = null;

        this.diceButton = null;

        this.game = null;

    }

}

