// ===========================
// Coffee Machine - Concept 3
// Carousel Navigation
// ===========================

// Product data
const productsByCategory = {
  coffee: [
    { name: "Espresso", price: 1.0, icon: "☕" },
    { name: "Macchiato", price: 1.0, icon: "☕" },
    { name: "Americano", price: 1.0, icon: "☕" },
    { name: "Ristretto", price: 1.5, icon: "☕" },
    { name: "Lungo", price: 1.2, icon: "☕" },
    { name: "Doppio", price: 1.8, icon: "☕" },
  ],
  latte: [
    { name: "Cappuccino", price: 1.5, icon: "🥛" },
    { name: "Latte Macchiato", price: 1.6, icon: "🥛" },
    { name: "Flat White", price: 1.7, icon: "🥛" },
    { name: "Caffè Latte", price: 1.5, icon: "🥛" },
  ],
  choco: [
    { name: "Hot Chocolate", price: 1.8, icon: "🍫" },
    { name: "Mocha", price: 2.0, icon: "🍫" },
    { name: "White Chocolate", price: 1.9, icon: "🍫" },
  ],
  tea: [
    { name: "Green Tea", price: 1.0, icon: "🍵" },
    { name: "Black Tea", price: 1.0, icon: "🍵" },
    { name: "Chamomile", price: 1.2, icon: "🍵" },
    { name: "Earl Grey", price: 1.2, icon: "🍵" },
  ],
  acqua: [
    { name: "Still Water", price: 0.5, icon: "💧" },
    { name: "Sparkling Water", price: 0.6, icon: "💧" },
  ],
};

// State
let currentCredit = 0;
let currentCategory = "coffee";
let currentCategoryIndex = 0;
let selectedProduct = null;
let selectedSize = "small";
let selectedSugar = 0;
let dispensingInterval = null;

const categories = ["coffee", "latte", "choco", "tea", "acqua"];

// DOM Elements
const prevCategoryBtn = document.getElementById("prevCategory");
const nextCategoryBtn = document.getElementById("nextCategory");
const categorySlides = document.querySelectorAll(".category-slide");
const productsScrollHorizontal = document.getElementById(
  "productsScrollHorizontal"
);
const testCreditBtn = document.getElementById("testCreditBtn");
const backButton = document.getElementById("backButton");

const carouselView = document.getElementById("carouselView");
const customizeView = document.getElementById("customizeView");
const dispensingView = document.getElementById("dispensingView");
const completionView = document.getElementById("completionView");
const titleBar = document.getElementById("titleBar");
const titlePrice = document.getElementById("titlePrice");

const selectedProductIcon = document.getElementById("selectedProductIcon");
const selectedProductName = document.getElementById("selectedProductName");
const selectedProductPrice = document.getElementById("selectedProductPrice");

const sizeButtons = document.querySelectorAll(".size-btn");
const sugarMinus = document.getElementById("sugarMinus");
const sugarPlus = document.getElementById("sugarPlus");
const sugarFill = document.getElementById("sugarFill");
const sugarSteps = document.querySelectorAll(".sugar-step");

const dispenseButton = document.getElementById("dispenseButton");
const stopButton = document.getElementById("stopButton");
const cupFill = document.getElementById("cupFill");

const changeMessage = document.getElementById("changeMessage");
const changeAmount = document.getElementById("changeAmount");
const homeButton = document.getElementById("homeButton");

// ===========================
// Category Carousel
// ===========================

function updateCategoryCarousel() {
  categorySlides.forEach((slide, index) => {
    slide.classList.remove("active", "prev", "next");

    if (index === currentCategoryIndex) {
      slide.classList.add("active");
    } else if (index === currentCategoryIndex - 1) {
      slide.classList.add("prev");
    } else if (index === currentCategoryIndex + 1) {
      slide.classList.add("next");
    }
  });

  currentCategory = categories[currentCategoryIndex];
  renderProducts();
}


prevCategoryBtn.addEventListener("click", () => {
  currentCategoryIndex =
    (currentCategoryIndex - 1 + categories.length) % categories.length;
  updateCategoryCarousel();
});

nextCategoryBtn.addEventListener("click", () => {
  currentCategoryIndex = (currentCategoryIndex + 1) % categories.length;
  updateCategoryCarousel();
});

// Back button
backButton.addEventListener("click", () => {
  customizeView.style.display = "none";
  carouselView.style.display = "flex";
  backButton.style.display = "none";
});

// ===========================
// Products Rendering
// ===========================

function renderProducts() {
  const products = productsByCategory[currentCategory];
  productsScrollHorizontal.innerHTML = "";

  products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card-horizontal";
    card.innerHTML = `
      <div class="product-card-price">€${product.price.toFixed(2)}</div>
      <div class="product-card-icon">${product.icon}</div>
      <div class="product-card-name">${product.name}</div>
    `;

    card.addEventListener("click", () => {
      selectProduct(product);
    });

    productsScrollHorizontal.appendChild(card);
  });
}

// ===========================
// Product Selection
// ===========================

function selectProduct(product) {
  selectedProduct = product;

  // Reset customization
  selectedSize = "small";
  selectedSugar = 0;

  // Update customize view
  selectedProductIcon.textContent = product.icon;
  selectedProductName.textContent = product.name;
  selectedProductPrice.textContent = `€${product.price.toFixed(2)}`;


  // Update credit display
  updateCreditDisplay();

  // Reset size buttons
  sizeButtons.forEach((btn) => {
    btn.classList.remove("active");
    if (btn.dataset.size === "small") {
      btn.classList.add("active");
    }
  });

  // Reset sugar
  updateSugarDisplay();

  // Update dispense button state
  updateDispenseButtonState();

  // Show customize view and back button
  carouselView.style.display = "none";
  customizeView.style.display = "flex";
  backButton.style.display = "block";
}

// ===========================
// Credit System
// ===========================

function updateCreditDisplay() {
  titlePrice.textContent = `€${currentCredit.toFixed(2)}`;

  if (selectedProduct && currentCredit < selectedProduct.price) {
    titlePrice.classList.add("insufficient");
  } else {
    titlePrice.classList.remove("insufficient");
  }
}

testCreditBtn.addEventListener("click", () => {
  currentCredit += 0.5;
  updateCreditDisplay();
  updateDispenseButtonState();
});

// ===========================
// Customization
// ===========================

// Size selection
sizeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    sizeButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedSize = btn.dataset.size;
  });
});

// Sugar controls
sugarMinus.addEventListener("click", () => {
  if (selectedSugar > 0) {
    selectedSugar--;
    updateSugarDisplay();
  }
});

sugarPlus.addEventListener("click", () => {
  if (selectedSugar < 3) {
    selectedSugar++;
    updateSugarDisplay();
  }
});

function updateSugarDisplay() {
  // Update fill bar
  const fillWidth = (selectedSugar / 3) * 100;
  sugarFill.style.width = `${fillWidth}%`;

  // Update steps
  sugarSteps.forEach((step, index) => {
    if (index <= selectedSugar) {
      step.classList.add("active");
    } else {
      step.classList.remove("active");
    }
  });
}

// ===========================
// Dispense Button
// ===========================

function updateDispenseButtonState() {
  if (selectedProduct && currentCredit >= selectedProduct.price) {
    dispenseButton.disabled = false;
  } else {
    dispenseButton.disabled = true;
  }
}

dispenseButton.addEventListener("click", () => {
  if (!selectedProduct || currentCredit < selectedProduct.price) {
    return;
  }

  startDispensing();
});

// ===========================
// Dispensing Flow
// ===========================

function startDispensing() {
  // Deduct credit
  currentCredit -= selectedProduct.price;
  updateCreditDisplay();

  // Show dispensing view
  customizeView.style.display = "none";
  dispensingView.style.display = "flex";
  titleBar.style.display = "none";
  backButton.style.display = "none";

  // Start animation
  let progress = 0;
  cupFill.style.height = "0%";

  dispensingInterval = setInterval(() => {
    progress += 5;
    cupFill.style.height = `${progress}%`;

    if (progress >= 100) {
      clearInterval(dispensingInterval);
      dispensingInterval = null;
      finishDispensing();
    }
  }, 100);
}

stopButton.addEventListener("click", stopDispensing);

function stopDispensing() {
  if (dispensingInterval) {
    // Add blinking animation
    stopButton.classList.add("blinking");

    // After animation (3 blinks × 0.3s = 0.9s), stop dispensing
    setTimeout(() => {
      clearInterval(dispensingInterval);
      dispensingInterval = null;
      stopButton.classList.remove("blinking");
      finishDispensing();
    }, 900);
  }
}

function finishDispensing() {
  // Hide title bar in completion view
  titleBar.style.display = "none";

  // Show completion view
  dispensingView.style.display = "none";
  completionView.style.display = "flex";

  // Show change if any
  if (currentCredit > 0) {
    changeMessage.style.display = "block";
    changeAmount.textContent = `€${currentCredit.toFixed(2)}`;
  } else {
    changeMessage.style.display = "none";
  }

  // Auto return to home after 5 seconds
  setTimeout(() => {
    returnToHome();
  }, 5000);
}

homeButton.addEventListener("click", returnToHome);

function returnToHome() {
  // Reset views
  completionView.style.display = "none";
  carouselView.style.display = "flex";
  titleBar.style.display = "flex";
  backButton.style.display = "none";

  // Reset state
  selectedProduct = null;
  cupFill.style.height = "0%";

  // Update credit display
  updateCreditDisplay();
}

// ===========================
// Initialization
// ===========================

function init() {
  updateCategoryCarousel();
  updateCreditDisplay();
  updateSugarDisplay();
}

init();
