
const stars = document.querySelectorAll(".star");
const skyMessage = document.getElementById("skyMessage");

stars.forEach(star => {
    star.addEventListener("click", () => {
        const message = star.dataset.message;

        skyMessage.innerHTML = `
            <span>♡</span>
            <p>${message}</p>
        `;

        stars.forEach(item => item.classList.remove("selected"));
        star.classList.add("selected");
    });
});
