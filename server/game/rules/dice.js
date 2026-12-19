/**
 * ============================================================================
 * server/game/rules/dice.js
 * ============================================================================
 * Dice rule helpers.
 * ============================================================================
 */

const {
    DICE
} = require("../constants");

function rollDice() {

    return Math.floor(

        Math.random() *

        DICE.MAX

    ) + DICE.MIN;

}

function validateDice(value) {

    return Number.isInteger(value) &&

        value >= DICE.MIN &&

        value <= DICE.MAX;

}

module.exports = {

    rollDice,

    validateDice

};
