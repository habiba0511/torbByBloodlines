const pageTurnBtn = document.querySelectorAll('.nextprev-btn');

pageTurnBtn.forEach((el, index) => {
    el.onclick = () => {

        const pageTurnId = el.getAttribute('data-page');
        const pageTurn = document.getElementById(pageTurnId);
console.log(pageTurnId);
console.log(pageTurn);
        if(pageTurn.classList.contains('turn')){
            pageTurn.classList.remove('turn');

            setTimeout(() => {
                pageTurn.style.zIndex = 2 - index;
            }, 500);

        }else{
            pageTurn.classList.add('turn');

            setTimeout(() => {
                pageTurn.style.zIndex = 2 + index;
            }, 500);
        }
    }
});

let johnson = document.querySelector(".johnson"),
    vladmir = document.querySelector(".vladmir"),
    maddox = document.querySelector(".maddox"),
    family = document.querySelector(".familyChoice"),
    paragraph = document.querySelector(".hidepara"),
    closeBtn = document.querySelector(".close"),
    buttons = document.querySelector(".buttons");

johnson.addEventListener("click", function(){
    family.classList.add("show","firstchoice");
    buttons.classList.add("hide");
    paragraph.classList.add("hide");
    closeBtn.classList.add("showbtn");
    const h2 = document.createElement("h2");
    h2.classList.add("textlight");
    h2.textContent = "Ravens od the Storm";
    family.appendChild(h2);
    const p = document.createElement("p");
    p.classList.add("textlight");
    p.textContent = "We never attack first... but we never show mercy.";
    family.appendChild(p);
});

vladmir.addEventListener("click", function(){
    family.classList.add("show","secondchoice");
    buttons.classList.add("hide");
    paragraph.classList.add("hide");
    closeBtn.classList.add("showbtn");
    const h2 = document.createElement("h2");
    h2.classList.add("textlight");
    h2.textContent = "Serpents of the Flame";
    family.appendChild(h2);
    const p = document.createElement("p");
    p.classList.add("textlight");
    p.textContent = "Born in fire , We rise stronger";
    family.appendChild(p);
});

maddox.addEventListener("click", function(){
    family.classList.add("show","thirdchoice");
    buttons.classList.add("hide");
    paragraph.classList.add("hide");
    closeBtn.classList.add("showbtn");
        const h2 = document.createElement("h2");
    h2.classList.add("textlight");
    h2.textContent = "Wolfes Of The Shadow";
    family.appendChild(h2);
    const p = document.createElement("p");
    p.classList.add("textlight");
    p.textContent = "A king without a throne... but our throne can never be overthrown.";
    family.appendChild(p);
});

closeBtn.addEventListener("click", function(){
    family.classList.remove("show","thirdchoice");
    buttons.classList.remove("hide");
    paragraph.classList.remove("hide");
    closeBtn.classList.remove("showbtn");
    if(p){
        p.remove();
    }
        if(h2){
        h2.remove();
    }
});
// // contact me button when click
// const pages = document.querySelectorAll('.book-page.page-right');
// const contactMeBtn = document.querySelector('.btn.contact-me');
// console.log(contactMeBtn);
// contactMeBtn.onclick = () => {
//     pages.forEach((page, index) => {
//         setTimeout(() => {

//             page.classList.add('turn');
//             setTimeout(() => {
//                 page.style.zIndex = 20 + index;
//             },500);
//         }, (index + 1) * 200 + 100)
//     });
// }


// // create reverse index function
// let totalPages = pages.length;
// let pageNumber = 0;

// function reverseIndex() {
//     pageNumber--;
//     if(pageNumber < 0){
//         pageNumber = totalPages - 1;
//     }
// }


// // back profile button when click
// const backProfileBtn = document.querySelector('.back-profile');

// backProfileBtn.onclick = () => {
//     pages.forEach((_, index) => {
//         setTimeout(() => {
//             reverseIndex();

//             pages[pageNumber].classList.remove('turn');

//             setTimeout(() => {
//                 reverseIndex();
//                 pages[pageNumber].style.zIndex = 10 + index;
//             }, 500)
//         }, (index + 1) * 200 + 100)

//     })
// }


// opening animation
const coverRight = document.querySelector('.cover.cover-right');
const pageLeft = document.querySelector('.book-page.page-left');


// open animation (cover right animation)
setTimeout(() => {
    coverRight.classList.add('turn');
}, 2100);

setTimeout(() => {
    coverRight.style.zIndex = -1;
}, 2800);


// pages.forEach((_, index) => {
//     setTimeout(() => {
//         reverseIndex();

//         pages[pageNumber].classList.remove('turn');

//         setTimeout(() => {
//             reverseIndex();
//             pages[pageNumber].style.zIndex = 10 + index;
//         }, 500)
//     }, (index + 1) * 200 + 2100)

// }) 

