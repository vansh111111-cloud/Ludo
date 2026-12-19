/**
 * -----------------------------------------------------------------------------
 * server/game-manager.js
 * -----------------------------------------------------------------------------
 * Manages every active Ludo room.
 * -----------------------------------------------------------------------------
 */

const Board = require("./game/board");

const {
    generateRoomId
} = require("./utils/room-id");

class GameManager {

    constructor() {

        this.games = new Map();

    }

    createGame(roomId = null, players = ["red", "yellow"]) {

        if (!roomId) {

            do {

                roomId = generateRoomId();

            } while (this.games.has(roomId));

        }

     const board = new Board(roomId);

        board.start();

        const game = {

            roomId,

            board,

            sockets: new Map(),

            players: new Map(),

           playerAssignments: {

    red: null,

    yellow: null,

    green: null,

    blue: null

},


            betAmount: 0,

           nextDice: null,

            hostUserId: null,

            guestUserId: null,

            isPrivate: false,

            createdAt: Date.now()

        };

        this.games.set(roomId, game);

        return game;

    }

    createPrivateRoom(hostUserId, betAmount) {

        const game = this.createGame();

        game.hostUserId = hostUserId;

        game.betAmount = betAmount;

        game.isPrivate = true;

        return game;

    }

    joinPrivateRoom(roomId, userId) {

        const game = this.games.get(roomId);

        if (!game) {

            return null;

        }

        game.guestUserId = userId;

        return game;

    }

    getGame(roomId) {

        return this.games.get(roomId);

    }

    removeGame(roomId) {

        this.games.delete(roomId);

    }

    hasGame(roomId) {

        return this.games.has(roomId);

    }

    getAllGames() {

        return [...this.games.values()];

    }

}

module.exports = new GameManager();
