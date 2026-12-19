/**
 * -----------------------------------------------------------------------------
 * game/board.js
 * -----------------------------------------------------------------------------
 * Classic Ludo Board Engine
 *
 * Responsibilities:
 *   • Owns the GameState
 *   • Controls turns
 *   • Rolls dice
 *   • Executes moves
 *   • Emits events
 *
 * This file contains NO:
 *   • DOM
 *   • Rendering
 *   • CSS
 *   • AI
 *   • Socket.IO
 * -----------------------------------------------------------------------------
 */

import { COLORS } from "./board-data.js";

 import {
    GameState,
    Player,
    GAME_STATUS
} from "./board-model.js";

import {
    moveToken,
    endTurn,
    getCurrentPlayer,
    getMovableTokens,
    isGameOver,
    finishGame
} from "./rules.js";

/* ============================================================================
 * BOARD
 * ========================================================================== */

export default class Board {

    /**
     * @param {Object} [options]
     */

    constructor(options = {}) {

        this.options = {
            players: COLORS,
            ...options
        };

        this.state = new GameState();

        this.state.players = this.options.players.map(
            color =>
                new Player({
                    color
                })
        );

        this.state.currentPlayerIndex = 0;

        this.state.status = GAME_STATUS.WAITING;

        this.currentDice = null;

        this.lastMove = null;

        /**
         * Event listeners.
         *
         * Map<string, Function[]>
         */
        this.listeners = new Map();

    }
    /**
     * @param {Object} [options]
     */

nextTurn() {

    endTurn(
        this.state,
        this.currentDice,
        false,
        false
    );

    this.clearDice();

    this.emit("turnChanged", {
        player: this.getCurrentPlayer()
    });

}

    

    /* ===================================================================== */
    /* Events                                                                */
    /* ===================================================================== */

    /**
     * Registers an event listener.
     *
     * @param {string} event
     * @param {Function} callback
     */
    on(event, callback) {

        if (!this.listeners.has(event)) {
            this.listeners.set(event, []);
        }

        this.listeners
            .get(event)
            .push(callback);

    }

    /**
     * Removes an event listener.
     *
     * @param {string} event
     * @param {Function} callback
     */
    off(event, callback) {

        const listeners =
            this.listeners.get(event);

        if (!listeners) {
            return;
        }

        const index =
            listeners.indexOf(callback);

        if (index !== -1) {
            listeners.splice(index, 1);
        }

    }

    /**
     * Emits an event.
     *
     * @param {string} event
     * @param {*} payload
     */
    emit(event, payload = null) {

        const listeners =
            this.listeners.get(event);

        if (!listeners) {
            return;
        }

        for (const listener of listeners) {
            listener(payload);
        }

    }

    /* ===================================================================== */
    /* Basic Getters                                                         */
    /* ===================================================================== */

    /**
     * Returns the current GameState.
     *
     * @returns {GameState}
     */

    getState() {

        return this.state;

    }

    /**
     * Returns every player.
     *
     * @returns {Player[]}
     */
    getPlayers() {

        return this.state.players;

    }

    /**
     * Returns the current player.
     *
     * @returns {Player}
     */
    getCurrentPlayer() {

        return getCurrentPlayer(this.state);

    }

    /**
     * Returns true if the game has started.
     *
     * @returns {boolean}
     */
    isStarted() {

        return this.state.status === GAME_STATUS.PLAYING;

    }

    /**
     * Returns true if the game has finished.
     *
     * @returns {boolean}
     */
    isFinished() {

        return this.state.status === GAME_STATUS.FINISHED;

    }

    /* ===================================================================== */
    /* Game Control                                                          */
    /* ===================================================================== */

    /**
     * Starts the game.
     *
     * @returns {void}
     */
    start() {

        if (this.isStarted()) {
            return;
        }

        if (this.isFinished()) {
            return;
        }

        this.state.status = GAME_STATUS.PLAYING;

        this.emit("gameStarted", {
            state: this.state,
            player: this.getCurrentPlayer()
        });

    }
/*
 @returns {Player}
 */

    /* ===================================================================== */
    /* Dice                                                                  */
    /* ===================================================================== */

    /**
     * Rolls a random dice.
     *
     * @returns {number}
     */
   rollDice() {

    if (!this.isStarted()) {
        throw new Error("Game has not started.");
    }

    if (this.isFinished()) {
        throw new Error("Game has finished.");
    }

    this.currentDice =
        Math.floor(Math.random() * 6) + 1;

    this.emit("diceRolled", {
        player: this.getCurrentPlayer(),
        value: this.currentDice
    });

    return this.currentDice;
}

    /**
     * Sets the dice manually.
     *
     * @param {number} value
     * @returns {number}
     */
    setDice(value) {

        if (
            !Number.isInteger(value) ||
            value < 1 ||
            value > 6
        ) {
            throw new RangeError(
                "Dice value must be between 1 and 6."
            );
        }

        this.currentDice = value;

        this.emit("diceSet", {
            player: this.getCurrentPlayer(),
            value
        });

        return value;

    }

    /**
     * Returns the current dice value.
     *
     * @returns {number|null}
     */
    getDice() {

        return this.currentDice;

    }

    /**
     * Clears the current dice.
     */
    clearDice() {

        this.currentDice = null;

    }

    /**
     * Returns true if the current player
     * has already rolled the dice.
     *
     * @returns {boolean}
     */
    hasRolledDice() {

        return this.currentDice !== null;

    }

    /* ===================================================================== */
    /* Legal Moves                                                           */
    /* ===================================================================== */

    /**
     * Returns every movable token for the
     * current player.
     *
     * @returns {Token[]}
     */
    getMovableTokens() {

        if (!this.hasRolledDice()) {
            return [];
        }

        return getMovableTokens(
            this.getCurrentPlayer(),
            this.currentDice
        );

    }

    /**
     * Returns true if the current player
     * has at least one legal move.
     *
     * @returns {boolean}
     */
    canCurrentPlayerMove() {

        return (
            this.getMovableTokens().length > 0
        );

    }

    /**
     * Returns true if a specific token
     * can currently be moved.
     *
     * @param {Token} token
     * @returns {boolean}
     */
    canMoveToken(token) {

        return this
            .getMovableTokens()
            .includes(token);

    }

    /* ===================================================================== */
    /* Movement                                                              */
    /* ===================================================================== */

    /**
     * Moves a token using the current dice.
     *
     * @param {Token} token
     * @returns {Object}
     */
    move(token) {

        if (!this.isStarted()) {
            throw new Error(
                "Game has not started."
            );
        }

        if (this.isFinished()) {
            throw new Error(
                "Game has already finished."
            );
        }

        if (!this.hasRolledDice()) {
            throw new Error(
                "Roll the dice first."
            );
        }

        if (!this.canMoveToken(token)) {
            throw new Error(
                "Illegal move."
            );
        }

        const result = moveToken(
            this.state,
            token,
            this.currentDice
        );

        this.lastMove = result;

        this.emit("tokenMoved", {
            player: this.getCurrentPlayer(),
            token,
            dice: this.currentDice,
            result
        });

        if (result.captured) {

            this.emit("tokenCaptured", {
                attacker: token,
                defender: result.captured
            });

        }

        if (result.finished) {

            this.emit("tokenFinished", {
                player: this.getCurrentPlayer(),
                token
            });

        }

        if (isGameOver(this.state)) {

            const winner =
                finishGame(this.state);

            this.emit(
                "gameFinished",
                winner
            );

            this.clearDice();

            return result;

        }

        endTurn(
            this.state,
            this.currentDice,
            result.captured,
            result.finished
        );

        this.clearDice();

        this.emit("turnChanged", {
            player: this.getCurrentPlayer()
        });

        return result;

    }

    /* ===================================================================== */
    /* Game Information                                                      */
    /* ===================================================================== */

    /**
     * Returns the result of the last move.
     *
     * @returns {Object|null}
     */
    getLastMove() {

        return this.lastMove;

    }

    /**
     * Returns the winning player.
     *
     * @returns {Player|null}
     */
    getWinner() {

        if (!this.state.winner) {
            return null;
        }

        return this.state.players.find(
            player => player.color === this.state.winner
        ) ?? null;

    }

    /* ===================================================================== */
    /* Reset & Restart                                                       */
    /* ===================================================================== */

    /**
     * Resets the board to its initial state.
     *
     * @returns {void}
     */
    reset() {

        const playerOptions = this.state.players.map(
            player => ({
                color: player.color,
                name: player.name,
                isHuman: player.isHuman,
                isAI: player.isAI
            })
        );

        this.state = new GameState();

        this.state.players = playerOptions.map(
            options => new Player(options)
        );

        this.state.currentPlayerIndex = 0;
        this.state.status = GAME_STATUS.WAITING;

        this.currentDice = null;
        this.lastMove = null;

        this.emit("reset", this.state);

    }

    /**
     * Restarts the game immediately.
     *
     * @returns {void}
     */
    restart() {

        this.reset();

        this.start();

    }

    /* ===================================================================== */
    /* Serialization                                                         */
    /* ===================================================================== */

    /**
     * Serializes the complete board.
     *
     * @returns {Object}
     */
    serialize() {

        return {
            state: this.state.serialize(),
            currentDice: this.currentDice,
            lastMove: this.lastMove
        };

    }

    /**
     * Loads a serialized board.
     *
     * @param {Object} data
     * @returns {Board}
     */
    deserialize(data) {

        if (
            !data ||
            typeof data !== "object"
        ) {
            throw new TypeError(
                "Invalid board data."
            );
        }

        this.state = GameState.deserialize(
            data.state
        );

        this.currentDice =
            data.currentDice ?? null;

        this.lastMove =
            data.lastMove ?? null;

        this.emit("loaded", this.state);

        return this;

    }

    /**
     * Creates a deep copy of the board.
     *
     * @returns {Board}
     */
    clone() {

        const board = new Board({
            players: this.state.players.map(
                player => player.color
            )
        });

        board.deserialize(
            this.serialize()
        );

        return board;

    }

    /**
     * Releases every internal reference.
     *
     * @returns {void}
     */
    destroy() {

        this.listeners.clear();

        this.currentDice = null;

        this.lastMove = null;

        this.state = null;

    }

}
