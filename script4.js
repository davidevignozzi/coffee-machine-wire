// Aggiorna l'orario nella status bar
function updateTime() {
  const timeElement = document.querySelector('.time');
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  timeElement.textContent = `${hours}:${minutes}`;
}

// Aggiorna l'orario ogni minuto
updateTime();
setInterval(updateTime, 60000);

// Navigazione tra viste
const categoriesView = document.getElementById('categoriesView');
const productsView = document.getElementById('productsView');
const customizeView = document.getElementById('customizeView');
const pageTitle = document.querySelector('.page-title');
const backButton = document.getElementById('backButton');
const categoryButtons = document.querySelectorAll('.category-box');

let currentView = 'categories';

categoryButtons.forEach(button => {
  button.addEventListener('click', () => {
    const category = button.dataset.category;
    showProducts(category);
  });
});

// Pulsante back
backButton.addEventListener('click', () => {
  if (currentView === 'products') {
    showCategories();
  } else if (currentView === 'customize') {
    showProducts();
  }
});

// Click sui prodotti -> vai alla customizzazione
const productItems = document.querySelectorAll('.product-item');
productItems.forEach(item => {
  item.addEventListener('click', () => {
    const productName = item.dataset.product;
    const productPrice = item.dataset.price;
    showCustomize(productName, productPrice);
  });
});

function showProducts(category) {
  categoriesView.style.display = 'none';
  productsView.style.display = 'flex';
  customizeView.style.display = 'none';
  pageTitle.textContent = 'Select a product';
  backButton.style.display = 'block';
  currentView = 'products';
}

function showCategories() {
  categoriesView.style.display = 'grid';
  productsView.style.display = 'none';
  customizeView.style.display = 'none';
  document.getElementById('dispensingView').style.display = 'none';
  document.getElementById('completionView').style.display = 'none';
  pageTitle.textContent = 'Select a category';
  backButton.style.display = 'none';
  currentView = 'categories';
}

// Gestione credito (temporaneo - per ora hardcoded)
let userCredit = 0; // Credito disponibile dell'utente
const titleCredit = document.getElementById('titleCredit');

function updateTitleCredit() {
  titleCredit.textContent = `€${userCredit.toFixed(2)}`;

  // Breve animazione di feedback
  titleCredit.classList.add('highlight');
  setTimeout(() => titleCredit.classList.remove('highlight'), 300);
}

// Pulsante test per aggiungere credito (solo per GUI testing)
document.getElementById('testCreditBtn').addEventListener('click', () => {
  userCredit += 0.50;
  updateTitleCredit();

  // Se siamo nella pagina customize, controlla se il warning va nascosto
  if (currentView === 'customize') {
    const priceText = document.getElementById('selectedProductPrice').textContent;
    const priceValue = parseFloat(priceText.replace('€', ''));
    if (userCredit >= priceValue) {
      document.getElementById('creditWarning').style.display = 'none';
    }
  }
});

function showCustomize(productName, productPrice) {
  categoriesView.style.display = 'none';
  productsView.style.display = 'none';
  customizeView.style.display = 'flex';
  pageTitle.textContent = `Customize ${productName.toLowerCase()}`;
  backButton.style.display = 'block';
  currentView = 'customize';

  // Aggiorna la card prodotto
  document.getElementById('selectedProductName').textContent = productName;
  document.getElementById('selectedProductPrice').textContent = productPrice;

  // Nascondi eventuale warning precedente
  document.getElementById('creditWarning').style.display = 'none';
}

// Gestione bottoni size
const sizeButtons = document.querySelectorAll('.size-btn');
sizeButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    sizeButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// Gestione slider zucchero
let sugarLevel = 0;
const sugarFill = document.getElementById('sugarFill');
const sugarSteps = document.querySelectorAll('.sugar-step');
const sugarMinus = document.getElementById('sugarMinus');
const sugarPlus = document.getElementById('sugarPlus');

function updateSugar() {
  const percentage = (sugarLevel / 3) * 100;
  sugarFill.style.width = `${percentage}%`;

  sugarSteps.forEach((step, index) => {
    if (index <= sugarLevel) {
      step.classList.add('active');
    } else {
      step.classList.remove('active');
    }
  });
}

sugarMinus.addEventListener('click', () => {
  if (sugarLevel > 0) {
    sugarLevel--;
    updateSugar();
  }
});

sugarPlus.addEventListener('click', () => {
  if (sugarLevel < 3) {
    sugarLevel++;
    updateSugar();
  }
});

// Inizializza slider
updateSugar();

// Pulsante dispense - avvia erogazione o mostra warning
document.getElementById('dispenseButton').addEventListener('click', () => {
  const priceText = document.getElementById('selectedProductPrice').textContent;
  const priceValue = parseFloat(priceText.replace('€', ''));

  if (userCredit < priceValue) {
    // Credito insufficiente: mostra warning
    const warning = document.getElementById('creditWarning');
    const warningText = document.getElementById('creditWarningText');
    warningText.textContent = `Insufficient credit: €${userCredit.toFixed(2)} / €${priceValue.toFixed(2)}`;
    warning.style.display = 'none';
    // Force reflow per ri-triggerare l'animazione
    void warning.offsetWidth;
    warning.style.display = 'block';
  } else {
    startDispensing();
  }
});

let dispensingInterval = null;
let currentProductPrice = 0;

function startDispensing() {
  // Mostra la schermata di erogazione
  categoriesView.style.display = 'none';
  productsView.style.display = 'none';
  customizeView.style.display = 'none';
  const dispensingView = document.getElementById('dispensingView');
  dispensingView.style.display = 'flex';
  pageTitle.textContent = 'Preparing your drink';
  backButton.style.display = 'none';
  currentView = 'dispensing';

  // Salva il prezzo del prodotto corrente
  const priceText = document.getElementById('selectedProductPrice').textContent;
  currentProductPrice = parseFloat(priceText.replace('€', ''));

  // Anima il riempimento della tazzina (più lenta)
  const cupFill = document.getElementById('cupFill');
  let fillLevel = 0;
  dispensingInterval = setInterval(() => {
    fillLevel += 1.5;
    cupFill.style.height = `${fillLevel}%`;

    if (fillLevel >= 100) {
      clearInterval(dispensingInterval);
      // Dopo l'erogazione completa, mostra schermata di conferma
      setTimeout(() => {
        cupFill.style.height = '0%';
        showCompletion();
      }, 500);
    }
  }, 60);
}

// Gestione bottone stop
document.getElementById('stopButton').addEventListener('click', () => {
  if (dispensingInterval) {
    const stopButton = document.getElementById('stopButton');

    // Aggiungi animazione lampeggiante
    stopButton.classList.add('blinking');

    // Dopo l'animazione (3 blink × 0.3s = 0.9s), ferma l'erogazione
    setTimeout(() => {
      clearInterval(dispensingInterval);
      dispensingInterval = null;
      stopButton.classList.remove('blinking');

      // Reset e mostra schermata di conferma
      const cupFill = document.getElementById('cupFill');
      cupFill.style.height = '0%';
      showCompletion();
    }, 900);
  }
});

function showCompletion() {
  // Mostra la schermata di completamento
  categoriesView.style.display = 'none';
  productsView.style.display = 'none';
  customizeView.style.display = 'none';
  document.getElementById('dispensingView').style.display = 'none';
  const completionView = document.getElementById('completionView');
  completionView.style.display = 'flex';
  pageTitle.textContent = 'Enjoy!';
  backButton.style.display = 'none';
  currentView = 'completion';

  // Calcola il resto
  const change = userCredit - currentProductPrice;

  if (change > 0) {
    // Mostra messaggio resto
    const changeMessage = document.getElementById('changeMessage');
    const changeAmount = document.getElementById('changeAmount');
    changeAmount.textContent = `€${change.toFixed(2)}`;
    changeMessage.style.display = 'block';
  } else {
    // Nascondi messaggio resto
    document.getElementById('changeMessage').style.display = 'none';
  }

  // Dopo 5 secondi torna alle categorie
  setTimeout(() => {
    userCredit = 0;
    currentProductPrice = 0;
    updateTitleCredit();
    showCategories();
  }, 5000);
}

// Gestione bottone home
document.getElementById('homeButton').addEventListener('click', () => {
  userCredit = 0;
  currentProductPrice = 0;
  updateTitleCredit();
  showCategories();
});
