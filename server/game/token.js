/**
 * ============================================================================
 * server/game/token.js
 * ============================================================================
 * Represents ONE Ludo token.
 * The server owns the truth about every token.
 * ============================================================================
 */

class Token {

    constructor(playerColor, index) {

        this.id = `${playerColor}-${index}`;

        this.color = playerColor;

        this.index = index;

        /*
         * -1 = still inside base
         * 0-51 = main path
         * 52-57 = home lane
         * 58 = finished
         */
        /*
 * Token state
 */

this.state = TOKEN_STATE.BASE;

/*
 * Position on main path
 */

this.pathIndex = null;

/*
 * Position inside home lane
 * 0..5
 */

this.homeIndex = null;

/*
 * Journey progress
 */

this.stepsMoved = -1;
      /*
 * Current path index.
 *
 * null while inside base.
 */

this.pathIndex = null;

       

    }

    reset() {

       this.state = TOKEN_STATE.BASE;

this.pathIndex = null;

this.homeIndex = null;

this.stepsMoved = -1;

    }

    serialize() {

        return {

            id: this.id,

            color: this.color,

            index: this.index,
          
            state: this.state,

pathIndex: this.pathIndex,

homeIndex: this.homeIndex,

stepsMoved: this.stepsMoved
        

          

            

        };

    }

}

module.exports = Token;
