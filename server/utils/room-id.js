/**
 * -----------------------------------------------------------------------------
 * server/utils/room-id.js
 * -----------------------------------------------------------------------------
 * Generates short unique room IDs.
 * -----------------------------------------------------------------------------
 */

const CHARS =
    "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function generateRoomId(length = 6) {

    let id = "";

    for (let i = 0; i < length; i++) {

        id += CHARS[
            Math.floor(Math.random() * CHARS.length)
        ];

    }

    return id;

}

module.exports = {

    generateRoomId

};
