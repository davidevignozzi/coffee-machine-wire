// ========== STATE MANAGEMENT ==========
let currentCredit = 0;
let selectedProduct = null;
let selectedCategory = "coffee"; // default
let currentSize = "small";
let currentSugar = 0;

// Dati prodotti per categoria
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

// ========== DOM ELEMENTS ==========
const unifiedView = document.getElementById("unifiedView");
const dispensingView = document.getElementById("dispensingView");
const completionView = document.getElementById("completionView");

const creditValueElements = document.querySelectorAll(".credit-value");
const testCreditBtn = document.getElementById("testCreditBtn");
const stopButton = document.getElementById("stopButton");
const homeButton = document.getElementById("homeButton");

// ========== INITIALIZATION ==========
function init() {
  updateCreditDisplay();
  renderCategories();
  renderProducts(selectedCategory);
  setupEventListeners();
}

// ========== RENDERING ==========
function renderCategories() {
  const sidebar = document.querySelector(".categories-sidebar");
  sidebar.innerHTML = "";

  const categories = [
    { id: "coffee", icon: "☕", label: "Coffee" },
    { id: "latte", icon: "🥛", label: "Latte" },
    { id: "choco", icon: "🍫", label: "Choco" },
    { id: "tea", icon: "🍵", label: "Tea" },
    { id: "acqua", icon: "💧", label: "Water" },
  ];

  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = `category-btn ${
      cat.id === selectedCategory ? "active" : ""
    }`;
    btn.dataset.category = cat.id;
    btn.innerHTML = `
      <span class="category-icon">${cat.icon}</span>
      <span class="category-label">${cat.label}</span>
    `;
    sidebar.appendChild(btn);
  });
}

function renderProducts(categoryId) {
  const productsScroll = document.querySelector(".products-scroll");
  productsScroll.innerHTML = "";

  const products = productsByCategory[categoryId] || [];

  products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.dataset.product = product.name;
    card.dataset.price = product.price;
    card.innerHTML = `
      <div class="product-card-header">
        <span class="product-card-icon">${product.icon}</span>
        <div class="product-card-info">
          <div class="product-card-name">${product.name}</div>
          <div class="product-card-price">€${product.price.toFixed(2)}</div>
        </div>
        <span class="expand-icon">▼</span>
      </div>
      <div class="product-card-body">
        <!-- Size options -->
        <div class="option-group">
          <h3 class="option-label">Size</h3>
          <div class="size-buttons">
            <button class="size-btn active" data-size="small">Small</button>
            <button class="size-btn" data-size="medium">Medium</button>
            <button class="size-btn" data-size="large">Large</button>
            <button class="size-btn" data-size="xlarge">XLarge</button>
          </div>
        </div>

        <!-- Sugar options -->
        <div class="option-group">
          <h3 class="option-label">Sugar</h3>
          <div class="sugar-slider-container">
            <button class="sugar-control sugar-minus">-</button>
            <div class="sugar-slider">
              <div class="sugar-track">
                <div class="sugar-fill"></div>
              </div>
              <div class="sugar-steps">
                <div class="sugar-step active" data-level="0">[]</div>
                <div class="sugar-step" data-level="1">[][]</div>
                <div class="sugar-step" data-level="2">[][][]</div>
                <div class="sugar-step" data-level="3">[][][][]</div>
              </div>
            </div>
            <button class="sugar-control sugar-plus">+</button>
          </div>
        </div>

        <!-- Dispense button -->
        <button class="dispense-button">Start dispensing</button>
      </div>
    `;
    productsScroll.appendChild(card);
  });
}

// ========== EVENT LISTENERS ==========
function setupEventListeners() {
  // Category selection
  document
    .querySelector(".categories-sidebar")
    .addEventListener("click", (e) => {
      const btn = e.target.closest(".category-btn");
      if (!btn) return;

      selectedCategory = btn.dataset.category;

      // Update active state
      document.querySelectorAll(".category-btn").forEach((b) => {
        b.classList.remove("active");
      });
      btn.classList.add("active");

      // Render products and reset selection
      selectedProduct = null;
      renderProducts(selectedCategory);
    });

  // Product card expansion (click on header)
  document.querySelector(".products-scroll").addEventListener("click", (e) => {
    const header = e.target.closest(".product-card-header");
    if (!header) return;

    const card = header.closest(".product-card");
    const isExpanded = card.classList.contains("expanded");

    // Collapse all cards
    document.querySelectorAll(".product-card").forEach((c) => {
      c.classList.remove("expanded");
    });

    // Expand clicked card if it wasn't expanded
    if (!isExpanded) {
      card.classList.add("expanded");

      // Store selected product
      selectedProduct = {
        name: card.dataset.product,
        price: parseFloat(card.dataset.price),
        icon: card.querySelector(".product-card-icon").textContent,
      };

      // Reset customization for this card
      resetCustomization(card);

      // Update dispense button state and card appearance
      updateDispenseButtons();
      updateCardAppearance();
    } else {
      selectedProduct = null;
    }
  });

  // Size and sugar controls (event delegation)
  document.querySelector(".products-scroll").addEventListener("click", (e) => {
    // Size button
    if (e.target.classList.contains("size-btn")) {
      const card = e.target.closest(".product-card");
      card.querySelectorAll(".size-btn").forEach((b) => {
        b.classList.remove("active");
      });
      e.target.classList.add("active");
      currentSize = e.target.dataset.size;
      return;
    }

    // Sugar controls
    if (e.target.classList.contains("sugar-minus")) {
      const card = e.target.closest(".product-card");
      const currentLevel = parseInt(
        card.querySelector(".sugar-step.active").dataset.level
      );
      if (currentLevel > 0) {
        updateSugarInCard(card, currentLevel - 1);
      }
      return;
    }

    if (e.target.classList.contains("sugar-plus")) {
      const card = e.target.closest(".product-card");
      const currentLevel = parseInt(
        card.querySelector(".sugar-step.active").dataset.level
      );
      if (currentLevel < 3) {
        updateSugarInCard(card, currentLevel + 1);
      }
      return;
    }

    // Dispense button
    if (e.target.classList.contains("dispense-button")) {
      const btn = e.target;
      if (btn.disabled || currentCredit < selectedProduct.price) return;
      startDispensing();
      return;
    }
  });

  // Test credit button
  testCreditBtn.addEventListener("click", () => {
    currentCredit += 0.5;
    updateCreditDisplay();
    updateDispenseButtons();
    updateCardAppearance();
  });

  // Stop button
  stopButton.addEventListener("click", () => {
    stopDispensing();
  });

  // Home button
  homeButton.addEventListener("click", () => {
    resetAndGoHome();
  });
}

// ========== HELPER FUNCTIONS ==========
function resetCustomization(card) {
  // Reset size
  card.querySelectorAll(".size-btn").forEach((btn) => {
    btn.classList.remove("active");
  });
  card.querySelector('.size-btn[data-size="small"]').classList.add("active");
  currentSize = "small";

  // Reset sugar
  currentSugar = 0;
  updateSugarInCard(card, 0);
}

function updateSugarInCard(card, level) {
  const fill = card.querySelector(".sugar-fill");
  const steps = card.querySelectorAll(".sugar-step");

  const percentage = (level / 3) * 100;
  fill.style.width = `${percentage}%`;

  steps.forEach((step, index) => {
    if (index === level) {
      step.classList.add("active");
    } else {
      step.classList.remove("active");
    }
  });

  currentSugar = level;
}

function resetAndGoHome() {
  selectedProduct = null;
  document.querySelectorAll(".product-card").forEach((c) => {
    c.classList.remove("expanded");
  });
  unifiedView.style.display = "flex";
  dispensingView.style.display = "none";
  completionView.style.display = "none";

  // Show title bar again
  document.querySelector(".title-bar").style.display = "block";
}

// ========== DISPENSING ==========
let dispensingInterval;

function startDispensing() {
  unifiedView.style.display = "none";
  dispensingView.style.display = "flex";

  const cupFill = document.getElementById("cupFill");
  let progress = 0;

  dispensingInterval = setInterval(() => {
    progress += 5;
    cupFill.style.height = `${progress}%`;

    if (progress >= 100) {
      clearInterval(dispensingInterval);
      finishDispensing();
    }
  }, 100);
}

function stopDispensing() {
  if (dispensingInterval) {
    // Clear interval immediately to prevent it from calling finishDispensing
    clearInterval(dispensingInterval);
    const tempInterval = dispensingInterval;
    dispensingInterval = null;

    // Add blinking animation
    stopButton.classList.add('blinking');

    // After animation (3 blinks × 0.3s = 0.9s), stop dispensing
    setTimeout(() => {
      stopButton.classList.remove('blinking');

      // Reset cup fill and show completion
      const cupFill = document.getElementById("cupFill");
      cupFill.style.height = '0%';
      finishDispensing();
    }, 900);
  }
}

function finishDispensing() {
  // Deduct credit
  currentCredit -= selectedProduct.price;
  const change = currentCredit;
  currentCredit = 0;

  dispensingView.style.display = "none";
  completionView.style.display = "flex";

  // Hide title bar in completion view
  document.querySelector(".title-bar").style.display = "none";

  // Show change if any
  if (change > 0) {
    document.getElementById("changeMessage").style.display = "block";
    document.getElementById("changeAmount").textContent = `€${change.toFixed(2)}`;
  } else {
    document.getElementById("changeMessage").style.display = "none";
  }

  updateCreditDisplay();

  // Auto-return to home after 5 seconds
  setTimeout(() => {
    resetAndGoHome();
  }, 5000);
}

// ========== UI UPDATES ==========
function updateCreditDisplay() {
  const displayText = `€${currentCredit.toFixed(2)}`;
  creditValueElements.forEach((el) => {
    el.textContent = displayText;
  });
}

function updateDispenseButtons() {
  document.querySelectorAll(".product-card.expanded").forEach((card) => {
    const btn = card.querySelector(".dispense-button");
    const price = parseFloat(card.dataset.price);

    if (currentCredit < price) {
      btn.disabled = true;
      btn.textContent = `Insufficient credit (€${price.toFixed(2)})`;
    } else {
      btn.disabled = false;
      btn.textContent = "Start dispensing";
    }
  });
}

function updateCardAppearance() {
  // Check if any expanded card has insufficient credit
  const expandedCards = document.querySelectorAll(".product-card.expanded");
  let hasInsufficientCredit = false;

  expandedCards.forEach((card) => {
    const price = parseFloat(card.dataset.price);
    if (currentCredit < price) {
      hasInsufficientCredit = true;
    }
  });

  // Update credit value color
  creditValueElements.forEach((el) => {
    if (hasInsufficientCredit) {
      el.classList.add("insufficient");
    } else {
      el.classList.remove("insufficient");
    }
  });
}


// ========== START APP ==========
init();
