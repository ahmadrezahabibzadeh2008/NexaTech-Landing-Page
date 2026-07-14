/* =====================================
   DARK MODE
===================================== */

const button = document.getElementById("theme-toggle");

// Restore Theme
if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");
    button.textContent = "☀️";

}

button.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");
        button.textContent = "☀️";

    } else {

        localStorage.setItem("theme", "light");
        button.textContent = "🌙";

    }

});


/* =====================================
   SCROLL REVEAL
===================================== */

const hiddenElements = document.querySelectorAll(
    ".features, .stats, .about, .services, .pricing, .testimonials, .faq, .cta"
);

const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");
            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

hiddenElements.forEach(el => {

    el.classList.add("hidden");
    observer.observe(el);

});
/* =====================================
   ACTIVE NAVIGATION
===================================== */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});
/* =====================================
   FAQ ACCORDION
===================================== */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    item.addEventListener("click", () => {

        faqItems.forEach(faq => {

            if(faq !== item){

                faq.classList.remove("active");

            }

        });

        item.classList.toggle("active");

    });

});
/* =====================================
   ANIMATED COUNTER
===================================== */

const counters = document.querySelectorAll(".stat-card h2");

const counterObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;

            const target = +counter.dataset.target;

            let count = 0;

            const speed = target / 100;

            const updateCounter = () => {

                count += speed;

                if (count < target) {

                    counter.textContent = Math.ceil(count);

                    requestAnimationFrame(updateCounter);

                } else {

                    if (target === 99) {

                        counter.textContent = "99.9%";

                    } else if (target === 24) {

                        counter.textContent = "24/7";

                    } else {

                        counter.textContent = target + "+";

                    }

                }

            };

            updateCounter();

            observer.unobserve(counter);

        }

    });

}, {

    threshold: 0.5

});

counters.forEach(counter => {

    counterObserver.observe(counter);

});
/* =====================================
   BACK TO TOP
===================================== */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});
/* =====================================
   MOBILE MENU
===================================== */

const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

    mobileMenu.classList.toggle("active");

    if (mobileMenu.classList.contains("active")) {

        menuToggle.textContent = "✕";

    } else {

        menuToggle.textContent = "☰";

    }

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        mobileMenu.classList.remove("active");

        menuToggle.textContent = "☰";

    });

});