/**
 * -----------------------------------------------------------------------------
 * public/js/game/config.js
 * -----------------------------------------------------------------------------
 * Global configuration for the Classic Ludo game.
 *
 * This module contains only configuration values.
 * -----------------------------------------------------------------------------
 */

export const GAME_CONFIG = Object.freeze({

    /* ---------------------------------------------------------------------- */
    /* Players                                                                */
    /* ---------------------------------------------------------------------- */

    PLAYER_COUNT: 4,

    TOKENS_PER_PLAYER: 4,

    COLORS: Object.freeze([
        "red",
        "green",
        "blue",
        "yellow"
    ]),

    /* ---------------------------------------------------------------------- */
    /* Dice                                                                   */
    /* ---------------------------------------------------------------------- */

    DICE_MIN: 1,

    DICE_MAX: 6,

    EXTRA_TURN_ON_SIX: true,

    /* ---------------------------------------------------------------------- */
    /* Animation                                                              */
    /* ---------------------------------------------------------------------- */

    ENABLE_ANIMATIONS: true,

    ANIMATION_DURATION: 300,

    AI_DELAY: 700,

    /* ---------------------------------------------------------------------- */
    /* Rendering                                                              */
    /* ---------------------------------------------------------------------- */

    TOKEN_SIZE: 36,

    BOARD_SIZE: 15,

    /* ---------------------------------------------------------------------- */
    /* AI                                                                     */
    /* ---------------------------------------------------------------------- */

    AI_ENABLED: true,

    AI_RANDOMNESS: true,

    /* ---------------------------------------------------------------------- */
    /* Audio                                                                  */
    /* ---------------------------------------------------------------------- */

    SOUND_ENABLED: false,

    MUSIC_ENABLED: false,

    /* ---------------------------------------------------------------------- */
    /* Debug                                                                  */
    /* ---------------------------------------------------------------------- */

    DEBUG: true,

    SHOW_COORDINATES: false,

    LOG_MOVES: true

});

/**
 * Returns a configuration value.
 *
 * @param {string} key
 * @returns {*}
 */
export function getConfig(key) {

    return GAME_CONFIG[key];

}

/**
 * Returns true if debug mode is enabled.
 *
 * @returns {boolean}
 */
export function isDebug() {

    return GAME_CONFIG.DEBUG;

}

export default GAME_CONFIG;
