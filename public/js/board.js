const board = document.getElementById("ludoBoard");

for(let row=0;row<15;row++){

    for(let col=0;col<15;col++){

        const cell=document.createElement("div");

        cell.classList.add("cell");

        cell.dataset.row=row;

        cell.dataset.col=col;

        /* ---------- RED HOME ---------- */

        if(row<6 && col<6){

            cell.classList.add("home-red");

        }

        /* ---------- GREEN HOME ---------- */

        else if(row<6 && col>8){

            cell.classList.add("home-green");

        }

        /* ---------- YELLOW HOME ---------- */

        else if(row>8 && col<6){

            cell.classList.add("home-yellow");

        }

        /* ---------- BLUE HOME ---------- */

        else if(row>8 && col>8){

            cell.classList.add("home-blue");

        }

        /* ---------- CENTER ---------- */

        else if(row>=6 && row<=8 && col>=6 && col<=8){

            cell.classList.add("center");

        }

        /* ---------- PATH ---------- */

        else{

            cell.classList.add("path");

        }

        board.appendChild(cell);

    }

}
