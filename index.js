document.addEventListener("DOMContentLoaded", () => {
    const contactBtn = document.getElementById("contactBtn");
    const menuBtns = document.querySelectorAll(".menu-btn");

    // Alert when "Send Message" is clicked
    contactBtn.addEventListener("click", () => {
        alert("Thank you! We will contact you soon. 📧");
    });

    // Alert when "Order Now" buttons are clicked
    menuBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            alert("Thank you for your order! 🍽️");
        });
    });
});