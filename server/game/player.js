/**
 * ============================================================================
 * server/game/player.js
 * ============================================================================
 * Represents one player inside a room.
 * Owns the player's tokens and connection state.
 * ============================================================================
 */

const Token = require("./token");
const BoardData =
    require("./board-data");
const {
    TOKENS_PER_PLAYER
} = require("./constants");

class Player {

    constructor({

        id,

        username,

        socketId,

        color

    }) {

        this.id = id;

        this.username = username;

        this.socketId = socketId;

        this.color = color;

       /*
 * Board information
 */

this.startCell =
    BoardData.getStartCell(color);

this.homeEntrance =
    BoardData.getHomeEntrance(color);

this.startIndex =
    this.startCell
        ? this.startCell.pathIndex
        : 0;

this.homePath =

    BoardData.getHomePath(color);

this.homeEntranceIndex =
    this.homeEntrance
        ? this.homeEntrance.pathIndex
        : null;

        this.connected = true;

        this.ready = false;

        this.tokens = [];

        for (let i = 0; i < TOKENS_PER_PLAYER; i++) {

            this.tokens.push(

                new Token(color, i)

            );

        }

    }

    setSocket(socketId) {

        this.socketId = socketId;

        this.connected = true;

    }

    disconnect() {

        this.connected = false;

    }

    reconnect(socketId) {

        this.socketId = socketId;

        this.connected = true;

    }

    setReady(value = true) {

        this.ready = value;

    }

    hasFinished() {

        return this.tokens.every(

            token => token.finished

        );

    }

    reset() {

        this.ready = false;

        this.connected = true;

        this.tokens.forEach(

            token => token.reset()

        );

    }

    serialize() {

        return {

            id: this.id,

            username: this.username,

            socketId: this.socketId,

            color: this.color,

            connected: this.connected,

            ready: this.ready,

            tokens: this.tokens.map(

                token => token.serialize()

            )

        };

    }

}

module.exports = Player;
