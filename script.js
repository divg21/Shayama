// localStorage and JSON are approved exceptions to the syllabus
const body = document.querySelector("body");
const themeButton = document.getElementById("theme-button");
const menuButton = document.getElementById("menu-button");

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
});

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
        slideImage.setAttribute("src", slides[index].image);
        slideImage.setAttribute("alt", slides[index].name);
        document.getElementById("slide-name").textContent = slides[index].name;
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
        card.querySelector(".price").textContent = `₹${price}`;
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
            card.setAttribute("data-colour", button.getAttribute("data-colour"));
            card.querySelector(".product-image").setAttribute("src", button.getAttribute("data-image"));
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

    // Category filter
    document.getElementById("filters").addEventListener("click", function (e) {
        const filter = e.target.getAttribute("data-filter");
        if (!filter) {
            return;
        }
        selectButton(e.target);
        for (const card of document.querySelectorAll(".card")) {
            if (filter === "all" || card.getAttribute("data-category") === filter) {
                card.classList.remove("hide");
            } else {
                card.classList.add("hide");
            }
        }
    });

    showCart();
}

// Form message (the browser checks required and minlength first)
const contactForm = document.getElementById("contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", function () {
        document.getElementById("form-note").textContent = "Sending your request...";
    });
}
