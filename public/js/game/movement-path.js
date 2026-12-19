/**
 * @file game/movement-path.js
 * @description
 * Canonical movement path for the Classic Ludo engine.
 *
 * This module derives every outer-ring movement cell from board-data.js.
 * No coordinates are hardcoded.
 */

import {
    BOARD_CELLS,
    COLORS
} from "./board-data.js";
export const RING_LENGTH = 52;
/**
 * Deep freezes an object recursively.
 *
 * @template T
 * @param {T} value
 * @returns {Readonly<T>}
 */
function deepFreeze(value) {
    if (
        value &&
        typeof value === "object" &&
        !Object.isFrozen(value)
    ) {
        Object.freeze(value);

        for (const key of Reflect.ownKeys(value)) {
            deepFreeze(value[key]);
        }
    }

    return value;
}

/* -------------------------------------------------------------------------- */
/* Build Outer Path                                                           */
/* -------------------------------------------------------------------------- */

/**
 * Every cell that belongs to the shared outer movement ring.
 * These are identified by having a non-null pathIndex.
 */
const outerPath = BOARD_CELLS
    .filter(cell => cell.pathIndex !== null)
    .sort((a, b) => a.pathIndex - b.pathIndex);

/**
 * Validate path length.
 */
if (outerPath.length !== 52) {
    throw new Error(
        `movement-path.js: Expected 52 outer path cells but found ${outerPath.length}.`
    );
}

/**
 * Validate unique path indices.
 */
const seen = new Set();

for (const cell of outerPath) {

    if (!Number.isInteger(cell.pathIndex)) {
        throw new Error(
            `movement-path.js: Invalid pathIndex at (${cell.row}, ${cell.col}).`
        );
    }

    if (seen.has(cell.pathIndex)) {
        throw new Error(
            `movement-path.js: Duplicate pathIndex ${cell.pathIndex}.`
        );
    }

    seen.add(cell.pathIndex);
}

/**
 * Ensure indices are exactly 0..51.
 */
for (let i = 0; i < 52; i++) {

    if (!seen.has(i)) {

        throw new Error(
            `movement-path.js: Missing pathIndex ${i}.`
        );

    }

}

/**
 * Frozen ordered outer path.
 *
 * OUTER_PATH[0] corresponds to pathIndex 0.
 */
export const OUTER_PATH = deepFreeze(
    outerPath.map(cell => Object.freeze({ ...cell }))
);
/* -------------------------------------------------------------------------- */
/* Build absolute lookup table                                                */
/* -------------------------------------------------------------------------- */
export const START_INDEX = deepFreeze({
    red: 1,
    green: 40,
    blue: 14,
    yellow: 27
});


const absoluteLookup = new Map();

for (const color of COLORS) {
    const startIndex = START_INDEX[color];

    for (let step = 0; step < RING_LENGTH; step++) {
        const absoluteIndex = (startIndex + step) % RING_LENGTH;

        absoluteLookup.set(
            `${color}:${step}`,
            absoluteIndex
        );
    }
}

/* -------------------------------------------------------------------------- */
/* Exports                                                                    */
/* -------------------------------------------------------------------------- */

/**
 * Maps each color to its absolute start index on the outer ring.
 *
 * Example:
 * START_INDEX.red === 0
 */

/**
 * Reverse lookup:
 * Absolute ring index → color-relative step.
 */
export const RELATIVE_STEP = deepFreeze(
    Object.fromEntries(
        COLORS.map((color) => [
            color,
            Array.from(
                { length: RING_LENGTH },
                (_, absolute) =>
                    (absolute - START_INDEX[color] + RING_LENGTH) %
                    RING_LENGTH
            )
        ])
    )
);

/* -------------------------------------------------------------------------- */
/* Helper Functions                                                           */
/* -------------------------------------------------------------------------- */

/**
 * Convert a player's relative step (0-51)
 * into an absolute board path index.
 *
 * @param {"red"|"green"|"blue"|"yellow"} color
 * @param {number} step
 * @returns {number}
 */
export function getAbsoluteIndex(color, step) {
    if (!START_INDEX.hasOwnProperty(color)) {
        throw new Error(`Unknown color "${color}".`);
    }

    if (
        !Number.isInteger(step) ||
        step < 0 ||
        step >= RING_LENGTH
    ) {
        throw new RangeError(
            `Step must be between 0 and ${RING_LENGTH - 1}.`
        );
    }

    return absoluteLookup.get(`${color}:${step}`);
}

/**
 * Convert an absolute board index
 * into a player's relative step.
 *
 * @param {"red"|"green"|"blue"|"yellow"} color
 * @param {number} absoluteIndex
 * @returns {number}
 */
export function getRelativeStep(color, absoluteIndex) {
    if (!START_INDEX.hasOwnProperty(color)) {
        throw new Error(`Unknown color "${color}".`);
    }

    if (
        !Number.isInteger(absoluteIndex) ||
        absoluteIndex < 0 ||
        absoluteIndex >= RING_LENGTH
    ) {
        throw new RangeError(
            `Absolute index must be between 0 and ${RING_LENGTH - 1}.`
        );
    }

    return RELATIVE_STEP[color][absoluteIndex];
}
/* -------------------------------------------------------------------------- */
/* Home entry                                                                 */
/* -------------------------------------------------------------------------- */

/**
 * Absolute ring index where each color leaves
 * the outer ring and enters its home path.
 *
 * This is exactly one complete lap after the
 * token leaves its own start cell.
 */
export const HOME_ENTRY_INDEX = deepFreeze({
    red: 50,
    green: 11,
    blue: 24,
    yellow: 37
});

/**
 * Returns true if the given absolute ring index
 * is the home entry for the specified color.
 *
 * @param {"red"|"green"|"blue"|"yellow"} color
 * @param {number} absoluteIndex
 * @returns {boolean}
 */
export function isHomeEntry(color, absoluteIndex) {
    if (!START_INDEX.hasOwnProperty(color)) {
        throw new Error(`Unknown color "${color}".`);
    }

    return HOME_ENTRY_INDEX[color] === absoluteIndex;
}

/* -------------------------------------------------------------------------- */
/* Ring navigation                                                            */
/* -------------------------------------------------------------------------- */

/**
 * Returns the next absolute ring index.
 *
 * @param {number} index
 * @returns {number}
 */
export function getNextIndex(index) {
    if (
        !Number.isInteger(index) ||
        index < 0 ||
        index >= RING_LENGTH
    ) {
        throw new RangeError(
            `Index must be between 0 and ${RING_LENGTH - 1}.`
        );
    }

    return (index + 1) % RING_LENGTH;
}

/**
 * Returns the previous absolute ring index.
 *
 * @param {number} index
 * @returns {number}
 */
export function getPreviousIndex(index) {
    if (
        !Number.isInteger(index) ||
        index < 0 ||
        index >= RING_LENGTH
    ) {
        throw new RangeError(
            `Index must be between 0 and ${RING_LENGTH - 1}.`
        );
    }

    return (index - 1 + RING_LENGTH) % RING_LENGTH;
}

/* -------------------------------------------------------------------------- */
/* Validation                                                                 */
/* -------------------------------------------------------------------------- */

for (const color of COLORS) {

    if (!(color in START_INDEX)) {
        throw new Error(
            `Missing START_INDEX for "${color}".`
        );
    }

    if (!(color in HOME_ENTRY_INDEX)) {
        throw new Error(
            `Missing HOME_ENTRY_INDEX for "${color}".`
        );
    }

    if (
        START_INDEX[color] < 0 ||
        START_INDEX[color] >= RING_LENGTH
    ) {
        throw new Error(
            `Invalid START_INDEX for "${color}".`
        );
    }

    if (
        HOME_ENTRY_INDEX[color] < 0 ||
        HOME_ENTRY_INDEX[color] >= RING_LENGTH
    ) {
        throw new Error(
            `Invalid HOME_ENTRY_INDEX for "${color}".`
        );
    }
}

export function getStepCoordinate(color, step) {
    const absolute = getAbsoluteIndex(color, step);
    const cell = OUTER_PATH[absolute];

    return {
        row: cell.row,
        col: cell.col
    };
}

deepFreeze(START_INDEX);
deepFreeze(HOME_ENTRY_INDEX);
deepFreeze(RELATIVE_STEP);

Object.freeze(getAbsoluteIndex);
Object.freeze(getRelativeStep);
Object.freeze(getNextIndex);
Object.freeze(getPreviousIndex);
Object.freeze(isHomeEntry);
