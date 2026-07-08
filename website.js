const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.padding = "12px 8%";
        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.15)";

    } else {

        navbar.style.padding = "18px 8%";
        navbar.style.boxShadow = "0 5px 20px rgba(0,0,0,.08)";

    }

});


// =====================================
// SMOOTH SCROLLING
// =====================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


// =====================================
// GALLERY IMAGES
// =====================================

const projectImages = {

    residential:[
        "images/project1.jpg.jpeg",
        "images/project2.jpg.jpeg",
        "images/project3.jpg.jpeg",
        "images/project5.jpg.jpeg",
        "images/project6.jpg.jpeg",
        "images/project8.jpg.jpeg",
        "images/project9.jpg.jpeg"
    ],

    commercial:[
        "images/commercial.jpg.jpeg",
        "images/commercial2.jpg.jpeg",
        "images/commercial3.jpg.jpeg",
        "images/commercial4.jpg.jpeg",
        "images/commercial5.jpg.jpeg",
        "images/commercial6.jpg.jpeg"
    ],

    custom:[
        "images/project4.jpg.jpeg"
    ]

};


// =====================================
// OPEN GALLERY
// =====================================

function openGallery(type){

    const modal = document.getElementById("gallery-modal");

    const title = document.getElementById("modal-title");

    const grid = document.getElementById("modal-image-grid");

    grid.innerHTML="";

    title.textContent =
    type.charAt(0).toUpperCase() +
    type.slice(1) +
    " Projects";

    projectImages[type].forEach(image=>{

        const img=document.createElement("img");

        img.src=image;

        img.alt="Remedy Pavers Project";

        img.loading="lazy";

        grid.appendChild(img);

    });

    modal.style.display="flex";

    document.body.style.overflow="hidden";

}


// =====================================
// CLOSE GALLERY
// =====================================

function closeGallery(){

    document.getElementById("gallery-modal").style.display="none";

    document.body.style.overflow="auto";

}


// =====================================
// CLOSE WHEN CLICKING OUTSIDE
// =====================================

const modal=document.getElementById("gallery-modal");

modal.addEventListener("click",(e)=>{

    if(e.target===modal){

        closeGallery();

    }

});


// =====================================
// CLOSE WITH ESC KEY
// =====================================

document.addEventListener("keydown",(e)=>{

    if(e.key==="Escape"){

        closeGallery();

    }

});


// =====================================
// GALLERY FILTER
// =====================================

function filterGallery(category,button){

    document.querySelectorAll(".filter-btn")

    .forEach(btn=>btn.classList.remove("active"));

    button.classList.add("active");

    document.querySelectorAll(".gallery-item")

    .forEach(item=>{

        if(category==="all" ||

        item.dataset.category===category){

            item.style.display="block";

        }

        else{

            item.style.display="none";

        }

    });

}
const revealElements = document.querySelectorAll(
    "section, .service-card, .gallery-item, .testimonial-card"
);

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("fade-in");

        }

    });

}, {

    threshold:0.15

});

revealElements.forEach(element => {

    revealObserver.observe(element);

});

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop - 120;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#" + current){

            link.classList.add("active");

        }

    });

});

// =====================================
// MOBILE MENU
// =====================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});