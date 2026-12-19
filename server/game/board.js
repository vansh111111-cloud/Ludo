/**
 * ============================================================================
 * server/game/board.js
 * ============================================================================
 * Server Authoritative Ludo Engine
 *
 * Only the server is allowed to change the game.
 * ============================================================================
 */

const GameState = require("./game-state");
const Player = require("./player");
const {

    captureTokens

} = require("./rules/capture");

const {

    nextTurn

} = require("./rules/turn");
const {

    getWinner

} = require("./rules/winner");
const {

    validateDice,

    rollDice

} = require("./rules/dice");

class Board {

    constructor(roomId) {

        this.state = new GameState(roomId);

    }

    /* ================================================================
       Players
       ================================================================ */

    addPlayer({

        id,

        username,

        socketId,

        color

    }) {

        const player = new Player({

            id,

            username,

            socketId,

            color

        });

        this.state.addPlayer(player);

        return player;

    }

    getPlayers() {

        return this.state.players;

    }

    getCurrentPlayer() {

        return this.state.getCurrentPlayer();

    }

    /* ================================================================
       Game
       ================================================================ */

    start() {

        this.state.start();

    }

    finish(winner) {

        this.state.finish(winner);

    }

    /* ================================================================
       Dice
       ================================================================ */

    rollDice() {

    const value = rollDice();

    this.state.setDice(value);

    return value;

}

    setDice(value) {

      if (!validateDice(value))
 {

            throw new Error("Invalid dice");

        }

        this.state.setDice(value);

        return value;

    }

    getDice() {

        return this.state.currentDice;

    }

    clearDice() {

        this.state.currentDice = null;

    }

    /* ================================================================
       Turn
       ================================================================ */

    nextTurn() {

        return this.state.nextTurn();

    }

    /* ================================================================
       Moves
       ================================================================ */

   
moveToken(playerId, tokenId) {

    const player = this.state.players.find(
        p => p.id === playerId
    );

    if (!player) {

        return {
            moved: false,
            error: "Player not found"
        };

    }

    const token = player.tokens.find(
        t => t.id === tokenId
    );

    if (!token) {

        return {
            moved: false,
            error: "Token not found"
        };

    }

    const MoveEngine = require("./move-engine");

    const result = MoveEngine.move({

        board: this,

        player,

        token,

        dice: this.state.currentDice

    });

    if (!result.moved) {

        return result;

    }

    /*
     * Winner?
     */

    const winner = getWinner(

        this.state.players

    );

    if (winner) {

        this.finish(winner.id);

        result.winner = winner.id;

    }

    /*
     * Advance turn if no extra turn.
     */

    if (!result.extraTurn && !winner) {

        nextTurn(this, result);

    }

    /*
     * Dice has been consumed.
     */

    this.clearDice();

    return result;

}



       /* ================================================================
       Save
       ================================================================ */

    serialize() {

        return this.state.serialize();

    }

}

module.exports = Board;
