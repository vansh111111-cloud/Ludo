/**
 * -----------------------------------------------------------------------------
 * public/js/game/renderer.js
 * -----------------------------------------------------------------------------
 * Renders the Classic Ludo board.
 *
 * Responsibilities
 *  - Draw board cells
 *  - Create token elements
 *  - Update token positions
 *  - Highlight legal moves
 *  - Update UI after engine events
 * -----------------------------------------------------------------------------
 */

import {
    BOARD_CELLS,
    getCell
} from "./board-data.js";


export default class Renderer {

    /**
     * @param {HTMLElement|string} container
     */
    constructor(container) {

        this.container =
            typeof container === "string"
                ? document.querySelector(container)
                : container;

        if (!this.container) {
            throw new Error(
                "Renderer container not found."
            );
        }

        this.cellElements = new Map();

        this.tokenElements = new Map();

    }

    /* ---------------------------------------------------------------------- */
    /* Board Creation                                                         */
    /* ---------------------------------------------------------------------- */

    /**
     * Creates every board cell.
     */

      
    createBoard() {


        this.container.innerHTML = "";

        const board = document.createElement("div");

        board.className = "ludo-board";
       const parkingLayer = document.createElement("div");
parkingLayer.className = "parking-layer";

this.parkingLayer = parkingLayer;
        for (const cell of BOARD_CELLS) {

            const element = document.createElement("div");

            element.classList.add("board-cell");

            element.dataset.row = cell.row;
            element.dataset.col = cell.col;
            
           /* White parking area inside each base */

const r = cell.row;
const c = cell.col;

if (
    (r >= 1 && r <= 4 && c >= 1 && c <= 4) ||     // Red
    (r >= 1 && r <= 4 && c >= 10 && c <= 13) ||   // Blue
    (r >= 10 && r <= 13 && c >= 1 && c <= 4) ||   // Green
    (r >= 10 && r <= 13 && c >= 10 && c <= 13)    // Yellow
){
    element.classList.add("parking");
}  

            if (

    // Red
    (cell.row === 1 && cell.col === 1) ||
    (cell.row === 1 && cell.col === 3) ||
    (cell.row === 3 && cell.col === 1) ||
    (cell.row === 3 && cell.col === 3) ||

    // Blue
    (cell.row === 1 && cell.col === 9) ||
    (cell.row === 1 && cell.col === 11) ||
    (cell.row === 3 && cell.col === 9) ||
    (cell.row === 3 && cell.col === 11) ||

    // Green
    (cell.row === 9 && cell.col === 1) ||
    (cell.row === 9 && cell.col === 3) ||
    (cell.row === 11 && cell.col === 1) ||
    (cell.row === 11 && cell.col === 3) ||

    // Yellow
    (cell.row === 9 && cell.col === 9) ||
    (cell.row === 9 && cell.col === 11) ||
    (cell.row === 11 && cell.col === 9) ||
    (cell.row === 11 && cell.col === 11)

){
    element.classList.add("parking-circle");
}
           
            if (cell.type) {
                element.classList.add(cell.type);
            }

            if (cell.color) {
                element.classList.add(cell.color);
            }

            if (cell.safe) {
                element.classList.add("safe");
            }

            if (cell.start) {
                element.classList.add("start");
            }

            if (cell.homeEntrance) {
                element.classList.add("home-entrance");
            }

            if (cell.center) {
                element.classList.add("center");
            }

            board.appendChild(element);

            this.cellElements.set(
                `${cell.row},${cell.col}`,
                element
            );

        }


        board.appendChild(parkingLayer);

this.container.appendChild(board);
this.createParkingSlots();

    }

    /**
     * Returns a rendered cell.
     *
     * @param {number} row
     * @param {number} col
     * @returns {HTMLElement|null}
     */
    getCellElement(row, col) {

        return this.cellElements.get(
            `${row},${col}`
        ) ?? null;

    }



createParkingSlots() {

    const positions = {

        red: [
            [14,14],
            [26,14],
            [14,26],
            [26,26]
        ],

        blue: [
            [74,14],
            [86,14],
            [74,26],
            [86,26]
        ],

        green: [
            [14,74],
            [26,74],
            [14,86],
            [26,86]
        ],

        yellow: [
            [74,74],
            [86,74],
            [74,86],
            [86,86]
        ]

    };

    for (const color in positions){

        positions[color].forEach(([x,y],index)=>{

            const slot=document.createElement("div");

            slot.className=`parking-slot ${color}`;

            slot.dataset.color=color;

            slot.dataset.index=index;

            slot.style.left=x+"%";

            slot.style.top=y+"%";

            this.parkingLayer.appendChild(slot);

        });

    }

}
    /* ---------------------------------------------------------------------- */
    /* Token Creation                                                         */
    /* ---------------------------------------------------------------------- */

    /**
     * Creates token elements for every player.
     *
     * @param {Player[]} players
     */
    createTokens(players) {
       
        this.clearTokens();

        for (const player of players) {

            for (const token of player.tokens) {


                const element = document.createElement("div");

                element.className =
                    `token token-${player.color}`;

                element.dataset.player = player.color;
                element.dataset.token = token.id;
element.addEventListener("click", () => {

    this.onTokenClick?.(token);

});

                this.tokenElements.set(
    token.id,
    element
);

if (token.inBase) {

    const slot = this.parkingLayer.querySelector(
        `.parking-slot.${player.color}[data-index="${token.number}"]`
    );

    if (slot) {
slot.appendChild(element);
    

}

}
else{

    this.container.appendChild(element);

}

            }

        }

    }

    /**
     * Removes every token element.
     */
    clearTokens() {

        for (const element of this.tokenElements.values()) {
            element.remove();
        }

        this.tokenElements.clear();

    }

    /**
     * Returns a token element.
     *
     * @param {string} tokenId
     * @returns {HTMLElement|null}
     */
    getTokenElement(tokenId) {

        return this.tokenElements.get(tokenId) ?? null;

    }

    /**
     * Places a token on a board cell.
     *
     * @param {Token} token
     * @param {number} row
     * @param {number} col
     */
    placeToken(token, row, col) {

        const tokenElement =
            this.getTokenElement(token.id);

        const cellElement =
            this.getCellElement(row, col);

        if (!tokenElement || !cellElement) {
            return;
        }

        cellElement.appendChild(tokenElement);

    }

placeBaseToken(token) {

    const slot = this.parkingLayer.querySelector(
        `.parking-slot.${token.color}[data-index="${token.number}"]`
    );

    const tokenElement = this.getTokenElement(token.id);

    if (!slot || !tokenElement) {
        return;
    }

    slot.appendChild(tokenElement);

}
    /**
     * Removes all token highlights.
     */
    clearHighlights() {

        for (const element of this.tokenElements.values()) {
            element.classList.remove("movable");
            element.classList.remove("selected");
        }

    }

    /**
     * Highlights movable tokens.
     *
     * @param {Token[]} tokens
     */
    highlightMovableTokens(tokens) {

        this.clearHighlights();

        for (const token of tokens) {

            const element =
                this.getTokenElement(token.id);

            if (element) {
                element.classList.add("movable");
            }

        }

    }

    /* ---------------------------------------------------------------------- */
    /* Rendering                                                              */
    /* ---------------------------------------------------------------------- */

    /**
     * Updates every token position.
     *
     * @param {Player[]} players
     */
    updateTokenPositions(players) {

        for (const player of players) {

            for (const token of player.tokens) {

                if (token.inBase) {
                
                    continue;
                }

                let cell = null;

                if (typeof token.getCurrentCell === "function") {
                    cell = token.getCurrentCell();
                }

                if (!cell) {
                    continue;
                }

                this.placeToken(
                    token,
                    cell.row,
                    cell.col
                );

            }

        }

    }

    /**
     * Renders the complete board state.
     *
     * @param {Board} board
     */
    render(board) {

        this.updateTokenPositions(
            board.getPlayers()
        );

    }

    /**
     * Re-renders the game.
     *
     * @param {Board} board
     */
    refresh(board) {

        this.render(board);

    }

    /* ---------------------------------------------------------------------- */
    /* Interaction                                                            */
    /* ---------------------------------------------------------------------- */

    /**
     * Registers token click events.
     *
     * @param {(tokenId:string)=>void} callback
     */
    bindTokenClick(callback) {

        for (const [tokenId, element] of this.tokenElements) {

            element.onclick = () => callback(tokenId);

        }

    }

    /**
     * Removes all token click handlers.
     */
    unbindTokenClick() {

        for (const element of this.tokenElements.values()) {

            element.onclick = null;

        }

    }

    /* ---------------------------------------------------------------------- */
    /* Cleanup                                                                */
    /* ---------------------------------------------------------------------- */

    /**
     * Destroys the renderer.
     */
    destroy() {

        this.unbindTokenClick();

        this.clearTokens();

        this.cellElements.clear();

        this.tokenElements.clear();

        this.container.innerHTML = "";

    }

}
