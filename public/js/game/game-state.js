class GameState {

    constructor(roomId) {

        this.roomId = roomId;

        this.players = [];

        this.turn = "red";

        this.dice = null;

        this.started = false;

        this.finished = false;

        this.board = null;

    }

}

module.exports = GameState;
