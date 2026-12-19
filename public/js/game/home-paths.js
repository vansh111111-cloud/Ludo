/**
 * game/home-paths.js
 * --------------------------------------------------------------------------
 * Defines the private home paths for each color.
 *
 * These paths begin immediately after the token leaves
 * the shared outer ring and end at the center.
 *
 * Step mapping:
 *
 * Ring:
 *   0 ... 50
 *
 * Home:
 *   51
 *   52
 *   53
 *   54
 *   55
 *   56 (Finished)
 * --------------------------------------------------------------------------
 */

import {
    BOARD_CELLS,
    COLORS,
    CENTER_CELL
} from "./board-data.js";

/* -------------------------------------------------------------------------- */
/* Deep Freeze                                                                */
/* -------------------------------------------------------------------------- */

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
/* Constants                                                                  */
/* -------------------------------------------------------------------------- */

export const HOME_PATH_LENGTH = 5;

export const HOME_FINISH_STEP = 56;

/* -------------------------------------------------------------------------- */
/* Build Home Paths                                                           */
/* -------------------------------------------------------------------------- */

function buildHomePath(color) {

    return BOARD_CELLS
        .filter(cell =>
            cell.type === "home" &&
            cell.color === color
        )
        .sort((a, b) => a.homeIndex - b.homeIndex);

}
/* -------------------------------------------------------------------------- */
/* Home Paths                                                                 */
/* -------------------------------------------------------------------------- */

/**
 * Private home path for each color.
 *
 * Each path contains exactly 6 cells:
 *
 * homeIndex:
 * 0
 * 1
 * 2
 * 3
 * 4
 * 5 (Center)
 */
export const HOME_PATHS = deepFreeze(
    Object.fromEntries(
        COLORS.map(color => [
            color,
            buildHomePath(color)
        ])
    )
);

/* -------------------------------------------------------------------------- */
/* Validation                                                                 */
/* -------------------------------------------------------------------------- */

for (const color of COLORS) {

    const path = HOME_PATHS[color];

    if (!Array.isArray(path)) {
        throw new Error(
            `Missing home path for "${color}".`
        );
    }

    if (path.length !== HOME_PATH_LENGTH) {
        throw new Error(
            `"${color}" home path must contain exactly ${HOME_PATH_LENGTH} cells.`
        );
    }

    for (let i = 0; i < HOME_PATH_LENGTH; i++) {

        const cell = path[i];

        if (cell.homeIndex !== i) {
            throw new Error(
                `"${color}" home path must be ordered by homeIndex.`
            );
        }

        if (cell.type !== "home") {
            throw new Error(
                `Invalid home cell in "${color}" path.`
            );
        }

        if (cell.color !== color) {
            throw new Error(
                `Home cell color mismatch in "${color}" path.`
            );
        }

    }

}

/* -------------------------------------------------------------------------- */
/* Center Validation                                                          */
/* -------------------------------------------------------------------------- */

if (
    !CENTER_CELL ||
    CENTER_CELL.center !== true
) {
    throw new Error(
        "Center cell is missing from board-data.js."
    );
}
export function getHomeCoordinate(color, index) {
    const cell = HOME_PATHS[color][index];

    if (!cell) {
        return null;
    }

    return {
        row: cell.row,
        col: cell.col
    };
}
