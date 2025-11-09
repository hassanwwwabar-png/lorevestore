const { bgImages } = require("../bgImages");

// ================= BUY NOW FUNCTION =================
function buyNow(productName, productPrice, productImage) {
    const phoneNumber = "212660571862"; // <-- Replace with your WhatsApp number
    const message = `مرحبا، أريد هذا المنتج: ${productName}\nالسعر: ${productPrice}\nرابط الصورة: ${productImage}\nهل يمكنني الحصول عليه؟`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank");
}

// ================= FILTER PRODUCTS FUNCTION =================
function filterProducts(category) {
    const products = document.querySelectorAll('.shop-grid .product');
    products.forEach(product => {
        if(category === 'all' || product.dataset.category === category){
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

// ================= EMAILJS CONTACT FORM =================
(function() {
    emailjs.init("hucj4uZweCyHYGMa8"); // replace with your EmailJS public key
})();

document.getElementById("contact-form")?.addEventListener("submit", function(event) {
    event.preventDefault();

    const params = {
        from_name: document.getElementById("name").value,
        from_email: document.getElementById("email").value,
        message: document.getElementById("message").value
    };

    emailjs.send("service_epsihgn", "template_pnx8gm8", params)
        .then(() => {
            document.getElementById("success-msg").innerText = "✅ Message sent successfully!";
            document.getElementById("contact-form").reset();
        })
        .catch(error => {
            alert("❌ Failed to send message. Check console.");
            console.error(error);
        });
});
document.addEventListener('DOMContentLoaded', () => {
  const bgImages = [
    'images/bg1.jpg',
    'images/bg2.jpg',
    'images/bg3.jpg',
    'images/bg4.jpg',
    'images/bg5.jpg'
  ];

  let currentBg = 0;
  const sellOverlay = document.querySelector('.sell-overlay');
  const chooseOverlay = document.querySelector('.choose-overlay');

  function changeBackground() {
    // fade out
    sellOverlay.style.opacity = 0;
    chooseOverlay.style.opacity = 0;

    setTimeout(() => {
      // change image
      sellOverlay.style.backgroundImage = `url(${bgImages[currentBg]})`;
      chooseOverlay.style.backgroundImage = `url(${bgImages[currentBg]})`;

      // fade in
      sellOverlay.style.opacity = 0.3;
      chooseOverlay.style.opacity = 0.3;

      // next image
      currentBg = (currentBg + 1) % bgImages.length;
    }, 500); // wait for fade out
  }

  setInterval(changeBackground, 3000); // every 3 seconds
  changeBackground(); // start immediately
});
