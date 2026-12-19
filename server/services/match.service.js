/**
 * ============================================================================
 * server/services/match.service.js
 * ============================================================================
 * Multiplayer Match Service
 *
 * Responsible for:
 *  • Matching two players
 *  • Atomic wallet transaction
 *  • Room creation
 *  • Game creation
 *
 * This service owns the MongoDB transaction.
 * ============================================================================
 */

const mongoose = require("mongoose");

const User = require("../../models/User");
const Room = require("../../models/Room");
const Game = require("../../models/Game");
const Transaction = require("../../models/Transaction");

const WalletService = require("./wallet.service");

class MatchService {

    /**
     * Create one multiplayer match.
     */

    async createMatch({

        player1Id,

        player2Id,

        betAmount

    }) {

        const session = await mongoose.startSession();

        try {

            session.startTransaction();

            /*
             * Load both players.
             */

            const player1 = await User.findById(player1Id)
                .session(session);

            const player2 = await User.findById(player2Id)
                .session(session);

            if (!player1 || !player2) {

                throw new Error("Player not found");

            }

            /*
             * Verify balances.
             */

            if (player1.walletBalance < betAmount) {

                throw new Error("Player 1 has insufficient balance");

            }

            if (player2.walletBalance < betAmount) {

                throw new Error("Player 2 has insufficient balance");

            }

            /*
             * Generate IDs.
             */

            const roomId =
                "ROOM-" +
                Date.now();

            const sessionId =
                WalletService.generateSessionId();

            /*
 * Deduct Player 1.
 */

await WalletService.deductWithSession({

    session,

    user: player1,

    amount: betAmount,

    type: "game_entry",

    roomId,

    sessionId,

    description: "Multiplayer Match Entry"

});

/*
 * Deduct Player 2.
 */

await WalletService.deductWithSession({

    session,

    user: player2,

    amount: betAmount,

    type: "game_entry",

    roomId,

    sessionId,

    description: "Multiplayer Match Entry"

});

            /*
 * Create room.
 */

const room = await Room.create([{

    roomId,

    roomCode: roomId,

    host: player1._id,

    opponent: player2._id,

    gameType: "classic",

    entryFee: betAmount,

    prizePool: betAmount * 2,

    status: "matched",

    maxPlayers: 2,

    isPrivate: false,

    startedAt: null,

    endedAt: null

}], {

    session

});

const roomDocument = room[0];

            /*
 * Create game.
 */

const game = await Game.create([{

    gameId: "GAME-" + Date.now(),

    room: roomDocument._id,

    playerOne: player1._id,

    playerTwo: player2._id,

    entryFee: betAmount,

    prizePool: betAmount * 2,

    status: "waiting",

    currentTurn: player1._id,

    diceValue: 0,

    totalMoves: 0,

    isRanked: true,

    disputeRaised: false,

    startedAt: null,

    finishedAt: null

}], {

    session

});

const gameDocument = game[0];

            await session.commitTransaction();

            return {

                success: true,

                roomId,

                sessionId,

              room: roomDocument,

    game: gameDocument

            };

        }

        catch (err) {

            await session.abortTransaction();

            throw err;

        }

        finally {

            session.endSession();

        }

    }

}

module.exports = new MatchService();
