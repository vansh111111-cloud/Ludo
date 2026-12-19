/**
 * -----------------------------------------------------------------------------
 * server/game/board-data.js
 * -----------------------------------------------------------------------------
 *
 * Canonical Board Data Loader
 *
 * Loads the shared canonical-board-spec.json once.
 *
 * Every server module MUST use this file.
 *
 * Never access the JSON directly anywhere else.
 * -----------------------------------------------------------------------------
 */

const path = require("path");

const boardSpec = require(
    path.join(
        __dirname,
        "../../data/canonical-board-spec.json"
    )
);

class BoardData {

    constructor() {

        this.board = boardSpec;

        this.cells = boardSpec.cells || [];

    }

    /**
     * Entire board
     */

    getBoard() {

        return this.board;

    }

    /**
     * Every cell
     */

    getCells() {

        return this.cells;

    }

    /**
     * Find one cell
     */

    getCell(row, col) {

        return this.cells.find(

            cell =>

                cell.row === row &&

                cell.col === col

        );

    }

    /**
     * Find by path index
     */

    getPathCell(pathIndex) {

        return this.cells.find(

            cell =>

                cell.pathIndex === pathIndex

        );

    }

    /**
     * All path cells
     */

    getPath() {

        return this.cells

            .filter(

                cell =>

                    cell.pathIndex !== undefined &&

                    cell.pathIndex !== null

            )

            .sort(

                (a, b) =>

                    a.pathIndex - b.pathIndex

            );

    }

    /**
     * Safe cells
     */

    getSafeCells() {

        return this.cells.filter(

            cell => cell.safe === true

        );

    }

    /**
     * Start cell
     */

    getStartCell(color) {

        return this.cells.find(

            cell =>

                cell.start === true &&

                cell.color === color

        );

    }

    /**
     * Home entrance
     */

    getHomeEntrance(color) {

        return this.cells.find(

            cell =>

                cell.homeEntrance === true &&

                cell.color === color

        );

    }

/**
 * Home path for one color.
 */

getHomePath(color) {

    return this.cells

        .filter(cell =>

            cell.type === "home" &&

            cell.color === color

        )

        .sort(

            (a, b) =>

                a.homeIndex - b.homeIndex

        );

}

/**
 * One home cell.
 */

getHomeCell(color, index) {

    return this.cells.find(

        cell =>

            cell.type === "home" &&

            cell.color === color &&

            cell.homeIndex === index

    );

}

}

module.exports =

    new BoardData();
