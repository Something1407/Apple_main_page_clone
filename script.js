console.log("something");

// Declaring the elements
let hoverItems = [
    { selector: ".store", className: ".store-inside" },
    { selector: ".mac", className: ".mac-inside" },
    { selector: ".iPad", className: ".iPad-inside" },
    { selector: ".iPhone", className: ".iPhone-inside" },
    { selector: ".watch", className: ".watch-inside" },
    { selector: ".AirPodes", className: ".AirPodes-inside" },
    { selector: ".tvhome", className: ".tvhome-inside" },
    { selector: ".Entertainment", className: ".Entertainment-inside" },
    { selector: ".Accessories", className: ".Accessories-inside" },
    { selector: ".Support", className: ".Support-inside" }
];

let main = document.querySelector("main");

// Handle li animation
hoverItems.forEach(item => {
    let liElements = document.querySelectorAll(`${item.className} ul li`);
    liElements.forEach((li, index) => {
        li.style.setProperty('--animation-order', index);
    });
});

// Handle hover effects
hoverItems.forEach(item => {
    let hoverElement = document.querySelector(item.selector);
    let hoverClass = document.querySelector(item.className);

    hoverElement.addEventListener("mouseover", () => {
        hoverClass.classList.add(`show-inside`);
        hoverClass.style.zIndex = 1;
    });

    hoverClass.addEventListener("mouseover", () => {
        hoverClass.classList.add(`show-inside`);
        hoverClass.style.zIndex = 1;
    });

    hoverClass.addEventListener("mouseout", () => {
        hoverClass.classList.remove(`show-inside`);
        hoverClass.style.zIndex = -1;
    });

    hoverElement.addEventListener("mouseout", () => {
        hoverClass.classList.remove(`show-inside`);
        hoverClass.style.zIndex = -1;
    });
});



let searchhoverelement = document.querySelector(".Search");
let searchHoverClass = document.querySelector(".Search-inside");

searchhoverelement.addEventListener("click", () => {
    searchHoverClass.classList.add("show-inside");
    document.querySelector(".Search-inside div input").focus();
});
searchHoverClass.addEventListener("mouseover", () => {
    searchHoverClass.classList.add("show-inside");
});
searchHoverClass.addEventListener("mouseout", () => {
    searchHoverClass.classList.remove("show-inside");
    searchHoverClass.style.zIndex = 1;
});
searchhoverelement.addEventListener("mouseout", () => {
    searchHoverClass.classList.remove("show-inside");
    searchHoverClass.style.zIndex = 1;
});


let carthoverelement = document.querySelector(".cart");
let cartHoverClass = document.querySelector(".cart-inside");

carthoverelement.addEventListener("click", () => {
    cartHoverClass.classList.add("show-inside");
    cartHoverClass.style.zIndex = 1;
    document.querySelector(".Search-inside div input").focus();
});
cartHoverClass.addEventListener("mouseover", () => {
    cartHoverClass.classList.add("show-inside");
    cartHoverClass.style.zIndex = 1;
});
cartHoverClass.addEventListener("mouseout", () => {
    cartHoverClass.classList.remove("show-inside");
});
carthoverelement.addEventListener("mouseout", () => {
    cartHoverClass.classList.remove("show-inside");
});

let video = document.querySelector(".video video");
let pause_button = document.querySelector(".pause_button");

function play_pause_button() {
    if (video.paused) {
        pause_button.innerHTML = `<svg width="60px" height="50px" viewBox="0 0 24.00 24.00" fill="none"
        xmlns="http://www.w3.org/2000/svg">
        <g id="SVGRepo_bgCarrier" stroke-width="0" transform="translate(5.76,5.76), scale(0.52)">
        <rect x="0" y="0" width="24.00" height="24.00" rx="12" fill="#d7d7d7" strokewidth="0"></rect>
        </g>
        <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
        <g id="SVGRepo_iconCarrier">
        <path fill-rule="evenodd" clip-rule="evenodd"
        d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22ZM10.6935 15.8458L15.4137 13.059C16.1954 12.5974 16.1954 11.4026 15.4137 10.941L10.6935 8.15419C9.93371 7.70561 9 8.28947 9 9.21316V14.7868C9 15.7105 9.93371 16.2944 10.6935 15.8458Z"
        fill="#353537"></path>
        </g>
        </svg>`;
    }
    else {
        pause_button.innerHTML = `<svg fill="#353537" height="44px" width="55px" version="1.1" id="Capa_1"
    xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
    viewBox="0 0 512.00 512.00" xml:space="preserve" stroke="#353537" stroke-width="0.00512"
    transform="matrix(1, 0, 0, 1, 0, 0)rotate(0)">
    <g id="SVGRepo_bgCarrier" stroke-width="0" transform="translate(102.4,102.4), scale(0.6)">
        <rect x="0" y="0" width="512.00" height="512.00" rx="256" fill="#D7D7D7" strokewidth="0"></rect>
    </g>
    <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" stroke="#CCCCCC"
        stroke-width="1.024"></g>
    <g id="SVGRepo_iconCarrier">
        <path
            d="M256,0C114.617,0,0,114.615,0,256s114.617,256,256,256s256-114.615,256-256S397.383,0,256,0z M224,320 c0,8.836-7.164,16-16,16h-32c-8.836,0-16-7.164-16-16V192c0-8.836,7.164-16,16-16h32c8.836,0,16,7.164,16,16V320z M352,320 c0,8.836-7.164,16-16,16h-32c-8.836,0-16-7.164-16-16V192c0-8.836,7.164-16,16-16h32c8.836,0,16,7.164,16,16V320z">
        </path>
    </g>
    </svg>`;
    }
}

video.addEventListener("play", play_pause_button);
video.addEventListener("pause", play_pause_button);

pause_button.addEventListener("click", () => {
    if (video.paused) {
        video.play();
    }
    else {
        video.pause();
    }
})


