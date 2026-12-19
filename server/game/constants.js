/**
 * ============================================================================
 * server/game/constants.js
 * ============================================================================
 * Canonical constants for the server-side Ludo engine.
 * This file contains ONLY immutable values.
 * ============================================================================
 */

const COLORS = Object.freeze([
    "red",
    "green",
    "yellow",
    "blue"
]);

const TOKENS_PER_PLAYER = 4;

const MAIN_PATH_LENGTH = 52;

const HOME_PATH_LENGTH = 6;

const HOME_START_INDEX = 52;

const FINISHED_INDEX = 58;

const DICE = Object.freeze({
    MIN: 1,
    MAX: 6
});

const GAME_STATUS = Object.freeze({
    WAITING: "waiting",
    PLAYING: "playing",
    FINISHED: "finished"
});

const TOKEN_STATE = Object.freeze({

    BASE: "base",

    MAIN: "main",

    HOME: "home",

    FINISHED: "finished"

});

const TURN_TIMEOUT = 30000; // 30 seconds

module.exports = {
    COLORS,
    TOKENS_PER_PLAYER,
   MAIN_PATH_LENGTH,

    HOME_PATH_LENGTH,

    HOME_START_INDEX,

    FINISHED_INDEX,
    DICE,
    GAME_STATUS,
   TOKEN_STATE,
    TURN_TIMEOUT
};
