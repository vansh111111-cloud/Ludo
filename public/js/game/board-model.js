/**
 * -----------------------------------------------------------------------------
 * game/board-model.js
 * -----------------------------------------------------------------------------
 * Pure data model for the Classic Ludo engine.
 *
 * This module contains NO:
 * - DOM
 * - Rendering
 * - Canvas
 * - Socket.IO
 * - AI
 * - Animations
 *
 * It only stores game state.
 * -----------------------------------------------------------------------------
 */

import { COLORS } from "./board-data.js";
import {
    START_INDEX,
    getStepCoordinate
} from "./movement-path.js";

import {
    getHomeCoordinate
} from "./home-paths.js";

/* -------------------------------------------------------------------------- */
/* Constants                                                                  */
/* -------------------------------------------------------------------------- */

export const TURN_ORDER = Object.freeze([
    "red",
    "green",
    "blue",
    "yellow"
]);

export const GAME_STATUS = Object.freeze({
    WAITING: "waiting",
    PLAYING: "running",
    FINISHED: "finished"
});

export const STEP = Object.freeze({
    BASE: -1,
    FIRST_RING: 0,
    HOME_START: 51,
    FINISHED: 56
});

export const OUTER_RING_LENGTH = 52;

export const TOKENS_PER_PLAYER = 4;

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

function assertColor(color) {

    if (!COLORS.includes(color)) {

        throw new TypeError(
            `Invalid player color "${color}".`
        );

    }

}

function clone(value) {

    return JSON.parse(
        JSON.stringify(value)
    );

}

function createId(prefix) {

    return (
        prefix +
        "_" +
        Math.random()
            .toString(36)
            .slice(2, 10)
    );

}

/* -------------------------------------------------------------------------- */
/* Token                                                                      */
/* -------------------------------------------------------------------------- */

export class Token {

    constructor({
        id,
        color,
        number
    }) {

        assertColor(color);

        this.id =
            id ??
            createId("token");

        this.color = color;

        this.number = number;

        this.step = STEP.BASE;

        this.inBase = true;

        this.finished = false;

        this.canMove = false;

        this.selected = false;

        this.stackId = null;

        this.protected = false;

        this.animation = null;

        this.lastMove = null;

    }

    /**
     * Reset token to base.
     */
    reset() {

        this.step = STEP.BASE;

        this.inBase = true;

        this.finished = false;

        this.canMove = false;

        this.selected = false;

        this.stackId = null;

        this.protected = false;

        this.animation = null;

        this.lastMove = null;

    }

    /**
     * Leave the base.
     */
    leaveBase() {

        this.inBase = false;

        this.step = STEP.FIRST_RING;

    }
     getCurrentCell() {

    if (this.inBase || this.finished) {
        return null;
    }

    if (this.isOnRing()) {

        return getStepCoordinate(
            this.color,
            this.step
        );

    }

    if (this.isOnHomePath()) {

        return getHomeCoordinate(
            this.color,
            this.getHomeIndex()
        );

    }

    return null;

}

    /**
     * Move token to a new step.
     *
     * @param {number} step
     */
    moveTo(step) {

        this.step = step;

        this.inBase =
            step === STEP.BASE;

    }

    /**
     * Finish the token.
     */
    finish() {

        this.step = STEP.FINISHED;

        this.finished = true;

        this.inBase = false;

    }

    /**
     * Returns the absolute ring index (0–51).
     *
     * Returns null if the token is not on the outer ring.
     *
     * @returns {number|null}
     */
    getRingIndex() {

        if (
            this.inBase ||
            this.finished ||
            this.step < STEP.FIRST_RING ||
            this.step >= STEP.HOME_START
        ) {
            return null;
        }

        return (
            START_INDEX[this.color] +
            this.step
        ) % OUTER_RING_LENGTH;

    }

    /**
     * Returns the home-path index (0–4).
     *
     * Returns null if the token is not
     * inside the home path.
     *
     * @returns {number|null}
     */
    getHomeIndex() {

        if (
            this.step < STEP.HOME_START ||
            this.step >= STEP.FINISHED
        ) {
            return null;
        }

        return this.step - STEP.HOME_START;

    }

    /**
     * Returns true if the token is on
     * the shared outer ring.
     *
     * @returns {boolean}
     */
    isOnRing() {

        return this.getRingIndex() !== null;

    }

    /**
     * Returns true if the token is inside
     * the coloured home path.
     *
     * @returns {boolean}
     */
    isOnHomePath() {

        return this.getHomeIndex() !== null;

    }

    /**
     * Returns true if the token has
     * reached the center.
     *
     * @returns {boolean}
     */
    isFinished() {

        return this.finished;

    }

    /**
     * Converts the token into a
     * plain JSON object.
     *
     * @returns {Object}
     */
    serialize() {

        return {
            id: this.id,
            color: this.color,
            number: this.number,

            step: this.step,

            inBase: this.inBase,
            finished: this.finished,

            canMove: this.canMove,
            selected: this.selected,

            stackId: this.stackId,
            protected: this.protected,

            animation: clone(this.animation),
            lastMove: clone(this.lastMove)
        };

    }

    /**
     * Creates a deep copy of the token.
     *
     * @returns {Token}
     */
    clone() {

        const token = new Token({
            id: this.id,
            color: this.color,
            number: this.number
        });

        token.step = this.step;
        token.inBase = this.inBase;
        token.finished = this.finished;

        token.canMove = this.canMove;
        token.selected = this.selected;

        token.stackId = this.stackId;
        token.protected = this.protected;

        token.animation = clone(this.animation);
        token.lastMove = clone(this.lastMove);

        return token;

    }

}

/* -------------------------------------------------------------------------- */
/* Player                                                                     */
/* -------------------------------------------------------------------------- */

export class Player {

    constructor({
        id,
        color,
        name = null,
        isHuman = true,
        isAI = false
    }) {

        assertColor(color);

        this.id =
            id ??
            createId("player");

        this.color = color;

        this.name =
            name ??
            color.charAt(0).toUpperCase() +
            color.slice(1);

        this.isHuman = Boolean(isHuman);

        this.isAI = Boolean(isAI);

        this.tokens = Array.from(
            {
                length: TOKENS_PER_PLAYER
            },
            (_, number) =>
                new Token({
                    id: `${this.id}_token_${number}`,
                    color,
                    number
                })
        );

        this.finishedTokens = 0;

        this.rank = null;

        this.connected = true;

        this.active = true;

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
     * Returns all tokens in base.
     */
    getBaseTokens() {

        return this.tokens.filter(
            token => token.inBase
        );

    }

    /**
     * Returns tokens on outer ring.
     */
    getRingTokens() {

        return this.tokens.filter(
            token => token.isOnRing()
        );

    }

    /**
     * Returns tokens on home path.
     */
    getHomeTokens() {

        return this.tokens.filter(
            token => token.isOnHomePath()
        );

    }

    /**
     * Returns finished tokens.
     */
    getFinishedTokens() {

        return this.tokens.filter(
            token => token.finished
        );

    }

    /**
     * Returns movable tokens.
     */
    getMovableTokens() {

        return this.tokens.filter(
            token => token.canMove
        );

    }

    /**
     * Returns true if every token has finished.
     */
    hasWon() {

        return (
            this.finishedTokens ===
            TOKENS_PER_PLAYER
        );

    }

    /**
     * Resets player.
     */
    reset() {

        for (const token of this.tokens) {
            token.reset();
        }

        this.finishedTokens = 0;

        this.rank = null;

        this.active = true;

    }

    /**
     * Serialize.
     */
    serialize() {

        return {

            id: this.id,

            color: this.color,

            name: this.name,

            isHuman: this.isHuman,

            isAI: this.isAI,

            finishedTokens: this.finishedTokens,

            rank: this.rank,

            connected: this.connected,

            active: this.active,

            tokens: this.tokens.map(
                token => token.serialize()
            )

        };

    }

    /**
     * Clone.
     */
    clone() {

        const player = new Player({

            id: this.id,

            color: this.color,

            name: this.name,

            isHuman: this.isHuman,

            isAI: this.isAI

        });

        player.finishedTokens =
            this.finishedTokens;

        player.rank =
            this.rank;

        player.connected =
            this.connected;

        player.active =
            this.active;

        player.tokens =
            this.tokens.map(
                token => token.clone()
            );

        return player;

    }

}




/* -------------------------------------------------------------------------- */
/* GameState                                                                  */
/* -------------------------------------------------------------------------- */

export class GameState {

    constructor() {

        this.id = createId("game");

        this.createdAt = Date.now();

        this.status = GAME_STATUS.WAITING;

        this.players = COLORS.map(
            color =>
                new Player({
                    color
                })
        );

        this.currentPlayerIndex = 0;

        this.currentDice = null;

        this.winner = null;

        this.moveCount = 0;

        this.history = [];

    }

    /**
     * Returns the current player.
     *
     * @returns {Player}
     */
    getCurrentPlayer() {

        return this.players[
            this.currentPlayerIndex
        ];

    }

    /**
     * Returns a player by color.
     *
     * @param {string} color
     * @returns {Player|null}
     */
    getPlayer(color) {

        return (
            this.players.find(
                player =>
                    player.color === color
            ) ?? null
        );

    }

    /**
     * Advances to the next turn.
     *
     * @returns {Player}
     */
    nextTurn() {

        this.currentPlayerIndex =
            (
                this.currentPlayerIndex + 1
            ) % this.players.length;

        this.currentDice = null;

        return this.getCurrentPlayer();

    }

    /**
     * Starts the game.
     */
    start() {

        this.status =
            GAME_STATUS.PLAYING;

    }

    /**
     * Finishes the game.
     *
     * @param {Player} player
     */
    finish(player) {

        this.status =
            GAME_STATUS.FINISHED;

        this.winner = player;

    }

    /**
     * Records a move.
     *
     * @param {object} move
     */
    addMove(move) {

        this.history.push(
            clone(move)
        );

        this.moveCount++;

    }

    /**
     * Resets the entire game.
     */
    reset() {

        for (const player of this.players) {
            player.reset();
        }

        this.status =
            GAME_STATUS.WAITING;

        this.currentPlayerIndex = 0;

        this.currentDice = null;

        this.winner = null;

        this.moveCount = 0;

        this.history = [];

    }

    /**
     * Serialize.
     */
    serialize() {

        return {

            id: this.id,

            createdAt: this.createdAt,

            status: this.status,

            currentPlayerIndex:
                this.currentPlayerIndex,

            currentDice:
                this.currentDice,

            winner:
                this.winner
                    ? this.winner.color
                    : null,

            moveCount:
                this.moveCount,

            history:
                clone(this.history),

            players:
                this.players.map(
                    player =>
                        player.serialize()
                )

        };


    }
    /**
     * Creates a GameState from serialized data.
     *
     * @param {Object} data
     * @returns {GameState}
     */
    static deserialize(data) {

        if (!data || typeof data !== "object") {
            throw new TypeError("Invalid GameState.");
        }

        const game = new GameState();

        game.id = data.id;
        game.createdAt = data.createdAt;
        game.status = data.status;
        game.currentPlayerIndex = data.currentPlayerIndex ?? 0;
        game.currentDice = data.currentDice ?? null;
        game.winner = data.winner ?? null;
        game.moveCount = data.moveCount ?? 0;
        game.history = data.history ?? [];
       

        game.players = (data.players ?? []).map(playerData => {

            const player = new Player({
                id: playerData.id,
                color: playerData.color,
                name: playerData.name,
                isHuman: playerData.isHuman,
                isAI: playerData.isAI
            });

            player.finishedTokens = playerData.finishedTokens ?? 0;
            player.rank = playerData.rank ?? null;
            player.connected = playerData.connected ?? true;
            player.active = playerData.active ?? true;

            player.tokens.forEach((token, index) => {

                const saved = playerData.tokens[index];

                token.step = saved.step;
                token.finished = saved.finished;
                token.inBase = saved.inBase;
                token.canMove = saved.canMove;
                token.selected = saved.selected;
                token.stackId = saved.stackId;
                token.protected = saved.protected;
                token.animation = saved.animation;
                token.lastMove = saved.lastMove;

            });

            return player;

        });

        return game;

    }

    /**
     * Clone.
     *
     * @returns {GameState}
     */
    clone() {

        const game =
            new GameState();

        game.id =
            this.id;

        game.createdAt =
            this.createdAt;

        game.status =
            this.status;

        game.currentPlayerIndex =
            this.currentPlayerIndex;

        game.currentDice =
            this.currentDice;

        game.winner =
            this.winner;

        game.moveCount =
            this.moveCount;

        game.history =
            clone(this.history);

        game.players =
            this.players.map(
                player =>
                    player.clone()
            );

        return game;

    }

}

/* -------------------------------------------------------------------------- */
/* Utility Functions                                                          */
/* -------------------------------------------------------------------------- */

/**
 * Creates a new player.
 *
 * @param {Object} options
 * @returns {Player}
 */
export function createPlayer(options) {

    return new Player(options);

}

/**
 * Creates a new token.
 *
 * @param {Object} options
 * @returns {Token}
 */
export function createToken(options) {

    return new Token(options);

}

/**
 * Creates a new game state.
 *
 * @returns {GameState}
 */
export function createGameState() {

    return new GameState();

}

/**
 * Returns true if the supplied value
 * is a Token instance.
 *
 * @param {*} value
 * @returns {boolean}
 */
export function isToken(value) {

    return value instanceof Token;

}

/**
 * Returns true if the supplied value
 * is a Player instance.
 *
 * @param {*} value
 * @returns {boolean}
 */
export function isPlayer(value) {

    return value instanceof Player;

}

/**
 * Returns true if the supplied value
 * is a GameState instance.
 *
 * @param {*} value
 * @returns {boolean}
 */
export function isGameState(value) {

    return value instanceof GameState;

}

/* -------------------------------------------------------------------------- */
/* Default Export                                                             */
/* -------------------------------------------------------------------------- */

export default {
    Token,
    Player,
    GameState,

    TURN_ORDER,
    GAME_STATUS,

    STEP,
    OUTER_RING_LENGTH,
    TOKENS_PER_PLAYER,

    createToken,
    createPlayer,
    createGameState,

    isToken,
    isPlayer,
    isGameState
};

