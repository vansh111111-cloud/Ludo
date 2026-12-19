/**
 * -----------------------------------------------------------------------------
 * public/js/network/socket.js
 * -----------------------------------------------------------------------------
 * Shared Socket.IO connection.
 *
 * Every client-side module imports THIS file.
 *
 * Never create multiple socket connections.
 * -----------------------------------------------------------------------------
 */
/**
 * Shared Socket.IO connection.
 *
 * The connection is created in dashboard.ejs.
 * This file only exposes that connection.
 */

const socket = window.socket;

if (!socket) {

    console.error(
        "❌ window.socket does not exist"
    );

} else {

    console.log(
        "✅ Using existing Socket.IO connection:",
        socket.id
    );

}

export default socket;
