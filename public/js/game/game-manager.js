const GameState = require("./game-state");
const {
    generateRoomId
} = require("./utils/room-id");
class GameManager {

    constructor() {

        this.games = new Map();

    }

   const Board = require("../game/board");

createGame(roomId, players = ["red", "yellow"]) {

    const board = new Board({

        players

    });

    board.start();

    const game = {

        roomId,

        board

      sockets: new Map()

    };

    this.games.set(roomId, game);

    return game;

}

      createPrivateRoom(hostUserId, betAmount) {

    let roomId;

    do {

        roomId = generateRoomId();

    } while (this.games.has(roomId));

    const game = this.createGame(roomId);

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

    get(roomId) {

        return this.games.get(roomId);

    }

    remove(roomId) {

        this.games.delete(roomId);

    }

}

module.exports = new GameManager();
