/**
 * ============================================================================
 * server/game/game-state.js
 * ============================================================================
 * Holds the complete state of one multiplayer Ludo match.
 * ============================================================================
 */

const {
    GAME_STATUS
} = require("./constants");

class GameState {

    constructor(roomId) {

        this.roomId = roomId;

        this.players = [];

        this.currentPlayerIndex = 0;

        this.currentDice = null;

       this.sixCount = 0;

      this.extraTurn = false;

this.turnLocked = false;

        this.status = GAME_STATUS.WAITING;

        this.turnNumber = 1;

        this.winner = null;

        this.createdAt = Date.now();

        this.updatedAt = Date.now();

        this.history = [];

    }

    addPlayer(player) {

        this.players.push(player);

        this.touch();

    }

    removePlayer(playerId) {

        this.players = this.players.filter(

            player => player.id !== playerId

        );

        this.touch();

    }

    getCurrentPlayer() {

        return this.players[this.currentPlayerIndex] || null;

    }

    nextTurn() {

    if (this.players.length === 0) {

        return null;

    }

    /*
     * Extra turn?
     */

    if (this.extraTurn) {

        this.extraTurn = false;

        this.currentDice = null;

        this.turnLocked = false;

        this.touch();

        return this.getCurrentPlayer();

    }

    this.currentPlayerIndex =

        (this.currentPlayerIndex + 1)

        % this.players.length;

    this.currentDice = null;

    this.turnLocked = false;

    this.sixCount = 0;

    this.turnNumber++;

    this.touch();

    return this.getCurrentPlayer();

}



    setDice(value) {

        this.currentDice = value;

        this.touch();

    }

    start() {

        this.status = GAME_STATUS.PLAYING;

        this.touch();

    }

    finish(winner) {

        this.status = GAME_STATUS.FINISHED;

        this.winner = winner;

        this.touch();

    }

    touch() {

        this.updatedAt = Date.now();

    }

    addHistory(entry) {

        this.history.push({

            time: Date.now(),

            ...entry

        });

        this.touch();

    }

    lockTurn() {

    this.turnLocked = true;

    this.touch();

}

unlockTurn() {

    this.turnLocked = false;

    this.touch();

}

grantExtraTurn() {

    this.extraTurn = true;

    this.touch();

}

clearExtraTurn() {

    this.extraTurn = false;

    this.touch();

}

incrementSix() {

    this.sixCount++;

    this.touch();

}

resetSix() {

    this.sixCount = 0;

    this.touch();

}

    serialize() {

        return {

           extraTurn: this.extraTurn,

turnLocked: this.turnLocked,

sixCount: this.sixCount,

            roomId: this.roomId,

            status: this.status,

            currentPlayerIndex: this.currentPlayerIndex,

            currentDice: this.currentDice,

            turnNumber: this.turnNumber,

            winner: this.winner,

            createdAt: this.createdAt,

            updatedAt: this.updatedAt,

            players: this.players.map(

                player => player.serialize()

            ),

            history: this.history

        };

    }

}

module.exports = GameState;
