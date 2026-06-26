// ===== 1. DATA MENU =====
let drinks = [
    {
        id: 1,
        name: "Cà phê sữa đá",
        price: 29000,
        category: "caPhe",
        details: "Cà phê rang đậm, sữa đặc béo nhẹ.",
        img: "./img/Ca-phe-sua-da.jpg"
    },
    {
        id: 2,
        name: "Americano",
        price: 29000,
        category: "caPhe",
        details: "Đậm vị, ít ngọt, phù hợp dân văn phòng.",
        img: "./img/Americano.jpg"
    },
    {
        id: 3,
        name: "Bạc xỉu",
        price: 35000,
        category: "caPhe",
        details: "Sữa nhiều hơn cà phê, ngọt dịu.",
        img: "./img/Ca-phe-bac-xiu.jpg"
    },
    {
        id: 4,
        name: "Trà đào cam sả",
        price: 42000,
        category: "Tra",
        details: "Thanh mát, thơm nhẹ vị cam.",
        img: "./img/Tra-dao-cam-sa.jpg"
    },
    {
        id: 5,
        name: "Cookies Cream",
        price: 55000,
        category: "daXay",
        details: "Béo ngậy, crunchy.",
        img: "./img/Cookies-cream.jpg"
    }
];


// ===== 2. CART (load từ localStorage) =====
let cart = JSON.parse(localStorage.getItem("cart")) || [];


// ===== 3. DOM =====
const container = document.querySelector(".listCardContainer");
const cartContainer = document.querySelector(".cartContainer");
const toastBox = document.getElementById("toastBox");


// ===== 4. SAVE LOCAL STORAGE =====
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}


// ===== 5. TOAST =====
function showToast(message, type) {
    let toast = document.createElement("div");

    toast.classList.add("toast", type);
    toast.textContent = message;

    toastBox.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 2000);
}


// ===== 6. RENDER MENU =====
function renderDrinks(list) {
    container.innerHTML = "";

    list.forEach(item => {
        container.innerHTML += `
        <div class="listCard">
            <img src="${item.img}" alt="${item.name}" />

            <b>${item.name}</b>
            <p>${item.price.toLocaleString()}đ</p>
            <p>${item.details}</p>

            <button class="addBtn" onclick="addToCart(${item.id})">
                Add to cart
            </button>
        </div>
        `;
    });
}


// ===== 7. FILTER =====
function filterDrinks(type, element) {
    let isActive = element.classList.contains("active");

    document.querySelectorAll(".filterBtn").forEach(btn => {
        btn.classList.remove("active");
    });

    if (isActive) {
        renderDrinks(drinks);
        return;
    }

    element.classList.add("active");

    let filtered = drinks;

    if (type !== "all") {
        filtered = drinks.filter(item => item.category === type);
    }

    renderDrinks(filtered);
}


// ===== 8. ADD TO CART =====
function addToCart(id) {
    let drink = drinks.find(item => item.id === id);

    let cartItem = cart.find(item => item.id === id);

    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({
            ...drink,
            quantity: 1
        });
    }

    saveCart();
    showToast("Đã thêm vào giỏ hàng", "success");
    renderCart();
}


// ===== 9. RENDER CART =====
function renderCart() {
    cartContainer.innerHTML = "";

    let totalQuantity = 0;
    let totalPrice = 0;

    cart.forEach(item => {
        totalQuantity += item.quantity;
        totalPrice += item.price * item.quantity;

        cartContainer.innerHTML += `
        <div class="cartItem">
            <img src="${item.img}" alt="${item.name}" width="60">

            <div>
                <b>${item.name}</b>
                <p>${item.price.toLocaleString()}đ</p>
            </div>

            <div class="cartControls">
                <button onclick="decreaseItem(${item.id})">-</button>
                <span>${item.quantity}</span>
                <button onclick="increaseItem(${item.id})">+</button>
            </div>

            <button onclick="removeItem(${item.id})" class="removeitemBtn">
                <i class="fa-solid fa-xmark"></i>
            </button>
        </div>
        `;
    });

    cartContainer.innerHTML += `
    <hr>

    <p>Tổng món: <b>${totalQuantity}</b></p>
    <p>Tổng tiền: <b>${totalPrice.toLocaleString()}đ</b></p>

    <button class="checkoutBtn" onclick="checkout()">
        Thanh toán
    </button>
    `;
}


// ===== 10. TĂNG =====
function increaseItem(id) {
    let item = cart.find(item => item.id === id);

    item.quantity++;

    saveCart();
    renderCart();
}


// ===== 11. GIẢM =====
function decreaseItem(id) {
    let item = cart.find(item => item.id === id);

    item.quantity--;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    saveCart();
    renderCart();
}


// ===== 12. XOÁ =====
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);

    saveCart();
    renderCart();
}


// ===== 13. CHECKOUT =====
function checkout() {
    if (cart.length === 0) {
        showToast("Giỏ hàng đang trống!", "error");
        return;
    }

    showToast("Thanh toán thành công 🎉", "success");

    cart = [];

    localStorage.removeItem("cart");

    renderCart();
}


// ===== 14. INIT =====
renderDrinks(drinks);
renderCart();