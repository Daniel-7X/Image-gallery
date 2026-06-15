var fullImgBox = document.getElementById("fullImgBox");
var fullImg = document.getElementById("fullImg");

var images = document.querySelectorAll(".img-gallery img");
var currentIndex = 0;

function openFullImg(pic) {
    fullImgBox.style.display = "flex";
    
    // find clicked image index
    images.forEach((img, index) => {
        if (img.src === pic) {
            currentIndex = index;
        }
    });

    fullImg.src = pic;
}

function closeFullImg() {
    fullImgBox.style.display = "none";
}

function changeImage(direction) {
    currentIndex += direction;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }
    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    fullImg.src = images[currentIndex].src;
}

/* Keyboard Support */
document.addEventListener("keydown", function(e) {
    if (fullImgBox.style.display === "flex") {
        if (e.key === "ArrowRight") {
            changeImage(1);
        }
        if (e.key === "ArrowLeft") {
            changeImage(-1);
        }
        if (e.key === "Escape") {
            closeFullImg();
        }
    }
});