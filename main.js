document.addEventListener("DOMContentLoaded", () => {
    // Плавный скролл по меню
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (e) => {
            const targetId = link.getAttribute("href").slice(1);
            const target = document.getElementById(targetId);
            if (target) {
                e.preventDefault();
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: "smooth"
                });
            }
        });
    });

    // Кнопка "наверх"
    const topBtn = document.querySelector(".btn-top");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            topBtn.style.display = "flex";
        } else {
            topBtn.style.display = "none";
        }
    });

    topBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Анимации при скролле (из effects.js)
    if (typeof initScrollAnimations === "function") {
        initScrollAnimations();
    }

    // Форма — просто показывает alert, без отправки
    const form = document.querySelector(".contact__form");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Demo only: запрос для портфолио-лендинга. Данные никуда не отправлены.");
            form.reset();
        });
    }
});
