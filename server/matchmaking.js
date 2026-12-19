/**
 * -----------------------------------------------------------------------------
 * server/matchmaking.js
 * -----------------------------------------------------------------------------
 *
 * Production-ready Matchmaking Queue
 *
 * Responsibilities:
 *  • Store waiting players
 *  • Match players by bet amount
 *  • Remove cancelled players
 *  • Create rooms through GameManager
 * *
 * -----------------------------------------------------------------------------
 */

const MatchService =
    require("./services/match.service");

class Matchmaking {

    constructor() {

        /**
         * Queue structure
         *
         * Map<
         *     betAmount,
         *     Array<Player>
         * >
         */

        this.queues = new Map();

    }

    /**
     * Add player to queue.
     *
     * @param {Object} player
     * @returns {Object|null}
     */

    async  enqueue(player) {

        const {

            userId,

            betAmount

        } = player;

        if (!this.queues.has(betAmount)) {

            this.queues.set(

                betAmount,

                []

            );

        }

        const queue =

            this.queues.get(betAmount);

        /*
         * Prevent duplicates
         */

        const exists = queue.find(

            p => p.userId === userId

        );

        if (exists) {

            return null;

        }

        queue.push(player);

console.log(
    "QUEUE:",
    betAmount,
    queue.map(p => p.userId)
);

        /*
         * Need at least two players
         */

        if (queue.length < 2) {

            return null;

        }

        /*
         * Match first two
         */

        const player1 = queue.shift();

        const player2 = queue.shift();

       if (
    !player1 ||
    !player2 ||
    player1.userId === player2.userId
) {
    if (player1) {
        queue.unshift(player1);
    }

    if (player2) {
        queue.unshift(player2);
    }

    return null;
}

        try {

console.log(
        "TWO PLAYERS FOUND:",
        player1.userId,
        player2.userId,
        betAmount
    );

    const match = await MatchService.createMatch({

    
        player1Id: player1.userId,

        player2Id: player2.userId,

        betAmount

    });

    return {

        ...match,

        player1,

        player2,

        betAmount

    };

} catch (err) {

    /*
     * Match creation failed.
     * Put both players back into the queue.
     */

    queue.unshift(player2);

    queue.unshift(player1);

    throw err;

}

    }

    /**
     * Remove player from queue.
     *
     * @param {String} userId
     */

    remove(userId) {

        for (const [

            bet,

            queue

        ] of this.queues) {

            const index = queue.findIndex(

                player =>

                    player.userId === userId

            );

            if (index !== -1) {

                queue.splice(index, 1);

                return true;

            }

        }

        return false;

    }

    /**
     * Queue size
     */

    size(betAmount) {

        if (!this.queues.has(betAmount)) {

            return 0;

        }

        return this.queues
            .get(betAmount)
            .length;

    }

}

module.exports = new Matchmaking();
