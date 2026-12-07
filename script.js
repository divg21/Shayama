// Approved exceptions: localStorage, JSON, Date and the animation helpers
const body = document.querySelector("body");
const themeButton = document.getElementById("theme-button");
const menuButton = document.getElementById("menu-button");
const navbar = document.querySelector(".navbar");

// Page fade-in
body.classList.add("fade");
setTimeout(function () {
    body.classList.remove("fade");
}, 50);

// Mobile menu
menuButton.addEventListener("click", function () {
    document.getElementById("menu").classList.toggle("open");
});

// Light and dark mode
function showThemeIcon() {
    if (body.classList.contains("dark")) {
        themeButton.textContent = "☀";
    } else {
        themeButton.textContent = "☾";
    }
}
if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark");
}
showThemeIcon();
themeButton.addEventListener("click", function () {
    body.classList.toggle("dark");
    if (body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
    showThemeIcon();
    // Spin the icon once
    themeButton.classList.add("spin");
    setTimeout(function () {
        themeButton.classList.remove("spin");
    }, 500);
});

// Scroll effects: shrink the navbar and reveal items as they come into view
const revealItems = document.querySelectorAll(".card, .section h1, .section h2, .split img, .banner p, .slider img, .contact-form");
for (const item of revealItems) {
    item.classList.add("reveal");
}
function checkScroll() {
    if (window.scrollY > 20) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
    for (const item of revealItems) {
        if (!item.classList.contains("visible") && item.getBoundingClientRect().top < window.innerHeight - 40) {
            item.classList.add("visible");
        }
    }
}
window.addEventListener("scroll", checkScroll);
checkScroll();

// Open or closed message (home and contact pages)
const openStatus = document.getElementById("open-status");
if (openStatus) {
    const now = new Date();
    const day = now.getDay(); // 0 is Sunday
    const hour = now.getHours();
    if (day === 0) {
        openStatus.textContent = "Closed today (Sunday). Opens Monday at 10 a.m.";
        openStatus.classList.add("closed");
    } else if (hour >= 10 && hour < 21) {
        openStatus.textContent = "Open now until 9 p.m.";
        openStatus.classList.add("open");
    } else if (hour < 10) {
        openStatus.textContent = "Closed now. Opens today at 10 a.m.";
        openStatus.classList.add("closed");
    } else {
        openStatus.textContent = "Closed now. Opens " + (day === 6 ? "Monday" : "tomorrow") + " at 10 a.m.";
        openStatus.classList.add("closed");
    }
}

// Image slider (home page only)
const slideImage = document.getElementById("slide-image");
if (slideImage) {
    const slides = [
        { name: "Cloud Chunk", image: "./images/sneaker-1.webp" },
        { name: "Pace Runner", image: "./images/sports-1.webp" },
        { name: "Luxe Chelsea", image: "./images/boot-1.webp" }
    ];
    let index = 0;
    function showSlide() {
        const slide = slides[index];
        slideImage.classList.add("swap"); // fade out
        setTimeout(function () {
            slideImage.setAttribute("src", slide.image);
            slideImage.setAttribute("alt", slide.name);
            document.getElementById("slide-name").textContent = slide.name;
            slideImage.classList.remove("swap"); // fade in
        }, 300);
    }
    function nextSlide() {
        index = (index + 1) % slides.length;
        showSlide();
    }
    document.getElementById("next-button").addEventListener("click", nextSlide);
    document.getElementById("previous-button").addEventListener("click", function () {
        index = (index - 1 + slides.length) % slides.length;
        showSlide();
    });
    setInterval(nextSlide, 4000);
}

// Products and cart (products page only)
const productGrid = document.getElementById("product-grid");
if (productGrid) {
    let cart = [];
    if (localStorage.getItem("cart")) {
        cart = JSON.parse(localStorage.getItem("cart")); // text back to array
    }

    // Draw the cart list, total and WhatsApp link
    function showCart() {
        const list = document.getElementById("cart-list");
        list.textContent = "";
        let total = 0;
        let message = "Hello SHAYAMA, I want to order: ";
        for (let i = 0; i < cart.length; i++) {
            const text = `${cart[i].name}, ${cart[i].colour}, UK ${cart[i].size}, Rs ${cart[i].price}`;
            const item = document.createElement("li");
            item.textContent = text;
            const removeButton = document.createElement("button");
            removeButton.textContent = "Remove";
            removeButton.setAttribute("type", "button");
            removeButton.setAttribute("class", "filter-button");
            removeButton.setAttribute("data-index", i);
            item.append(removeButton);
            list.append(item);
            total += cart[i].price;
            message += `${text}; `;
        }
        if (cart.length === 0) {
            list.textContent = "Your cart is empty.";
        }
        document.getElementById("cart-total").textContent = total;
        document.getElementById("cart-count").textContent = cart.length;
        document.getElementById("cart-order").setAttribute("href", `https://wa.me/919425305353?text=${message} Total Rs ${total}`);
        localStorage.setItem("cart", JSON.stringify(cart)); // array to text
    }

    // Remove the highlight from a group of buttons, then highlight one
    function selectButton(button) {
        for (const other of button.parentElement.children) {
            other.classList.remove("selected");
        }
        button.classList.add("selected");
    }

    // Bigger sizes cost more
    function updateCard(card) {
        const size = parseInt(card.getAttribute("data-size"));
        let price = parseInt(card.getAttribute("data-base"));
        if (size >= 10) {
            price += 600;
        } else if (size >= 7) {
            price += 300;
        }
        card.setAttribute("data-price", price);
        const priceText = card.querySelector(".price");
        priceText.textContent = `₹${price}`;
        priceText.classList.add("flash"); // small pop when the price changes
        setTimeout(function () {
            priceText.classList.remove("flash");
        }, 400);
        const message = `Hello SHAYAMA, I want to buy ${card.getAttribute("data-name")}, colour ${card.getAttribute("data-colour")}, size UK ${size}, price Rs ${price}`;
        card.querySelector(".buy-link").setAttribute("href", `https://wa.me/919425305353?text=${message}`);
    }

    // One listener for all cards (event delegation)
    productGrid.addEventListener("click", function (e) {
        const button = e.target;
        let card = button.parentElement;
        if (!button.getAttribute("class")) {
            return;
        }
        if (button.classList.contains("size-button")) {
            card = card.parentElement;
            card.setAttribute("data-size", button.getAttribute("data-size"));
            selectButton(button);
            updateCard(card);
        } else if (button.classList.contains("colour-button")) {
            card = card.parentElement;
            const productImage = card.querySelector(".product-image");
            const newImage = button.getAttribute("data-image");
            card.setAttribute("data-colour", button.getAttribute("data-colour"));
            productImage.classList.add("swap"); // fade out, change picture, fade in
            setTimeout(function () {
                productImage.setAttribute("src", newImage);
                productImage.classList.remove("swap");
            }, 200);
            selectButton(button);
            updateCard(card);
        } else if (button.classList.contains("add-button")) {
            card = card.parentElement;
            cart.push({
                name: card.getAttribute("data-name"),
                colour: card.getAttribute("data-colour"),
                size: card.getAttribute("data-size"),
                price: parseInt(card.getAttribute("data-price"))
            });
            showCart();
            const cartCount = document.getElementById("cart-count");
            cartCount.classList.add("bump"); // number pops
            setTimeout(function () {
                cartCount.classList.remove("bump");
            }, 400);
            button.textContent = "Added ✓";
            setTimeout(function () {
                button.textContent = "Add to Cart";
            }, 1200);
        }
    });

    document.getElementById("cart-list").addEventListener("click", function (e) {
        if (e.target.getAttribute("data-index")) {
            cart.splice(parseInt(e.target.getAttribute("data-index")), 1);
            showCart();
        }
    });

    // Category filter: shown cards fade up again
    document.getElementById("filters").addEventListener("click", function (e) {
        const filter = e.target.getAttribute("data-filter");
        if (!filter) {
            return;
        }
        selectButton(e.target);
        for (const card of document.querySelectorAll(".card")) {
            if (filter === "all" || card.getAttribute("data-category") === filter) {
                card.classList.remove("hide");
                card.classList.remove("visible");
                setTimeout(function () {
                    card.classList.add("visible");
                }, 30);
            } else {
                card.classList.add("hide");
            }
        }
    });

    showCart();
}

// Contact form: check the boxes, then open WhatsApp with the message ready
const sendButton = document.getElementById("send-button");
if (sendButton) {
    // true when the text has only the digits 0 to 9
    function onlyDigits(text) {
        for (const letter of text) {
            if ("0123456789".indexOf(letter) === -1) {
                return false;
            }
        }
        return true;
    }

    sendButton.addEventListener("click", function () {
        const note = document.getElementById("form-note");
        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const request = document.querySelector('input[name="request"]:checked').value;
        const date = document.getElementById("date").value.trim();
        const size = document.getElementById("size").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name.length < 2) {
            note.textContent = "Please enter your name.";
        } else if (phone.length !== 10 || !onlyDigits(phone)) {
            note.textContent = "Please enter a 10 digit phone number.";
        } else if (request === "Store visit" && date === "") {
            note.textContent = "Please enter the day and time you want to visit.";
        } else if (size !== "" && (parseInt(size) < 3 || parseInt(size) > 11)) {
            note.textContent = "Shoe size must be between UK 3 and 11.";
        } else if (message === "") {
            note.textContent = "Please type a short message.";
        } else {
            let text = `Hello SHAYAMA, my name is ${name}. Phone: ${phone}. Request: ${request}.`;
            if (date !== "") {
                text += ` Visit: ${date}.`;
            }
            if (size !== "") {
                text += ` Shoe size: UK ${size}.`;
            }
            text += ` Message: ${message}`;
            note.textContent = "Opening WhatsApp...";
            // encodeURIComponent keeps spaces and symbols safe inside the link
            window.location.href = "https://wa.me/919425305353?text=" + encodeURIComponent(text);
        }
    });
}
