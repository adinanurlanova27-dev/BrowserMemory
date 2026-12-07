// Storage key constant
const STORAGE_KEY = "skincareStepData";

// DOM Elements (available immediately because of the `defer` attribute)
const productInput = document.getElementById("product-input");
const stepInput = document.getElementById("step-input");
const saveBtn = document.getElementById("save-btn");
const loadBtn = document.getElementById("load-btn");
const clearBtn = document.getElementById("clear-btn");
const statusMessage = document.getElementById("status-message");

// Helper function to update user feedback
function showMessage(text) {
  statusMessage.textContent = text;
}

// Save structured skincare object using JSON.stringify()
function saveProduct() {
  const productName = productInput.value.trim();
  const stepNumber = Number(stepInput.value);

  if (!productName) {
    showMessage("Please enter a skincare product name before saving.");
    return;
  }

  // Create JavaScript object with two properties
  const skincareObject = {
    productName: productName,
    stepNumber: stepNumber || 1
  };

  // Convert object to JSON string and store in localStorage
  const jsonString = JSON.stringify(skincareObject);
  localStorage.setItem(STORAGE_KEY, jsonString);

  showMessage(`Saved "${skincareObject.productName}" (Step ${skincareObject.stepNumber}) to memory.`);
}

// Retrieve and reconstruct skincare object using JSON.parse()
function loadProduct() {
  const savedJson = localStorage.getItem(STORAGE_KEY);

  // Handle missing storage key safely
  if (savedJson === null) {
    showMessage("No saved skincare product found in browser memory.");
    return;
  }

  try {
    const restoredProduct = JSON.parse(savedJson);
    productInput.value = restoredProduct.productName;
    stepInput.value = restoredProduct.stepNumber;
    showMessage(`Restored "${restoredProduct.productName}" (Step ${restoredProduct.stepNumber}).`);
  } catch (error) {
    showMessage("Error reading saved skincare data from memory.");
  }
}

// Remove item from localStorage and reset inputs
function clearProduct() {
  localStorage.removeItem(STORAGE_KEY);
  productInput.value = "";
  stepInput.value = "";
  showMessage("Skincare memory cleared and inputs reset.");
}

// Event Listeners
saveBtn.addEventListener("click", saveProduct);
loadBtn.addEventListener("click", loadProduct);
clearBtn.addEventListener("click", clearProduct);

// Automatic Restoration on page load
loadProduct();