/**
 * ---------------------------------------------------------
 * Searching Popup Controller
 * ---------------------------------------------------------
 */

(() => {

    const popup =
        document.getElementById("searchPopup");

    const betText =
        document.getElementById("searchBet");

    const cancelBtn =
        document.getElementById("cancelSearchBtn");

    /**
     * ---------------------------------------
     * Show Popup
     * ---------------------------------------
     */

    window.showSearchingPopup = function (betAmount) {

        betText.textContent =
            "₹" +
            betAmount.toLocaleString("en-IN");

        popup.classList.add("active");

    };

    /**
     * ---------------------------------------
     * Hide Popup
     * ---------------------------------------
     */

    window.hideSearchingPopup = function () {

        popup.classList.remove("active");

    };

    /**
     * ---------------------------------------
     * Cancel Search
     * ---------------------------------------
     */

    cancelBtn.addEventListener(

        "click",

        () => {

            window.hideSearchingPopup();

            if (window.socket) {

                window.socket.emit(

                    "cancelMatchmaking",

                    {

                        userId:

                            window.currentUser.id

                    }

                );

            }

        }

    );

    /**
     * ---------------------------------------
     * Match Found
     * ---------------------------------------
     */

    if (window.socket) {

    window.socket.on(

        "matchFound",

        (match) => {

            console.log(
                "🔥 SEARCH POPUP RECEIVED matchFound:",
                match
            );

            window.hideSearchingPopup();

            localStorage.setItem(
                "roomId",
                match.roomId
            );

            if (match.playerColor) {

                localStorage.setItem(
                    "playerColor",
                    match.playerColor
                );

            }

            console.log(
                "🚀 REDIRECTING TO:",
                `/game/${match.roomId}`
            );

            window.location.href =
                `/game/${match.roomId}`;

        }

    );

}
})();
