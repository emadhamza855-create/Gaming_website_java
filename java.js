var menuicon = document.getElementById("menu-icon");
var list = document.getElementById("list");
var menustatus;
menustatus = "closed";

menuicon.onclick = function() {
    if (menustatus == "closed") {
        menuicon.src = "close.png";
        list.style.display = "block";
        menustatus = "open";
    } else {
        menuicon.src = "menu.png";
        list.style.display = "none";
        menustatus = "closed"; 
  
    }
    
    window.onscroll = function() {
        menuicon.src = "menu.png";
        list.style.display = "none";
        menustatus = "closed"; 
    };
};


var leftArrow = document.getElementById("left");
var rightArrow = document.getElementById("right");
var slider = document.getElementById("maincontent");
var images = ["background.jpg", "post2.jpg", "post3.jpg"];
var i = 0;


slider.style.backgroundImage = "url("+images[i]+")";

    window.onscroll = function() {
 if (window.pageYOffset >0) {
    leftArrow.style.display = "none";
    rightArrow.style.display = "none";
 }
 else {
     leftArrow.style.display = "bloc";
    rightArrow.style.display = "block";
 }
};

leftArrow.onclick = function() {
    if (i > 0) {
        i = i - 1; 
    } else {
        i = images.length - 1; 
    }
    slider.style.backgroundImage = "url("+images[i]+")";

};


rightArrow.onclick = function() {
    if (i < images.length - 1) {
        i = i + 1; 
    } else {
        i = 0; 
    }
    slider.style.backgroundImage = "url("+images[i]+")";
};