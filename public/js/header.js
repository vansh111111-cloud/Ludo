/* =====================================================
   LUDO X
   HEADER JAVASCRIPT
===================================================== */


const menuToggle = document.querySelector(".menu-toggle");

const sideMenu = document.querySelector(".side-menu");

const closeMenu = document.querySelector(".close-menu");

const menuOverlay = document.querySelector(".menu-overlay");



function openMenu(){

    sideMenu.classList.add("active");

    menuOverlay.classList.add("active");

    document.body.classList.add("disable-scroll");

}



function closeSideMenu(){

    sideMenu.classList.remove("active");

    menuOverlay.classList.remove("active");

    document.body.classList.remove("disable-scroll");

}



if(menuToggle){

    menuToggle.addEventListener("click", openMenu);

}



if(closeMenu){

    closeMenu.addEventListener("click", closeSideMenu);

}



if(menuOverlay){

    menuOverlay.addEventListener("click", closeSideMenu);

}



// Close menu with ESC key

document.addEventListener("keydown", (event)=>{

    if(event.key === "Escape"){

        closeSideMenu();

    }

});
