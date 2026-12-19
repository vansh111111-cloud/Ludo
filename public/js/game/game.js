/**
 * -----------------------------------------------------------------------------
 * public/js/game/game.js
 * -----------------------------------------------------------------------------
 * Main game controller.
 *
 * This class coordinates:
 *  - Board engine
 *  - Renderer
 *  - Human input
 *  - Turn flow
 *  - Game lifecycle
 *
 * It DOES NOT implement Ludo rules.
 * -----------------------------------------------------------------------------
 */
import socket from "../network/socket.js";

export default class Game {

    /**
     * @param {Object} options
     * @param {Board} options.board
     * @param {Renderer} options.renderer
     */
    constructor({
        board,
        renderer,
        socket
    }) {

        if (!board) {
            throw new Error("Game requires a Board instance.");
        }

        if (!renderer) {
            throw new Error("Game requires a Renderer instance.");
        }

        this.board = board;

       this.socket = socket;

        this.adminDice = null;

        this.renderer = renderer;

        this.selectedToken = null;

        this.waitingForMove = false;

        this.registerEvents();
this.renderer.onTokenClick = (token) => {

    this.moveToken(token);

};

    }
 setAdminDice(value) {

    this.adminDice = value;

}

clearAdminDice() {

    this.adminDice = null;

}
    /* ---------------------------------------------------------------------- */
    /* Event Registration                                                     */
    /* ---------------------------------------------------------------------- */

    registerEvents() {

        this.board.on(
            "gameStarted",
            () => this.onGameStarted()
        );

        this.board.on(
            "diceRolled",
            event => this.onDiceRolled(event)
        );

        this.board.on(
            "tokenMoved",
            event => this.onTokenMoved(event)
        );

        this.board.on(
            "gameFinished",
            winner => this.onGameFinished(winner)
        );

    }
    /* ---------------------------------------------------------------------- */
    /* Game Lifecycle                                                         */
    /* ---------------------------------------------------------------------- */

    /**
     * Starts the game.
     */
    start() {
         
        this.renderer.createBoard();

    this.renderer.createTokens(
        this.board.getPlayers()
    );

        this.board.start();

        this.renderer.render(
            this.board
        );

    }

    /**
     * Restarts the current game.
     */
    restart() {

        this.board.restart();

        this.selectedToken = null;

        this.waitingForMove = false;

        this.renderer.refresh(
            this.board
        );

    }

    /**
     * Cleans up the controller.
     */
    destroy() {

        this.renderer.destroy();

        this.board.destroy();

    }

    /* ---------------------------------------------------------------------- */
    /* Dice                                                                   */
    /* ---------------------------------------------------------------------- */

    /**
     * Rolls the dice.
     *
     * @returns {number}
     */
   rollDice() {

    if (this.waitingForMove) {
        return;
    }

    return null;

}
    const movable = this.board.getMovableTokens();

    this.waitingForMove = movable.length > 0;

    this.renderer.highlightMovableTokens(movable);

    // No legal move -> automatically end turn
if (movable.length === 0) {
   try { 
 this.waitingForMove = false;
document.getElementById("diceButton").disabled = false;


console.log("Game instance:", this);
console.log("Board instance:", this.board);
//    this.board.nextTurn();

    this.renderer.refresh(this.board);
   } catch (e) {

        console.error(e);

    }
}
console.log("Returned dice =", value);
    return value;
}

    /**
     * Returns current dice value.
     *
     * @returns {number|null}
     */
    getDice() {

        return this.board.getDice();

    }

    /**
     * Returns current player.
     *
     * @returns {Player}
     */
    getCurrentPlayer() {

        return this.board.getCurrentPlayer();

    }

    /* ---------------------------------------------------------------------- */
    /* Token Selection                                                        */
    /* ---------------------------------------------------------------------- */

    /**
     * Selects a token for movement.
     *
     * @param {Token} token
     * @returns {boolean}
     */
    selectToken(token) {

        if (!this.waitingForMove) {
            return false;
        }

        if (!this.board.canMoveToken(token)) {
            return false;
        }

        this.selectedToken = token;

        return true;

    }

    /**
     * Moves the currently selected token.
     *
     * @returns {object|boolean}
     */
    moveSelectedToken() {

        if (!this.selectedToken) {
            return false;
        }

        const result =
            this.board.move(
                this.selectedToken
            );

        this.selectedToken = null;

        this.waitingForMove = false;
        
       document.getElementById("diceButton").disabled = false; 
       
        this.renderer.clearHighlights();

        this.renderer.refresh(
            this.board
        );

        return result;

    }

    /**
     * Moves a token directly.
     *
     * @param {Token} token
     * @returns {object|boolean}
     */
   moveToken(token) {

    this.socket.emit("moveToken", {

    roomId: window.ROOM_ID,

    tokenId: token.id

});

}

    /* ---------------------------------------------------------------------- */
    /* Helpers                                                                */
    /* ---------------------------------------------------------------------- */

    /**
     * Returns every movable token.
     *
     * @returns {Token[]}
     */
    getMovableTokens() {

        return this.board.getMovableTokens();

    }

    /**
     * Returns true if waiting for
     * the player to move.
     *
     * @returns {boolean}
     */
    isWaitingForMove() {

        return this.waitingForMove;

    }
    /* ---------------------------------------------------------------------- */
    /* Event Handlers                                                         */
    /* ---------------------------------------------------------------------- */

    /**
     * Called when the game starts.
     */
    onGameStarted() {

        console.log(
            "Classic Ludo started."
        );

        this.renderer.refresh(
            this.board
        );

    }

    /**
     * Called after the dice is rolled.
     *
     * @param {object} event
     */
    onDiceRolled(event) {

        console.log(
            `${event.player.color} rolled ${event.value}`
        );

        this.renderer.highlightMovableTokens(
            this.board.getMovableTokens()
        );

    }

    /**
     * Called after a token moves.
     *
     * @param {object} event
     */
    onTokenMoved(event) {

        console.log(
            `${event.player.color} moved ${event.token.id}`
        );

        this.renderer.refresh(
            this.board
        );

    }

    /**
     * Called when the game finishes.
     *
     * @param {Player} winner
     */
    onGameFinished(winner) {

        this.waitingForMove = false;

        this.selectedToken = null;

        this.renderer.refresh(
            this.board
        );

        alert(
            `${winner.color.toUpperCase()} wins!`
        );

    }

    /* ---------------------------------------------------------------------- */
    /* Utility                                                                */
    /* ---------------------------------------------------------------------- */

    /**
     * Refreshes the renderer manually.
     */
    refresh() {

        this.renderer.refresh(
            this.board
        );

    }
    /**
     * Returns the board instance.
     *
     * @returns {Board}
     */
    getBoard() {

        return this.board;

    }

    /**
     * Returns the renderer instance.
     *
     * @returns {Renderer}
     */
    getRenderer() {

        return this.renderer;

    }

}
