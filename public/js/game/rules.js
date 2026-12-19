/**
 * -----------------------------------------------------------------------------
 * game/rules.js
 * -----------------------------------------------------------------------------
 * Pure rule engine for the Classic Ludo game.
 *
 * This module contains NO:
 * - DOM
 * - Rendering
 * - Canvas
 * - Socket.IO
 * - AI
 *
 * It operates only on GameState, Player and Token objects.
 * -----------------------------------------------------------------------------
 */

import { getCell } from "./board-data.js";

import {
    getStepCoordinate
} from "./movement-path.js";

import {
    getHomeCoordinate
} from "./home-paths.js";

import {
    STEP,
    GAME_STATUS,
    GameState,
    Player,
    Token
} from "./board-model.js";

/* -------------------------------------------------------------------------- */
/* Dice Constants                                                             */
/* -------------------------------------------------------------------------- */

export const MIN_DICE = 1;

export const MAX_DICE = 6;

/* -------------------------------------------------------------------------- */
/* Dice Helpers                                                               */
/* -------------------------------------------------------------------------- */

/**
 * Returns true if a dice value is valid.
 *
 * @param {number} value
 * @returns {boolean}
 */
export function isValidDice(value) {

    return (
        Number.isInteger(value) &&
        value >= MIN_DICE &&
        value <= MAX_DICE
    );

}

/* -------------------------------------------------------------------------- */
/* Token State Helpers                                                        */
/* -------------------------------------------------------------------------- */

/**
 * Returns true if token is inside base.
 *
 * @param {Token} token
 * @returns {boolean}
 */
export function isInBase(token) {

    return token.inBase;

}

/**
 * Returns true if token has finished.
 *
 * @param {Token} token
 * @returns {boolean}
 */
export function isFinished(token) {

    return token.finished;

}

/**
 * Returns true if token is on the outer ring.
 *
 * @param {Token} token
 * @returns {boolean}
 */
export function isOnRing(token) {

    return token.isOnRing();

}

/**
 * Returns true if token is on its coloured home path.
 *
 * @param {Token} token
 * @returns {boolean}
 */
export function isInHome(token) {

    return token.isOnHomePath();

}

/* -------------------------------------------------------------------------- */
/* Movement Validation                                                        */
/* -------------------------------------------------------------------------- */

/**
 * Returns true if a token may leave its base.
 *
 * @param {Token} token
 * @param {number} dice
 * @returns {boolean}
 */
export function canLeaveBase(
    token,
    dice
) {

    return (
        token.inBase &&
        dice === 6
    );

}

/**
 * Returns the destination step.
 *
 * Returns null when the move is illegal.
 *
 * @param {Token} token
 * @param {number} dice
 * @returns {number|null}
 */
export function getTargetStep(
    token,
    dice
) {

    if (!isValidDice(dice)) {
        return null;
    }

    if (token.finished) {
        return null;
    }

    if (token.inBase) {
        return dice === 6
            ? STEP.FIRST_RING
            : null;
    }

    const target =
        token.step + dice;

    if (
        target >
        STEP.FINISHED
    ) {
        return null;
    }

    return target;

}

/**
 * Returns true if the move is legal.
 *
 * @param {Token} token
 * @param {number} dice
 * @returns {boolean}
 */
export function canMoveToken(
    token,
    dice
) {

    return (
        getTargetStep(
            token,
            dice
        ) !== null
    );

}

/**
 * Returns every legal token
 * for the supplied player.
 *
 * @param {Player} player
 * @param {number} dice
 * @returns {Token[]}
 */
export function getMovableTokens(
    player,
    dice
) {

    return player.tokens.filter(
        token =>
            canMoveToken(
                token,
                dice
            )
    );

}

/* -------------------------------------------------------------------------- */
/* Coordinate Helpers                                                         */
/* -------------------------------------------------------------------------- */

/**
 * Returns the current board coordinate occupied by a token.
 *
 * Returns null when the token is in its base
 * or has already finished.
 *
 * @param {Token} token
 * @returns {{row:number,col:number}|null}
 */
export function getTokenCoordinate(token) {

    if (token.inBase || token.finished) {
        return null;
    }

    if (token.isOnRing()) {

        return getStepCoordinate(
            token.color,
            token.step
        );

    }

    if (token.isOnHomePath()) {

        return getHomeCoordinate(
            token.color,
            token.getHomeIndex()
        );

    }

    return null;

}

/**
 * Returns every token currently standing
 * on the specified board coordinate.
 *
 * @param {GameState} game
 * @param {number} row
 * @param {number} col
 * @returns {Token[]}
 */
export function getTokensOnCell(
    game,
    row,
    col
) {

    const tokens = [];

    for (const player of game.players) {

        for (const token of player.tokens) {

            const position =
                getTokenCoordinate(token);

            if (
                position &&
                position.row === row &&
                position.col === col
            ) {

                tokens.push(token);

            }

        }

    }

    return tokens;

}

/* -------------------------------------------------------------------------- */
/* Safe Cells                                                                 */
/* -------------------------------------------------------------------------- */

/**
 * Returns true if a board coordinate
 * is a safe cell.
 *
 * @param {number} row
 * @param {number} col
 * @returns {boolean}
 */
export function isSafePosition(
    row,
    col
) {

    const cell =
        getCell(row, col);

    return Boolean(cell?.safe);

}

/* -------------------------------------------------------------------------- */
/* Capture Rules                                                              */
/* -------------------------------------------------------------------------- */

/**
 * Returns true if the supplied token
 * may be captured.
 *
 * @param {Token} token
 * @returns {boolean}
 */
export function canCapture(token) {

    if (token.inBase) {
        return false;
    }

    if (token.finished) {
        return false;
    }

    if (token.isOnHomePath()) {
        return false;
    }

    const coordinate =
        getTokenCoordinate(token);

    if (!coordinate) {
        return false;
    }

    return !isSafePosition(
        coordinate.row,
        coordinate.col
    );

}

/**
 * Sends a token back to its base.
 *
 * @param {Token} token
 */
export function sendTokenToBase(
    token
) {

    token.reset();

}

/**
 * Attempts to capture another token.
 *
 * Returns true when the capture succeeds.
 *
 * @param {Token} attacker
 * @param {Token} defender
 * @returns {boolean}
 */
export function captureToken(
    attacker,
    defender
) {

    if (
        attacker.color ===
        defender.color
    ) {
        return false;
    }

    if (!canCapture(defender)) {
        return false;
    }

    sendTokenToBase(defender);

    return true;

}




/* -------------------------------------------------------------------------- */
/* Movement Engine                                                            */
/* -------------------------------------------------------------------------- */

/**
 * Moves a token out of its base.
 *
 * @param {Token} token
 */
export function moveOutOfBase(token) {

    token.leaveBase();

}

/**
 * Moves a token to the supplied step.
 *
 * @param {Token} token
 * @param {number} step
 */
export function moveToStep(
    token,
    step
) {

    token.moveTo(step);

}

/**
 * Marks a token as finished.
 *
 * @param {Token} token
 */
export function finishTokenMove(
    token
) {

    token.finish();

}

/**
 * Executes one legal move.
 *
 * @param {GameState} game
 * @param {Token} token
 * @param {number} dice
 * @returns {{
 *     success:boolean,
 *     captured:Token|null,
 *     finished:boolean,
 *     coordinate:{row:number,col:number}|null
 * }}
 */
export function moveToken(
    game,
    token,
    dice
) {

    if (!(game instanceof GameState)) {
        throw new TypeError(
            "Expected GameState."
        );
    }

    if (!(token instanceof Token)) {
        throw new TypeError(
            "Expected Token."
        );
    }

    if (!canMoveToken(token, dice)) {

        return {
            success: false,
            captured: null,
            finished: false,
            coordinate: null
        };

    }

    let captured = null;
    let finished = false;

    /* ------------------------------------------------------ */
    /* Leave base                                             */
    /* ------------------------------------------------------ */

    if (token.inBase) {

        moveOutOfBase(token);

    } else {

        const target =
            getTargetStep(
                token,
                dice
            );

        if (target === STEP.FINISHED) {

            finishTokenMove(token);

            finished = true;

        } else {

            moveToStep(
                token,
                target
            );

        }

    }

    const coordinate =
        getTokenCoordinate(token);

    /* ------------------------------------------------------ */
    /* Capture                                                */
    /* ------------------------------------------------------ */

    if (
        coordinate &&
        !finished
    ) {

        const occupants =
            getTokensOnCell(
                game,
                coordinate.row,
                coordinate.col
            );

        for (const other of occupants) {

            if (other === token) {
                continue;
            }

            if (
                captureToken(
                    token,
                    other
                )
            ) {

                captured = other;
                break;

            }

        }

    }

    game.currentDice = dice;

    game.addMove({

        color: token.color,

        tokenId: token.id,

        dice,

        coordinate,

        captured:
            captured
                ? captured.id
                : null,

        finished

    });

    return {

        success: true,

        captured,

        finished,

        coordinate

    };

}

/**
 * Moves a token without validation.
 *
 * Useful for replay/debugging.
 *
 * @param {Token} token
 * @param {number} step
 */
export function forceMoveToken(
    token,
    step
) {

    if (step === STEP.FINISHED) {

        token.finish();
        return;

    }

    token.moveTo(step);



}

/* -------------------------------------------------------------------------- */
/* Turn Management                                                            */
/* -------------------------------------------------------------------------- */

/**
 * Returns true if the player earns
 * an extra turn.
 *
 * @param {number} dice
 * @param {Token|null} captured
 * @param {boolean} finished
 * @returns {boolean}
 */
export function grantsExtraTurn(
    dice,
    captured,
    finished
) {

    return (
        dice === 6 ||
        captured !== null ||
        finished === true
    );

}

/**
 * Returns the current player.
 *
 * @param {GameState} game
 * @returns {Player}
 */
export function getCurrentPlayer(
    game
) {

    return game.getCurrentPlayer();

}

/**
 * Advances to the next player's turn.
 *
 * @param {GameState} game
 * @returns {Player}
 */
export function nextTurn(
    game
) {

    return game.nextTurn();

}

/**
 * Ends the current turn.
 *
 * @param {GameState} game
 * @param {number} dice
 * @param {Token|null} captured
 * @param {boolean} finished
 * @returns {Player}
 */
export function endTurn(
    game,
    dice,
    captured,
    finished
) {

    if (
        grantsExtraTurn(
            dice,
            captured,
            finished
        )
    ) {

        game.currentDice = null;

        return getCurrentPlayer(game);

    }

    return nextTurn(game);

}

/* -------------------------------------------------------------------------- */
/* Winner                                                                     */
/* -------------------------------------------------------------------------- */

/**
 * Returns true if the player has won.
 *
 * @param {Player} player
 * @returns {boolean}
 */
export function hasPlayerWon(
    player
) {

    return player.hasWon();

}

/**
 * Returns the winner.
 *
 * @param {GameState} game
 * @returns {Player|null}
 */
export function getWinner(
    game
) {

    for (const player of game.players) {

        if (player.hasWon()) {
            return player;
        }

    }

    return null;

}

/**
 * Returns true if the game has ended.
 *
 * @param {GameState} game
 * @returns {boolean}
 */
export function isGameOver(
    game
) {

    return getWinner(game) !== null;

}

/**
 * Marks the game as finished.
 *
 * @param {GameState} game
 * @returns {Player|null}
 */
export function finishGame(
    game
) {

    const winner =
        getWinner(game);

    if (!winner) {
        return null;
    }

    game.finish(winner);

    return winner;

}

/* -------------------------------------------------------------------------- */
/* Utility Helpers                                                            */
/* -------------------------------------------------------------------------- */

/**
 * Returns every active token.
 *
 * @param {GameState} game
 * @returns {Token[]}
 */
export function getActiveTokens(
    game
) {

    return game.players.flatMap(
        player =>
            player.tokens.filter(
                token =>
                    !token.inBase &&
                    !token.finished
            )
    );

}

/**
 * Returns every finished token
 * belonging to a player.
 *
 * @param {Player} player
 * @returns {Token[]}
 */
export function getFinishedTokens(
    player
) {

    return player.getFinishedTokens();

}

/**
 * Returns every base token
 * belonging to a player.
 *
 * @param {Player} player
 * @returns {Token[]}
 */
export function getBaseTokens(
    player
) {

    return player.getBaseTokens();

}

/**
 * Alias for getMovableTokens().
 *
 * @param {Player} player
 * @param {number} dice
 * @returns {Token[]}
 */
export function getLegalMoves(
    player,
    dice
) {

    return getMovableTokens(
        player,
        dice
    );

}

