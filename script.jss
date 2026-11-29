// ============================================
// PAYMENT PAGE LOGIC
// ============================================

// 1. Copy bKash Number function
function copyNumber() {
  const number = "+8801404579502";
  const btn = document.getElementById("copy-btn");
  
  navigator.clipboard.writeText(number).then(() => {
    btn.innerText = "Copied ✓";
    btn.style.background = "#6B7A4F";
    btn.style.color = "#fff";
    
    setTimeout(() => {
      btn.innerText = "Copy";
      btn.style.background = "#fff";
      btn.style.color = "#e21b5a";
    }, 3000);
  }).catch(err => {
    alert("Please copy manually: " + number);
  });
}

// 2. Confirm via WhatsApp
function confirmPayment() {
  const trxInput = document.getElementById("trx-id").value.trim();
  const phone = "8801404579502";
  
  if (!trxInput) {
    alert("Please enter your bKash TrxID first!");
    return;
  }

  // Construct the message
  const message = `Hi Jui Collection! 👋%0A%0AI have sent the payment via bKash.%0A*TrxID:* ${trxInput}%0A*Amount:* ৳2,480 (Example Order)%0A%0APlease verify and confirm my order.`;
  
  // Open WhatsApp
  const whatsappURL = `https://wa.me/${phone}?text=${message}`;
  window.open(whatsappURL, "_blank");
}