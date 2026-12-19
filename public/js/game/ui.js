/**
 * -----------------------------------------------------------------------------
 * public/js/game/ui.js
 * -----------------------------------------------------------------------------
 * Game UI Controller
 *
 * Responsibilities:
 *  - Update player turn
 *  - Display dice value
 *  - Display game status
 *  - Display winner
 *  - Show notifications
 *
 * Contains NO game rules.
 * -----------------------------------------------------------------------------
 */

export default class GameUI {

    /**
     * @param {Game} game
     */
    constructor(game) {

        this.game = game;

        this.turnElement =
            document.getElementById("currentTurn");

        this.statusElement =
            document.getElementById("gameStatus");

        this.winnerElement =
            document.getElementById("winnerPanel");

        this.messageElement =
            document.getElementById("gameMessage");

        this.diceElement =
            document.getElementById("diceValue");

        this.playerPanels = {
            red: document.getElementById("player-red"),
            green: document.getElementById("player-green"),
            blue: document.getElementById("player-blue"),
            yellow: document.getElementById("player-yellow")
        };

        this.bindEvents();

    }

    /* ---------------------------------------------------------------------- */
    /* Event Binding                                                          */
    /* ---------------------------------------------------------------------- */

    bindEvents() {

        this.game.board.on(
            "gameStarted",
            () => this.update()
        );

        this.game.board.on(
            "turnChanged",
            () => this.update()
        );

        this.game.board.on(
            "diceRolled",
            event => this.updateDice(event.value)
        );

        this.game.board.on(
            "tokenMoved",
            () => this.update()
        );

        this.game.board.on(
            "gameFinished",
            winner => this.showWinner(winner)
        );

    }

    /* ---------------------------------------------------------------------- */
    /* General Update                                                         */
    /* ---------------------------------------------------------------------- */

    update() {

        this.updateTurn();

        this.updatePlayers();

    }

    /**
     * Updates current turn text.
     */
    updateTurn() {

        if (!this.turnElement) {
            return;
        }

        const player =
            this.game.getCurrentPlayer();

        this.turnElement.textContent =
            `Turn: ${player.color.toUpperCase()}`;

    }

    /**
     * Updates dice display.
     *
     * @param {number} value
     */
    updateDice(value) {

        if (!this.diceElement) {
            return;
        }

        this.diceElement.textContent =
            String(value);

    }
    /* ---------------------------------------------------------------------- */
    /* Player Panels                                                          */
    /* ---------------------------------------------------------------------- */

    updatePlayers() {

        const players =
            this.game.board.getPlayers();

        for (const player of players) {

            const panel =
                this.playerPanels[player.color];

            if (!panel) {
                continue;
            }

            panel.classList.toggle(
                "active",
                player === this.game.getCurrentPlayer()
            );

            panel.classList.toggle(
                "winner",
                player.finishedTokens === 4
            );

            panel.innerHTML = `
                <div class="player-name">
                    ${player.name}
                </div>

                <div class="player-color">
                    ${player.color.toUpperCase()}
                </div>

                <div class="player-finished">
                    Finished:
                    ${player.finishedTokens}/4
                </div>
            `;

        }

    }

    /* ---------------------------------------------------------------------- */
    /* Status                                                                 */
    /* ---------------------------------------------------------------------- */

    setStatus(text) {

        if (!this.statusElement) {
            return;
        }

        this.statusElement.textContent = text;

    }

    /* ---------------------------------------------------------------------- */
    /* Messages                                                               */
    /* ---------------------------------------------------------------------- */

    showMessage(message) {

        if (!this.messageElement) {
            return;
        }

        this.messageElement.textContent = message;

    }

    clearMessage() {

        if (!this.messageElement) {
            return;
        }

        this.messageElement.textContent = "";

    }

    /* ---------------------------------------------------------------------- */
    /* Winner                                                                 */
    /* ---------------------------------------------------------------------- */

    showWinner(player) {

        if (!this.winnerElement) {
            return;
        }

        this.winnerElement.hidden = false;

        this.winnerElement.innerHTML = `
            <h2>${player.color.toUpperCase()} Wins!</h2>
            <p>Congratulations!</p>
        `;

    }

    /* ---------------------------------------------------------------------- */
    /* Winner Panel                                                           */
    /* ---------------------------------------------------------------------- */

    hideWinner() {

        if (!this.winnerElement) {
            return;
        }

        this.winnerElement.hidden = true;

        this.winnerElement.innerHTML = "";

    }

    /* ---------------------------------------------------------------------- */
    /* Reset                                                                  */
    /* ---------------------------------------------------------------------- */

    reset() {

        this.hideWinner();

        this.clearMessage();

        this.updateDice("-");

        this.setStatus("Game Ready");

        this.update();

    }

    /* ---------------------------------------------------------------------- */
    /* Cleanup                                                                */
    /* ---------------------------------------------------------------------- */

    destroy() {

        this.turnElement = null;

        this.statusElement = null;

        this.winnerElement = null;

        this.messageElement = null;

        this.diceElement = null;

        this.playerPanels = null;

        this.game = null;

    }

}
