// node list
const heroContent = document.querySelectorAll(".hero-content")
console.log(heroContent)

const prevBtn = document.querySelector(".prevbtn")
const nextBtn = document.querySelector(".nextbtn")

const singleDot = document.querySelectorAll(".single-dot")

const slidesWrapper = document.querySelector('.slides-wrapper');

// index of current slide
let imgIndex = 0

// set interval function to null for now so we can clear the timer if we click prevbtn
let intervalId = null

document.addEventListener("DOMContentLoaded", firstImg())

function firstImg(){
    // extra checks -> will run if we have more than 0 images 
    if(heroContent.length > 0){

        // we take our slides at index of slideIndex which is 0 and create a class 
        heroContent[imgIndex].classList.add("activeSlide")
        singleDot[imgIndex].classList.add("activeCircle")

        // this uses setInterval by going to the next image after 5s using the nextSlide function
        intervalId = setInterval(nextImg, 4000)
    }
}

function updateSlide(){
    
// move wrapper to show current slide by using transform 
    slidesWrapper.style.transform = `translateX(-${imgIndex * 100}%)`;

    // removing class of activeSlide - if it's time to move to the next slide we don't want to display the current slide anymore
    heroContent.forEach((index) => {
        index.classList.remove("activeSlide")
    });
    // Applying the class of activeSlide to the next slide
    heroContent[imgIndex].classList.add("activeSlide")

// update indicators
    singleDot.forEach(index => {
        index.classList.remove("activeCircle")});
    singleDot[imgIndex].classList.add("activeCircle");
}

nextBtn.addEventListener("click", function(){
    nextImg()
    intervalId = setInterval(nextImg, 4000)
})
function nextImg(){
    // incrementing slide index by 1 
    imgIndex++;

    // if the index is now 3 after incrementing it and it's equal to the slide length which is 3, we have no image to display so we need to bring it back to the beginning and the slide index will become 0, so show the first image
    if (imgIndex >= heroContent.length){
        imgIndex = 0;}
    updateSlide();
}


prevBtn.addEventListener("click", ()=> {
    prevImg()
})
function prevImg(){
    clearInterval(intervalId);
    imgIndex--

    // if you click prev you're decrementing the index and it could be -1 so we make the slide index 2 (3-1)
    if (imgIndex < 0) {
        imgIndex = heroContent.length - 1;}
    updateSlide();
}


// singleDot can't be used as an eventListener as it's a node list 
// So best to loop through it and get the index of singleDot 0, 1, 2
// Then add an event listener to the index of singleDot so singleDot[index] = singleDot[1] means the 2nd dot with the class singleDot:
// assign the imgIndex to the index of singleDot which is 1
// Display it using the function 

singleDot.forEach((btn, index) => {
    singleDot[index].addEventListener("click", () => {
        imgIndex = index;
        updateSlide();
    });
});