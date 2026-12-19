/**
 * ---------------------------------------------------------
 * Multiplayer Popup Controller
 * ---------------------------------------------------------
 */


console.log("play-popup.js loaded");
(() => {

    const popup =
        document.getElementById("playPopup");
console.log(popup);

 if (!popup) {

    console.error("playPopup not found");

    return;

}
    const closeBtn =
        document.getElementById("closePopup");
  
if (!closeBtn) {

    console.error("closePopup button not found");

    return;

}
  
    const continueBtn =
        document.getElementById("continueBtn");

    const walletBalance =
        document.getElementById("walletBalance");

    const selectedBetText =
        document.getElementById("selectedBet");

    const prizePoolText =
        document.getElementById("prizePool");

    const betButtons =
        document.querySelectorAll(".bet-btn");

    let selectedBet = 0;
    let currentBalance = 0;
  const playNowBtn =
    document.getElementById("playNowBtn");
console.log(playNowBtn);
if (playNowBtn) {

    playNowBtn.addEventListener(

        "click",

        () => {

            window.openPlayPopup();

        }

    );

}

    /**
     * -----------------------------
     * Open Popup
     * -----------------------------
     */

    window.openPlayPopup = function () {

        popup.classList.add("active");

        loadWallet();

    };

    /**
     * -----------------------------
     * Close Popup
     * -----------------------------
     */

    function closePopup() {

        popup.classList.remove("active");

    }

    closeBtn.addEventListener(

        "click",

        closePopup

    );

    /**
     * -----------------------------
     * Wallet
     * -----------------------------
     */

    async function loadWallet() {

        try {

            const response =
                await fetch("/wallet/balance");

            const data =
                await response.json();
 

alert(JSON.stringify(data));

            currentBalance = Number(data.balance);

walletBalance.textContent =
    "₹" + currentBalance.toLocaleString("en-IN");

        }

        catch (err) {

       alert("Fetch Error: " + err.message);


         

            walletBalance.textContent =
                "₹0";

        }

    }

    /**
     * -----------------------------
     * Bet Selection
     * -----------------------------
     */

    betButtons.forEach(button => {

        button.addEventListener(

            "click",

            () => {

                betButtons.forEach(btn =>

                    btn.classList.remove("selected")

                );

                button.classList.add("selected");

                selectedBet = Number(

                    button.dataset.bet

                );

                selectedBetText.textContent =
                    "₹" +
                    selectedBet.toLocaleString("en-IN");

                prizePoolText.textContent =
                    "₹" +
                    (selectedBet * 2)
                        .toLocaleString("en-IN");

                continueBtn.disabled = false;

            }

        );

    });

    /**
     * -----------------------------
     * Continue
     * -----------------------------
     */

    continueBtn.addEventListener(

        "click",

        async () => {

  

            if (!selectedBet) {

                return;

            }

            try {

                const response =
                    await fetch("/wallet/balance");

                const data =
                    await response.json();

                if (data.balance < selectedBet) {

                    alert(

                        "Insufficient wallet balance."

                    );

                    return;

                }

                if (window.socket) {

                    alert(
    "Socket status: " +
    (window.socket ? "FOUND" : "NOT FOUND")
);

if (!window.socket) {

    alert("Socket.IO is not connected.");

    return;

}

alert(
    "Emitting findMatch\n" +
    "User: " +
    window.currentUser.id +
    "\nBet: ₹" +
    selectedBet
);

window.socket.emit(
    "findMatch",
    {
        userId:
            window.currentUser.id,

        betAmount:
            selectedBet
    }
);

alert("findMatch emitted");
}

                  

                        

                           
           
alert("PASSED WALLET CHECK");
                closePopup();

                if (



                    typeof window.showSearchingPopup ===
                    "function"

                ) {


                    window.showSearchingPopup(

                        selectedBet

                    );

                }

            }

            catch (err) {

                console.error(err);

            }

        }

    );

})();
