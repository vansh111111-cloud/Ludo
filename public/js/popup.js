function openPlayPopup(){

    document
        .getElementById("playPopup")
        .style.display = "flex";

}

function closePlayPopup(){

    document
        .getElementById("playPopup")
        .style.display = "none";

}

const colorButtons = document.querySelectorAll(".color-btn");

const startComputerGame =
document.getElementById("startComputerGame");

let selectedColor = null;

document.addEventListener("DOMContentLoaded",()=>{





    const playBtn = document.getElementById("playNowBtn");


const closeBtn = document.getElementById("closePopup");

closeBtn.addEventListener("click", closePlayPopup);


const closeComputerPopup = document.getElementById("closeComputerPopup");

closeComputerPopup.addEventListener("click", () => {

    document
        .getElementById("computerPopup")
        .style.display = "none";

});

colorButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        colorButtons.forEach(btn=>{

            btn.classList.remove("selected");

        });

        button.classList.add("selected");

        selectedColor = button.dataset.color;

        startComputerGame.disabled = false;

    });

});

const continueBtn = document.getElementById("continueBtn");

const modeInputs = document.querySelectorAll(
    'input[name="gameMode"]'
);

modeInputs.forEach(input => {

    input.addEventListener("change", () => {

        continueBtn.disabled = false;

    });

});

continueBtn.addEventListener("click", () => {

    const selectedMode = document.querySelector(
        'input[name="gameMode"]:checked'
    );

    if (!selectedMode) {

        return;

    }

    switch (selectedMode.value) {

        case "computer":

            closePlayPopup();

            document
                .getElementById("computerPopup")
                .style.display = "flex";

            break;

        case "friends":

            alert("Friends popup coming next.");

            break;

        case "multiplayer":

            alert("Multiplayer popup coming next.");

            break;

    }

});

    if(playBtn){

        playBtn.addEventListener("click", async()=>{


            try{

                const response = await fetch("/check-auth");


                const data = await response.json();



                if(!data.authenticated){

                    window.location.href="/login";

                    return;

                }


                // User logged in
                openPlayPopup();


            }catch(error){

                console.error(error);

                window.location.href="/login";

            }


        });

startComputerGame.addEventListener("click",()=>{

    if(!selectedColor){

        alert("Please choose your color.");

        return;

    }

    const oppositeColor={

        red:"yellow",

        blue:"green",

        green:"blue",

        yellow:"red"

    };

    sessionStorage.setItem(
        "gameMode",
        "computer"
    );

    sessionStorage.setItem(
        "playerColor",
        selectedColor
    );

    sessionStorage.setItem(
        "computerColor",
        oppositeColor[selectedColor]
    );

    closePlayPopup();

    document
        .getElementById("computerPopup")
        .style.display="none";

    window.location.href="/game";

});


    }


});

