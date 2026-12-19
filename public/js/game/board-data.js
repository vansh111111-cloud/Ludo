/**
 * -----------------------------------------------------------------------------
 * game/board-data.js
 * -----------------------------------------------------------------------------
 *
 * Canonical board data access layer for the Classic 15×15 Ludo engine.
 *
 * This module NEVER hardcodes board coordinates.
 *
 * Every coordinate, flag and path index comes from:
 *
 *      data/canonical-board-spec.json
 *
 * The JSON file is the SINGLE SOURCE OF TRUTH.
 *
 * Responsibilities:
 *   • Validate the JSON specification.
 *   • Deep-freeze all exported structures.
 *   • Build fast lookup tables.
 *   • Export immutable board constants.
 *
 * This module contains NO:
 *   • rendering
 *   • canvas code
 *   • DOM manipulation
 *   • movement logic
 *   • rules
 *   • AI
 *   • networking
 * -----------------------------------------------------------------------------
 */


/* ============================================================================
 * CONSTANTS
 * ========================================================================== */

/**
 * Width/height of the board.
 */


import boardSpec from "./data/canonical-board-spec.json" with { type: "json" };
alert("JSON imported");
export const BOARD_SIZE = 15;

/**
 * Canonical player colors.
 */
export const COLORS = Object.freeze([
    "red",
    "green",
    "blue",
    "yellow"
]);

/**
 * Allowed cell types.
 */
const VALID_TYPES = Object.freeze([
    null,
    "base",
    "path",
    "home",
    "center"
]);

/**
 * Allowed colors.
 */
const VALID_COLORS = Object.freeze([
    null,
    "red",
    "green",
    "blue",
    "yellow"
]);

/* ============================================================================
 * UTILITIES
 * ========================================================================== */

/**
 * Deep-freezes any object recursively.
 *
 * @template T
 * @param {T} value
 * @returns {Readonly<T>}
 */
function deepFreeze(value) {

    if (
        value === null ||
        typeof value !== "object" ||
        Object.isFrozen(value)
    ) {
        return value;
    }

    Object.freeze(value);

    for (const key of Reflect.ownKeys(value)) {
        deepFreeze(value[key]);
    }

    return value;
}

/**
 * Returns true if coordinate lies inside the board.
 *
 * @param {number} row
 * @param {number} col
 * @returns {boolean}
 */
export function isBoardCoordinate(row, col) {

    return (
        Number.isInteger(row) &&
        Number.isInteger(col) &&
        row >= 0 &&
        row < BOARD_SIZE &&
        col >= 0 &&
        col < BOARD_SIZE
    );
}

/**
 * Normalizes and validates a color.
 *
 * @param {string} color
 * @returns {string}
 */
function normalizeColor(color) {

    if (typeof color !== "string") {
        throw new TypeError(
            "Color must be a string."
        );
    }

    const normalized = color.trim().toLowerCase();

    if (!COLORS.includes(normalized)) {
        throw new RangeError(
            `Invalid color "${color}".`
        );
    }

    return normalized;
}

/* ============================================================================
 * LOAD BOARD SPECIFICATION
 * ========================================================================== */

const cells = Array.isArray(boardSpec.cells)
    ? boardSpec.cells.map(cell => ({ ...cell }))
    : [];

/* ============================================================================
 * VALIDATION
 * ========================================================================== 
*/
alert(
    "BOARD_SIZE = " + BOARD_SIZE +
    "\nboardSpec.boardSize = " + boardSpec.boardSize
);
console.log("BOARD_SIZE =", BOARD_SIZE);
console.log("boardSpec.boardSize =", boardSpec.boardSize);
if (boardSpec.boardSize !== BOARD_SIZE) {
    throw new Error(
        `BOARD_SIZE=${BOARD_SIZE}, boardSpec.boardSize=${boardSpec.boardSize}`
    );
}

 if (cells.length !== 225) {
    throw new Error(
        `Expected exactly 225 cells, found ${cells.length}.`
    );
}

const coordinateSet = new Set();

let startCount = 0;
let safeCount = 0;
let entranceCount = 0;
let centerCount = 0;

for (const cell of cells) {

    const {
        row,
        col,
        type,
        color
    } = cell;

    if (!isBoardCoordinate(row, col)) {
        throw new Error(
            `Invalid coordinate (${row}, ${col}).`
        );
    }

    const key = `${row},${col}`;

if (coordinateSet.has(key)) {
    throw new Error(
        `Duplicate coordinate (${row}, ${col}).`
    );
}

coordinateSet.add(key);

if (!VALID_TYPES.includes(type)) {
    throw new Error(
        `Invalid cell type "${type}" at (${row}, ${col}).`
    );
}

    if (!VALID_COLORS.includes(color)) {
        throw new Error(
            `Invalid color "${color}" at (${row}, ${col}).`
        );
    }

    if (cell.start === true) {
        startCount++;
    }

    if (cell.safe === true) {
        safeCount++;
    }

    if (cell.homeEntrance === true) {
        entranceCount++;
    }

    if (cell.center === true) {
        centerCount++;
    }
}

if (startCount !== 4) {
    throw new Error(
        `Expected exactly 4 start cells, found ${startCount}.`
    );
}

if (safeCount !== 8) {
    throw new Error(
        `Expected exactly 8 safe cells, found ${safeCount}.`
    );
}

if (entranceCount !== 4) {
    throw new Error(
        `Expected exactly 4 home entrances, found ${entranceCount}.`
    );
}

if (centerCount !== 1) {
    throw new Error(
        `Expected exactly 1 center cell, found ${centerCount}.`
    );
}

/*

 ============================================================================
 * BUILD IMMUTABLE BOARD
 * ========================================================================== */

/**
 * Every board cell.
 *
 * Deep frozen so no engine module can mutate the board.
 */
export const BOARD_CELLS = deepFreeze(cells);

/* ============================================================================
 * LOOKUP TABLES
 * ========================================================================== */

/**
 * Coordinate lookup.
 *
 * Key:
 *   "row,col"
 *
 * Value:
 *   Cell object
 */
const coordinateMap = new Map();

/**
 * Path lookup.
 *
 * Key:
 *   pathIndex (0-51)
 *
 * Value:
 *   Cell object
 */
const pathMap = new Map();

for (const cell of BOARD_CELLS) {

    coordinateMap.set(
        `${cell.row},${cell.col}`,
        cell
    );

    if (cell.pathIndex !== null) {

        if (pathMap.has(cell.pathIndex)) {
            throw new Error(
                `Duplicate pathIndex ${cell.pathIndex}.`
            );
        }

        pathMap.set(
            cell.pathIndex,
            cell
        );
    }
}

/**
 * Read-only lookup maps.
 */
export const CELL_MAP = deepFreeze(coordinateMap);

export const PATH_MAP = deepFreeze(pathMap);

/* ============================================================================
 * DERIVED STRUCTURES
 * ========================================================================== */

/**
 * Base cells grouped by color.
 *
 * Each color contains exactly four cells.
 */
export const BASES = deepFreeze(

    Object.fromEntries(

        COLORS.map(color => [

            color,

            BOARD_CELLS.filter(
                cell => cell.baseColor === color
            )

        ])

    )

);

/**
 * One start cell per color.
 */
export const START_CELLS = deepFreeze(

    Object.fromEntries(

        COLORS.map(color => [

            color,

            BOARD_CELLS.find(

                cell =>
                    cell.start === true &&
                    cell.color === color

            ) ?? null

        ])

    )

);

/**
 * One home entrance per color.
 */
export const HOME_ENTRANCES = deepFreeze(

    Object.fromEntries(

        COLORS.map(color => [

            color,

            BOARD_CELLS.find(

                cell =>
                    cell.homeEntrance === true &&
                    cell.color === color

            ) ?? null

        ])

    )

);

/**
 * Eight safe cells.
 */
export const SAFE_CELLS = deepFreeze(

    BOARD_CELLS.filter(

        cell => cell.safe === true

    )

);

/**
 * Single center cell.
 */
export const CENTER_CELL = deepFreeze(

    BOARD_CELLS.find(

        cell => cell.center === true

    ) ?? null

);

/* -------------------------------------------------------------------------- */
/* Utility Functions                                                           */
/* -------------------------------------------------------------------------- */

/**
 * Returns true if the coordinate is inside the board.
 *
 * @param {number} row
 * @param {number} col
 * @returns {boolean}
 */


/**
 * Returns the cell at the given coordinate.
 *
 * @param {number} row
 * @param {number} col
 * @returns {Readonly<object>|null}
 */
export function getCell(row, col) {
    if (!isBoardCoordinate(row, col)) {
        return null;
    }

    return coordinateMap.get(`${row},${col}`) ?? null;
}

/**
 * Returns every base cell belonging to a color.
 *
 * @param {"red"|"green"|"blue"|"yellow"} color
 * @returns {ReadonlyArray<object>}
 */
export function getBase(color) {
    return BASES[color] ?? [];
}

/**
 * Returns the start cell of a color.
 *
 * @param {"red"|"green"|"blue"|"yellow"} color
 * @returns {object|null}
 */
export function getStartCell(color) {
    return START_CELLS[color] ?? null;
}

/**
 * Returns the home entrance cell of a color.
 *
 * @param {"red"|"green"|"blue"|"yellow"} color
 * @returns {object|null}
 */
export function getHomeEntrance(color) {
    return HOME_ENTRANCES[color] ?? null;
}

/**
 * Returns all safe cells.
 *
 * @returns {ReadonlyArray<object>}
 */
export function getSafeCells() {
    return SAFE_CELLS;
}

/**
 * Returns the center cell.
 *
 * @returns {object|null}
 */
export function getCenterCell() {
    return CENTER_CELL;
}

/**
 * Returns true if the coordinate is a safe cell.
 *
 * @param {number} row
 * @param {number} col
 * @returns {boolean}
 */
export function isSafeCell(row, col) {
    const cell = getCell(row, col);
    return Boolean(cell?.safe);
}

/**
 * Returns true if the coordinate is a start cell.
 *
 * @param {number} row
 * @param {number} col
 * @returns {boolean}
 */
export function isStartCell(row, col) {
    const cell = getCell(row, col);
    return Boolean(cell?.start);
}

/**
 * Returns true if the coordinate is a home entrance.
 *
 * @param {number} row
 * @param {number} col
 * @returns {boolean}
 */
export function isHomeEntrance(row, col) {
    const cell = getCell(row, col);
    return Boolean(cell?.homeEntrance);
}

/**
 * Returns true if the coordinate is the center.
 *
 * @param {number} row
 * @param {number} col
 * @returns {boolean}
 */
export function isCenterCell(row, col) {
    const cell = getCell(row, col);
    return Boolean(cell?.center);
}

/* -------------------------------------------------------------------------- */
/* Freeze exported structures                                                  */
/* -------------------------------------------------------------------------- */

deepFreeze(BOARD_CELLS);
deepFreeze(BASES);
deepFreeze(START_CELLS);
deepFreeze(HOME_ENTRANCES);
deepFreeze(SAFE_CELLS);
deepFreeze(CENTER_CELL);
