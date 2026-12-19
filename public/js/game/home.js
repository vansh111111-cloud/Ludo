/**
 * -----------------------------------------------------------------------------
 * public/js/game/home.js
 * -----------------------------------------------------------------------------
 * Entry point for the Classic Ludo game.
 *
 * Responsibilities:
 *  - Wait for the page to load
 *  - Create the Board engine
 *  - Create the Renderer
 *  - Create the Game controller
 *  - Render the initial board
 * -----------------------------------------------------------------------------
 */


import Board from "./board.js";
alert("HOME.JS LOADED");
import Renderer from "./renderer.js";

import Game from "./game.js";
import socket from "../network/socket.js";

socket.emit("joinRoom",{

    roomId:window.ROOM_ID,

    userId:window.USER_ID

});

socket.on("roomJoined", (data) => {

    sessionStorage.setItem(
        "roomId",
        data.roomId
    );

    console.log(data);

});
socket.on("diceRolled", ({ dice }) => {

    console.log("Server Dice =", dice);

    game.board.setDice(dice);

    diceCube.classList.remove("rolling");

    diceCube.style.transform =
        "rotateX(720deg) rotateY(720deg) " +
        rotations[dice];

    const movable = game.board.getMovableTokens();

    game.waitingForMove = movable.length > 0;

    game.renderer.highlightMovableTokens(movable);

    if (!game.waitingForMove) {
        diceButton.disabled = false;
    }

});


socket.on("gameState", ({ state, playerColor, result }) => {

    console.log("GameState received");

     if (playerColor) {

    localStorage.setItem(

        "playerColor",

        playerColor

    );

}

    game.board.deserialize(state);

    game.refresh();

    /*
     * Re-enable dice if this client
     * is the current player.
     */

    const me = localStorage.getItem("userId");

    const currentPlayer =

        game.board.getCurrentPlayer();

    if (

        currentPlayer &&

        currentPlayer.id === me

    ) {

        document
            .getElementById("diceButton")
            .disabled = false;

    }

});


socket.on("roomFull", () => {

    alert("Room is already full.");

    window.location.href = "/";

});
socket.on("waitingForOpponent", () => {

    console.log("Waiting for opponent...");

});
socket.on("matchFound", (data) => {

    console.log("Match Found");

    console.log(data);

    localStorage.setItem(

        "roomId",

        data.roomId

    );

    localStorage.setItem(

        "playerColor",

        data.playerColor

    );

   

        window.location.href =

        `/game/${data.roomId}`;

    

});
let board = null;
let renderer = null;
let game = null;

/**
 * Returns the board instance.
 *
 * @returns {Board}
 */
export function getBoard() {
    return board;
}

/**
 * Returns the renderer instance.
 *
 * @returns {Renderer}
 */
export function getRenderer() {
    return renderer;
}

/**
 * Returns the game controller.
 *
 * @returns {Game}
 */
export function getGame() {
    return game;
}


/**
 * Initializes the entire game.
 */
function initializeGame() {

    const container =
        document.getElementById("ludoBoard");

    if (!container) {
        throw new Error(
            "Cannot find #ludoBoard."
        );
    }
    
    /* ------------------------------------------------------------------ */
    /* Create Engine                                                      */
    /* ------------------------------------------------------------------ */

    const humanColor =
    sessionStorage.getItem("playerColor") || "red";

const computerColor =
    sessionStorage.getItem("computerColor") || "yellow";

board = new Board({
    players: [
        humanColor,
        computerColor
    ]
});
console.log(board.getPlayers().map(p => p.color));


    renderer = new Renderer(container);

    game = new Game({
        board,
        renderer,
       socket
    });

   const roomId =
    window.ROOM_ID;

socket.emit("joinRoom", {

    roomId: window.ROOM_ID,
    userId: window.USER_ID
});

renderer.onTokenClick = (token) => {

    socket.emit("moveToken", {

        roomId: window.ROOM_ID,

        tokenId: token.id

    });

};

socket.on("adminDiceSet", ({ value }) => {

    console.log(

        "Next server dice:",

        value

    );

});

    /* ------------------------------------------------------------------ */
    /* Build Board                                                        */
    /* ------------------------------------------------------------------ */

    renderer.createBoard();
alert(
    "BOARD CELLS CREATED: " +
    document.querySelectorAll("#ludoBoard .board-cell").length
);    

  console.log(
    "BOARD ELEMENT:",
    document.querySelector("#ludoBoard .ludo-board")
);

console.log(
    "BOARD CELLS:",
    document.querySelectorAll("#ludoBoard .board-cell").length
);
   
    renderer.createTokens(
        board.getPlayers()
    );

    renderer.render(board);

    /* ------------------------------------------------------------------ */
    /* Start Game                                                         */
    /* ------------------------------------------------------------------ */

    board.start();

    console.log(
        "Classic Ludo initialized successfully."
    );

}

/* ---------------------------------------------------------------------- */
/* Page Load                                                              */
/* ---------------------------------------------------------------------- */




document.addEventListener(
    "DOMContentLoaded",
    () => {

        try {

          if (!localStorage.getItem("userId")) {

    localStorage.setItem(

        "userId",

        crypto.randomUUID()

    );

}

            initializeGame();
         
          socket.emit("joinRoom", {

    roomId:

        sessionStorage.getItem("roomId"),

    userId:

        localStorage.getItem("userId")

});
      
            const roomId =
    sessionStorage.getItem("roomId");

if (roomId) {

    socket.emit("joinRoom", {

        roomId,

        userId: window.USER_ID

    });

}
          
          if (window.USER_ROLE === "admin") {

    const panel =
        document.getElementById("adminDicePanel");

    panel.classList.remove("hidden");

    panel.querySelectorAll("button")
        .forEach(button => {

            button.addEventListener("click", () => {

                socket.emit("adminDice", {

    roomId: window.ROOM_ID,

    value: Number(

        button.dataset.value

    )

});

                console.log(
                    "Admin Dice =",
                    game.adminDice
                );

            });

        });

}
const diceButton = document.getElementById("diceButton");
const diceCube = document.getElementById("diceCube");

const rotations = {

    1: "rotateX(0deg) rotateY(0deg)",

    2: "rotateY(180deg)",

    3: "rotateY(-90deg)",

    4: "rotateY(90deg)",

    5: "rotateX(-90deg)",

    6: "rotateX(90deg)"

};

diceButton.addEventListener("click", () => {

    if (game.isWaitingForMove()) {
        return;
    }

    diceButton.disabled = true;

    socket.emit("rollDice", {
    roomId: window.ROOM_ID
});

    // Random spin amount
    const spinX = 1080 + Math.floor(Math.random() * 720);
    const spinY = 1080 + Math.floor(Math.random() * 720);
    const spinZ = Math.floor(Math.random() * 360);

    diceCube.style.transition =
        "transform 1.2s cubic-bezier(.17,.67,.24,1.35)";

    diceCube.style.transform =
        `rotateX(${spinX}deg)
         rotateY(${spinY}deg)
         rotateZ(${spinZ}deg)`;

    setTimeout(() => {

        diceCube.style.transition =
            "transform .35s ease-out";

        diceCube.style.transform =
            rotations[value];

        diceButton.disabled = game.isWaitingForMove();

    }, 1200);

});
            /* ---------------------------------------------------------- */
            /* Debug Helpers                                              */
            /* ---------------------------------------------------------- */

            window.board = board;
            window.renderer = renderer;
            window.game = game;

          window.socket = socket;

            console.log(
                "Board:",
                board
            );

            console.log(
                "Renderer:",
                renderer
            );

            console.log(
                "Game:",
                game
            );

        } catch (error) {

            console.error(
                "Failed to initialize Classic Ludo:",
                error
            );

        }

    }
);

/* ---------------------------------------------------------------------- */
/* Exports                                                                */
/* ---------------------------------------------------------------------- */

export default {
    getBoard,
    getRenderer,
    getGame
};
