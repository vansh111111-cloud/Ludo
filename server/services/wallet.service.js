/**
 * ============================================================================
 * server/services/wallet.service.js
 * ============================================================================
 * Central Wallet Service
 *
 * ALL wallet updates MUST go through this service.
 * Never modify walletBalance directly anywhere else.
 * ============================================================================
 */

const mongoose = require("mongoose");

const User = require("../../models/User");
const Transaction = require("../../models/Transaction");

class WalletService {

    /**
     * Generate unique transaction ID.
     */

    generateTransactionId() {

        return (
            "TXN-" +
            Date.now() +
            "-" +
            Math.floor(Math.random() * 1000000)
        );

    }

    /**
     * Generate session ID.
     */

    generateSessionId() {

        return (
            "SESSION-" +
            Date.now() +
            "-" +
            Math.floor(Math.random() * 1000000)
        );

    }

    /**
     * Get current wallet balance.
     */

    async getBalance(userId) {

        const user = await User.findById(userId);

        if (!user) {

            throw new Error("User not found");

        }

        return user.walletBalance;

    }

      /**
 * Internal helper.
 *
 * Uses an existing MongoDB session.
 *
 * DO NOT call this from routes or sockets.
 */

async deductWithSession({

    session,

    user,

    amount,

    type,

    roomId,

    sessionId,

    description

}) {

    if (user.walletBalance < amount) {

        throw new Error("Insufficient balance");

    }

    const openingBalance = user.walletBalance;

    user.walletBalance -= amount;

    user.totalWithdrawn += amount;

    await user.save({ session });

    await Transaction.create([{

        user: user._id,

        transactionId: this.generateTransactionId(),

        type,

        amount,

        openingBalance,

        closingBalance: user.walletBalance,

        roomId,

        sessionId,

        status: "success",

        description

    }], { session });

}

     /**
 * Deposit money into wallet.
 */

async deposit({

    userId,

    amount,

    gateway = null,

    gatewayTransactionId = null,

    description = "Wallet Deposit"

}) {

    if (amount <= 0) {

        throw new Error("Invalid amount");

    }

    const session = await mongoose.startSession();

    try {

        session.startTransaction();

        const user = await User.findById(userId).session(session);

        if (!user) {

            throw new Error("User not found");

        }

        const openingBalance = user.walletBalance;

        user.walletBalance += amount;

        user.totalDeposited += amount;

        await user.save({ session });

        await Transaction.create([{

            user: user._id,

            transactionId: this.generateTransactionId(),

            type: "deposit",

            amount,

            openingBalance,

            closingBalance: user.walletBalance,

            paymentGateway: gateway,

            gatewayTransactionId,

            status: "success",

            description

        }], { session });

        await session.commitTransaction();

        return {

            success: true,

            balance: user.walletBalance

        };

    } catch (err) {

        await session.abortTransaction();

        throw err;

    } finally {

        session.endSession();

    }

}

 /**
 * Withdraw money from wallet.
 */

async withdraw({

    userId,

    amount,

    type = "withdraw",

    roomId = null,

    sessionId = null,

    game = null,

    description = "Wallet Withdrawal"

}) {

    if (amount <= 0) {

        throw new Error("Invalid amount");

    }

    const dbSession = await mongoose.startSession();

    try {

        dbSession.startTransaction();

        const user = await User.findById(userId).session(dbSession);

        if (!user) {

            throw new Error("User not found");

        }

        if (user.walletLocked) {

            throw new Error("Wallet is locked");

        }

        if (user.walletBalance < amount) {

            throw new Error("Insufficient balance");

        }

        const openingBalance = user.walletBalance;

        user.walletBalance -= amount;

        user.totalWithdrawn += amount;

        await user.save({ session: dbSession });

        await Transaction.create([{

            user: user._id,

            transactionId: this.generateTransactionId(),

            type,

            amount,

            openingBalance,

            closingBalance: user.walletBalance,

            roomId,

            sessionId,

            game,

            status: "success",

            description

        }], { session: dbSession });

        await dbSession.commitTransaction();

        return {

            success: true,

            balance: user.walletBalance

        };

    } catch (err) {

        await dbSession.abortTransaction();

        throw err;

    } finally {

        dbSession.endSession();

    }

}

}

module.exports = new WalletService();
