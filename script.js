/* =====================================================
   CAMPUSBITE SCHOOL CANTEEN
===================================================== */


/* =====================================================
   FOOD DATABASE
===================================================== */

const foods = [

    {
        id: 1,
        name: "Chicken Rice Bowl",
        category: "Meals",
        price: 350,
        emoji: "🍗",
        color: "food-orange",
        description: "Grilled chicken, rice and fresh vegetables."
    },

    {
        id: 2,
        name: "Cheese Burger",
        category: "Meals",
        price: 280,
        emoji: "🍔",
        color: "food-yellow",
        description: "Juicy burger with cheese and fresh salad."
    },

    {
        id: 3,
        name: "Chicken Pizza",
        category: "Meals",
        price: 300,
        emoji: "🍕",
        color: "food-orange",
        description: "Cheesy pizza topped with chicken."
    },

    {
        id: 4,
        name: "Chicken Sandwich",
        category: "Snacks",
        price: 220,
        emoji: "🥪",
        color: "food-green",
        description: "Fresh sandwich with chicken and vegetables."
    },

    {
        id: 5,
        name: "French Fries",
        category: "Snacks",
        price: 150,
        emoji: "🍟",
        color: "food-yellow",
        description: "Crispy golden fries with a light seasoning."
    },

    {
        id: 6,
        name: "Chocolate Muffin",
        category: "Snacks",
        price: 120,
        emoji: "🧁",
        color: "food-pink",
        description: "Soft chocolate muffin baked fresh."
    },

    {
        id: 7,
        name: "Fresh Juice",
        category: "Drinks",
        price: 100,
        emoji: "🧃",
        color: "food-orange",
        description: "Refreshing fruit juice with no added soda."
    },

    {
        id: 8,
        name: "Cold Milk",
        category: "Drinks",
        price: 90,
        emoji: "🥛",
        color: "food-blue",
        description: "Cold and refreshing school milk."
    },

    {
        id: 9,
        name: "Fruit Cup",
        category: "Healthy",
        price: 130,
        emoji: "🍎",
        color: "food-green",
        description: "Fresh seasonal fruits in a convenient cup."
    },

    {
        id: 10,
        name: "Yogurt Bowl",
        category: "Healthy",
        price: 160,
        emoji: "🥣",
        color: "food-purple",
        description: "Creamy yogurt with fresh fruit."
    },

    {
        id: 11,
        name: "Veggie Wrap",
        category: "Healthy",
        price: 190,
        emoji: "🌯",
        color: "food-green",
        description: "Fresh vegetables wrapped in a soft tortilla."
    },

    {
        id: 12,
        name: "Chicken Nuggets",
        category: "Snacks",
        price: 200,
        emoji: "🍗",
        color: "food-yellow",
        description: "Crispy chicken nuggets with a mild seasoning."
    }

];


/* =====================================================
   CART
===================================================== */

function getCart() {

    const cart =
        localStorage.getItem(
            "campusBiteCart"
        );


    if (!cart) {

        return [];

    }


    return JSON.parse(cart);

}


function saveCart(cart) {

    localStorage.setItem(
        "campusBiteCart",
        JSON.stringify(cart)
    );


    updateCartCount();

}


/* =====================================================
   CART COUNT
===================================================== */

function updateCartCount() {

    const cart =
        getCart();


    const count =
        cart.reduce(
            (total, item) =>
                total + item.quantity,
            0
        );


    document
        .querySelectorAll(
            ".cart-count"
        )
        .forEach(element => {

            element.textContent =
                count;

        });

}


/* =====================================================
   FOOD CARD
===================================================== */

function createFoodCard(food) {

    return `

        <div class="food-card">

            <a href="item.html?id=${food.id}">

                <div class="food-image ${food.color}">

                    ${food.emoji}

                </div>

            </a>


            <div class="food-card-content">

                <h3>
                    ${food.name}
                </h3>


                <p class="food-description">

                    ${food.description}

                </p>


                <div class="food-bottom">

                    <span class="food-price">

                        Rs. ${food.price}

                    </span>


                    <span class="food-category">

                        ${food.category}

                    </span>

                </div>


                <button
                    class="add-food-btn"
                    onclick="addToCart(${food.id})"
                >

                    <i class="fa-solid fa-cart-plus"></i>

                    Add to Cart

                </button>

            </div>

        </div>

    `;

}


/* =====================================================
   DISPLAY POPULAR
===================================================== */

function displayPopularFoods() {

    const container =
        document.getElementById(
            "popular-foods"
        );


    if (!container) return;


    container.innerHTML =
        foods
            .slice(0, 4)
            .map(createFoodCard)
            .join("");

}


/* =====================================================
   DISPLAY MENU
===================================================== */

let currentCategory =
    "All";


function displayMenuFoods(
    list = foods
) {

    const container =
        document.getElementById(
            "menu-foods"
        );


    if (!container) return;


    container.innerHTML =
        list
            .map(createFoodCard)
            .join("");


    const noResults =
        document.getElementById(
            "no-food-results"
        );


    if (noResults) {

        noResults.style.display =
            list.length === 0
                ? "block"
                : "none";

    }

}


/* =====================================================
   FILTER FOOD
===================================================== */

function filterFoods() {

    const input =
        document.getElementById(
            "food-search"
        );


    if (!input) return;


    const search =
        input.value
            .toLowerCase()
            .trim();


    const filtered =
        foods.filter(food => {


            const matchesSearch =

                food.name
                    .toLowerCase()
                    .includes(search)

                ||

                food.category
                    .toLowerCase()
                    .includes(search);


            const matchesCategory =

                currentCategory === "All"

                ||

                food.category ===
                    currentCategory;


            return (
                matchesSearch &&
                matchesCategory
            );

        });


    displayMenuFoods(
        filtered
    );

}


/* =====================================================
   CATEGORY
===================================================== */

function filterCategory(
    category,
    button
) {

    currentCategory =
        category;


    document
        .querySelectorAll(
            ".food-filter"
        )
        .forEach(btn => {

            btn.classList.remove(
                "active"
            );

        });


    if (button) {

        button.classList.add(
            "active"
        );

    }


    filterFoods();

}


/* =====================================================
   ADD TO CART
===================================================== */

function addToCart(
    id,
    quantity = 1
) {

    const food =
        foods.find(
            item =>
                item.id === id
        );


    if (!food) return;


    const cart =
        getCart();


    const existing =
        cart.find(
            item =>
                item.id === id
        );


    if (existing) {

        existing.quantity +=
            quantity;

    }
    else {

        cart.push({

            id: food.id,

            quantity: quantity

        });

    }


    saveCart(cart);


    showToast(
        `${food.name} added to cart!`
    );

}


/* =====================================================
   CHANGE CART QUANTITY
===================================================== */

function changeQuantity(
    id,
    change
) {

    const cart =
        getCart();


    const item =
        cart.find(
            item =>
                item.id === id
        );


    if (!item) return;


    item.quantity +=
        change;


    if (
        item.quantity <= 0
    ) {

        const index =
            cart.findIndex(
                item =>
                    item.id === id
            );


        cart.splice(
            index,
            1
        );

    }


    saveCart(cart);


    displayCart();


    displayCheckout();

}


/* =====================================================
   REMOVE FROM CART
===================================================== */

function removeFromCart(id) {

    let cart =
        getCart();


    cart =
        cart.filter(
            item =>
                item.id !== id
        );


    saveCart(cart);


    displayCart();


    displayCheckout();

}


/* =====================================================
   DISPLAY CART
===================================================== */

function displayCart() {

    const container =
        document.getElementById(
            "cart-items"
        );


    if (!container) return;


    const cart =
        getCart();


    const empty =
        document.getElementById(
            "empty-cart"
        );


    if (cart.length === 0) {

        container.innerHTML =
            "";


        if (empty) {

            empty.style.display =
                "block";

        }

        updateSummary();

        return;

    }


    if (empty) {

        empty.style.display =
            "none";

    }


    container.innerHTML =
        cart
            .map(item => {


                const food =
                    foods.find(
                        food =>
                            food.id === item.id
                    );


                if (!food) return "";


                const total =
                    food.price *
                    item.quantity;


                return `

                    <div class="cart-item">

                        <div
                            class="cart-item-image ${food.color}"
                        >

                            ${food.emoji}

                        </div>


                        <div class="cart-item-info">

                            <h3>
                                ${food.name}
                            </h3>

                            <p>
                                ${food.category}
                            </p>

                        </div>


                        <div class="cart-quantity">

                            <button
                                onclick="changeQuantity(${food.id}, -1)"
                            >
                                −
                            </button>

                            <span>
                                ${item.quantity}
                            </span>

                            <button
                                onclick="changeQuantity(${food.id}, 1)"
                            >
                                +
                            </button>

                        </div>


                        <strong class="cart-item-price">

                            Rs. ${total}

                        </strong>


                        <button
                            class="remove-btn"
                            onclick="removeFromCart(${food.id})"
                        >

                            <i class="fa-solid fa-trash"></i>

                        </button>

                    </div>

                `;

            })
            .join("");


    updateSummary();

}


/* =====================================================
   SUMMARY
===================================================== */

function updateSummary() {

    const cart =
        getCart();


    let items = 0;

    let total = 0;


    cart.forEach(item => {

        const food =
            foods.find(
                food =>
                    food.id === item.id
            );


        if (food) {

            items +=
                item.quantity;

            total +=
                food.price *
                item.quantity;

        }

    });


    const itemElement =
        document.getElementById(
            "summary-items"
        );


    const subtotalElement =
        document.getElementById(
            "summary-subtotal"
        );


    const totalElement =
        document.getElementById(
            "summary-total"
        );


    if (itemElement) {

        itemElement.textContent =
            items;

    }


    if (subtotalElement) {

        subtotalElement.textContent =
            `Rs. ${total}`;

    }


    if (totalElement) {

        totalElement.textContent =
            `Rs. ${total}`;

    }


    const checkout =
        document.getElementById(
            "checkout-button"
        );


    if (checkout) {

        checkout.style.pointerEvents =
            cart.length === 0
                ? "none"
                : "auto";

        checkout.style.opacity =
            cart.length === 0
                ? ".5"
                : "1";

    }

}


/* =====================================================
   ITEM DETAILS
===================================================== */

let selectedQuantity =
    1;


function displayItemDetails() {

    const container =
        document.getElementById(
            "item-details"
        );


    if (!container) return;


    const params =
        new URLSearchParams(
            window.location.search
        );


    const id =
        Number(
            params.get("id")
        );


    const food =
        foods.find(
            food =>
                food.id === id
        );


    if (!food) {

        container.innerHTML = `

            <div>

                <h2>
                    Food item not found.
                </h2>

                <a
                    href="menu.html"
                    class="primary-btn"
                >
                    Back to Menu
                </a>

            </div>

        `;

        return;

    }


    selectedQuantity = 1;


    container.innerHTML = `

        <div class="item-image-large ${food.color}">

            ${food.emoji}

        </div>


        <div class="item-content">

            <span class="item-category">

                ${food.category}

            </span>


            <h1>
                ${food.name}
            </h1>


            <p class="item-description">

                ${food.description}

                This item is prepared fresh by
                the school canteen and is suitable
                for a quick school break.

            </p>


            <div class="item-price">

                Rs. ${food.price}

            </div>


            <div class="quantity-row">

                <strong>
                    Quantity
                </strong>


                <div class="quantity-control">

                    <button
                        onclick="changeItemQuantity(-1)"
                    >
                        −
                    </button>


                    <span id="item-quantity">
                        1
                    </span>


                    <button
                        onclick="changeItemQuantity(1)"
                    >
                        +
                    </button>

                </div>

            </div>


            <button
                class="item-add-btn"
                onclick="addItemToCart(${food.id})"
            >

                <i class="fa-solid fa-cart-plus"></i>

                Add to Cart

            </button>

        </div>

    `;

}


/* =====================================================
   ITEM QUANTITY
===================================================== */

function changeItemQuantity(
    change
) {

    selectedQuantity +=
        change;


    if (
        selectedQuantity < 1
    ) {

        selectedQuantity = 1;

    }


    const element =
        document.getElementById(
            "item-quantity"
        );


    if (element) {

        element.textContent =
            selectedQuantity;

    }

}


/* =====================================================
   ADD ITEM TO CART
===================================================== */

function addItemToCart(id) {

    addToCart(
        id,
        selectedQuantity
    );

}


/* =====================================================
   CHECKOUT
===================================================== */

function displayCheckout() {

    const container =
        document.getElementById(
            "checkout-items"
        );


    if (!container) return;


    const cart =
        getCart();


    let total = 0;


    container.innerHTML =
        cart
            .map(item => {


                const food =
                    foods.find(
                        food =>
                            food.id === item.id
                    );


                if (!food) return "";


                const itemTotal =
                    food.price *
                    item.quantity;


                total +=
                    itemTotal;


                return `

                    <div class="checkout-item">

                        <div
                            class="checkout-item-icon ${food.color}"
                        >

                            ${food.emoji}

                        </div>


                        <div class="checkout-item-info">

                            <strong>
                                ${food.name}
                            </strong>

                            <span>
                                Qty: ${item.quantity}
                            </span>

                        </div>


                        <strong class="checkout-item-price">

                            Rs. ${itemTotal}

                        </strong>

                    </div>

                `;

            })
            .join("");


    const totalElement =
        document.getElementById(
            "checkout-total"
        );


    if (totalElement) {

        totalElement.textContent =
            `Rs. ${total}`;

    }

}


/* =====================================================
   PLACE ORDER
===================================================== */

function placeOrder(event) {

    event.preventDefault();


    const cart =
        getCart();


    if (
        cart.length === 0
    ) {

        alert(
            "Your cart is empty."
        );

        return;

    }


    const name =
        document.getElementById(
            "student-name"
        ).value;


    const pickup =
        document.getElementById(
            "pickup-time"
        ).value;


    document
        .querySelector(
            ".checkout-layout"
        )
        .style.display =
        "none";


    document
        .querySelector(
            ".page-heading"
        )
        .style.display =
        "none";


    const success =
        document.getElementById(
            "order-success"
        );


    success.style.display =
        "block";


    success.querySelector(
        "p"
    ).textContent =

        `Thanks ${name}! Your order is confirmed for ${pickup}. Please collect it from the school canteen.`;


    localStorage.removeItem(
        "campusBiteCart"
    );


    updateCartCount();

}


/* =====================================================
   TOAST
===================================================== */

function showToast(
    message
) {

    const oldToast =
        document.querySelector(
            ".canteen-toast"
        );


    if (oldToast) {

        oldToast.remove();

    }


    const toast =
        document.createElement(
            "div"
        );


    toast.className =
        "canteen-toast";


    toast.innerHTML = `

        <i class="fa-solid fa-circle-check"></i>

        ${message}

    `;


    toast.style.position =
        "fixed";


    toast.style.bottom =
        "85px";


    toast.style.right =
        "20px";


    toast.style.background =
        "#182039";


    toast.style.color =
        "white";


    toast.style.padding =
        "12px 17px";


    toast.style.borderRadius =
        "8px";


    toast.style.fontSize =
        "10px";


    toast.style.fontWeight =
        "600";


    toast.style.zIndex =
        "3000";


    document.body.appendChild(
        toast
    );


    setTimeout(
        () => {

            toast.remove();

        },
        2200
    );

}


/* =====================================================
   INITIALIZE
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        updateCartCount();

        displayPopularFoods();

        displayMenuFoods();

        displayItemDetails();

        displayCart();

        displayCheckout();

    }
);