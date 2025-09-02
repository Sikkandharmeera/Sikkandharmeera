document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // Fake submission logic
  document.querySelector(".form-status").textContent = "Sending...";
  
  setTimeout(() => {
    document.querySelector(".form-status").textContent = "Message sent successfully!";
    this.reset();
  }, 1500);
});
