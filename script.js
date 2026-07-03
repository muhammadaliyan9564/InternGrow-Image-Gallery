const images = document.querySelectorAll(".image");
const search = document.getElementById("search");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.getElementById("close");

// Open Lightbox
images.forEach(image => {

    image.addEventListener("click", () => {

        lightbox.style.display = "flex";

        lightboxImg.src = image.querySelector("img").src;

    });

});

// Close Lightbox
closeBtn.addEventListener("click", () => {

    lightbox.style.display = "none";

});

// Close when clicking outside image
lightbox.addEventListener("click", (e)=>{

    if(e.target===lightbox){

        lightbox.style.display="none";

    }

});

// Category Filter
function filterImages(category){

    images.forEach(image=>{

        if(category==="all"){

            image.style.display="block";

        }

        else if(image.classList.contains(category)){

            image.style.display="block";

        }

        else{

            image.style.display="none";

        }

    });

}

// Live Search
search.addEventListener("keyup", ()=>{

    let value = search.value.toLowerCase();

    images.forEach(image=>{

        let alt = image.querySelector("img").alt.toLowerCase();

        if(alt.includes(value)){

            image.style.display="block";

        }

        else{

            image.style.display="none";

        }

    });

});