// ==========================================================================
// ১. নেভিগেশন বার
// ==========================================================================
const m = document.querySelector('.menu-btn'), 
      n = document.querySelector('.nav-links');
if (m && n) {
    m.onclick = () => n.classList.toggle('active');
}

// ==========================================================================
// ২. আপনার আগের বড় স্লাইডার স্ক্রিপ্ট
// ==========================================================================
const s = [...document.querySelectorAll('.custom-slide')], 
      d = [...document.querySelectorAll('.dot')];
const mainNextBtn = document.querySelector('.next-btn:not(.our-products-section .next-btn)'), // ক্লাস ক্ল্যাশ এড়াতে
      mainPrevBtn = document.querySelector('.prev-btn:not(.our-products-section .prev-btn)');

let i = 0, t;

function sh(x) {
    if (s.length === 0) return;
    s.forEach(v => v.classList.remove('active'));
    d.forEach(v => v.classList.remove('active'));
    i = (x + s.length) % s.length;
    s[i].classList.add('active');
    if (d[i]) d[i].classList.add('active');
}

function st() {
    if (s.length === 0) return;
    clearInterval(t);
    t = setInterval(() => sh(i + 1), 5000);
}

if (mainNextBtn) mainNextBtn.onclick = () => { sh(i + 1); st(); };
if (mainPrevBtn) mainPrevBtn.onclick = () => { sh(i - 1); st(); };

d.forEach((e, k) => e.onclick = () => { sh(k); st(); });

// বড় স্লাইডার ইনিশিয়ালাইজেশন
if (s.length > 0) {
    sh(0);
    st();
}

// ==========================================================================
// ৩. নতুন ছোট স্লাইডারের অটো-অ্যানিমেশন স্ক্রিপ্ট (ওপর-নিচ)
// ==========================================================================
const miniSlides = document.querySelectorAll('.mini-slide');
let miniIndex = 0;

function autoMoveMiniSlider() {
    if (miniSlides.length === 0) return;
    miniIndex++;
    if (miniIndex >= miniSlides.length) {
        miniIndex = 0;
    }
    miniSlides.forEach((slide) => {
        slide.style.transform = `translateY(-${miniIndex * 100}%)`;
    });
}
if (miniSlides.length > 0) {
    setInterval(autoMoveMiniSlider, 4000);
}

// ==========================================================================
// ৪. টাইপিং টেক্সট ইফেক্ট
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    const titleEl = document.querySelector('.split-right h2');
    if (!titleEl) return; // এলিমেন্ট না থাকলে কোড এখানেই থেমে যাবে, এরর হবে না

    const words = ["We Build Digital Experiences That Matter"]; 
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    titleEl.classList.add('typing-cursor');

    function typeEffect() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            titleEl.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            titleEl.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 30 : 60; 

        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 2000; 
            isDeleting = true; 
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            typeSpeed = 500; 
            wordIndex = (wordIndex + 1) % words.length; 
        }

        setTimeout(typeEffect, typeSpeed);
    }
    
    typeEffect();
});

// ==========================================================================
// ৫. নতুন প্রোডাক্ট স্লাইডার (Dock Style Fisher-eye Slider)
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    const prodContainer = document.querySelector(".slider-container");
    const prodPrevBtn = document.querySelector(".our-products-section .prev-btn");
    const prodNextBtn = document.querySelector(".our-products-section .next-btn");

    if (prodContainer && prodPrevBtn && prodNextBtn) {
        const scrollAmount = 300; 

        prodNextBtn.addEventListener("click", () => {
            prodContainer.scrollBy({
                left: scrollAmount,
                behavior: "smooth"
            });
        });

        prodPrevBtn.addEventListener("click", () => {
            prodContainer.scrollBy({
                left: -scrollAmount,
                behavior: "smooth"
            });
        });
    }
    
});

document.addEventListener("DOMContentLoaded", function () {
    const techCards = document.querySelectorAll(".tech-card");

    const observerOptions = {
        root: null,
        threshold: 0.2
    };

    const techObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // কার্ডটি স্ক্রিনে আসলেই তার নিজস্ব অ্যানিমেশন ক্লাস চালু হবে
                entry.target.classList.add("reveal");
                techObserver.unobserve(entry.target); // অ্যানিমেশন একবারই হবে
            }
        });
    }, observerOptions);

    techCards.forEach((card) => {
        techObserver.observe(card);
    });
});

// আপনার বিদ্যমান DOMContentLoaded এর ভেতরে এই কোডটুকু অ্যাড করুন
const mapInfo = document.querySelector(".map-info-box");
const mapFrame = document.querySelector(".map-frame-box");

const mapObserverOptions = {
    root: null,
    threshold: 0.2
};

const mapObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("reveal");
            mapObserver.unobserve(entry.target);
        }
    });
}, mapObserverOptions);

if(mapInfo) mapObserver.observe(mapInfo);
if(mapFrame) mapObserver.observe(mapFrame);


// আপনার বিদ্যমান script.js ফাইলের নিচে এটি যোগ করুন
const footer = document.querySelector(".tech-footer");

const footerObserverOptions = {
    root: null,
    threshold: 0.1
};

const footerObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("reveal");
            footerObserver.unobserve(entry.target);
        }
    });
}, footerObserverOptions);

if(footer) footerObserver.observe(footer);

// 
document.addEventListener("DOMContentLoaded", () => {
    const menuBtn = document.querySelector(".menu-btn");
    const navLinks = document.querySelector(".nav-links");

    if (!menuBtn || !navLinks) return;

    // Toggle Menu
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");

        const icon = menuBtn.querySelector("i");
        if (icon) {
            icon.classList.toggle("fa-bars");
            icon.classList.toggle("fa-xmark");
        }

        document.body.style.overflow = navLinks.classList.contains("active")
            ? "hidden"
            : "";
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");

            const icon = menuBtn.querySelector("i");
            if (icon) {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }

            document.body.style.overflow = "";
        });
    });

    // Auto close menu on desktop resize
    window.addEventListener("resize", () => {
        if (window.innerWidth > 991) {
            navLinks.classList.remove("active");

            const icon = menuBtn.querySelector("i");
            if (icon) {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }

            document.body.style.overflow = "";
        }
    });
});


document.addEventListener('DOMContentLoaded', () => {
    // '.sahin' ক্লাস ওয়ালা বাটনটি সিলেক্ট করা হলো
    const sahinBtn = document.querySelector('.sahin');

    if (sahinBtn) {
        // বাটনে ক্লিক করলে এই ফাংশনটি রান করবে
        sahinBtn.addEventListener('click', () => {
            // আপনার দেওয়া হোয়াটসঅ্যাপ লিংকটি এখানে সেট করা হয়েছে
            const whatsappUrl = "https://wa.me/601127742638"; 
            
            // নতুন ট্যাবে হোয়াটসঅ্যাপ চ্যাট ওপেন হবে
            window.open(whatsappUrl, '_blank');
        });
    }
});



const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');
const menuIcon = menuBtn.querySelector('i');

// টগল বাটনে ক্লিক ইভেন্ট
menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // আইকন পরিবর্তন (bars থেকে ক্রস আইকন)
    if (navLinks.classList.contains('active')) {
        menuIcon.classList.remove('fa-bars');
        menuIcon.classList.add('fa-xmark');
    } else {
        menuIcon.classList.remove('fa-xmark');
        menuIcon.classList.add('fa-bars');
    }
});

// কোনো অপশনে ক্লিক করলে মেনু আবার স্মুথলি বন্ধ হয়ে যাবে
document.querySelectorAll('.nav-links li a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuIcon.classList.remove('fa-xmark');
        menuIcon.classList.add('fa-bars');
    });
});

// স্ক্রিন বড় (sm বা lg) করলে স্বয়ংক্রিয়ভাবে একটিভ ক্লাস রিমুভ হবে
window.addEventListener('resize', () => {
    if (window.innerWidth > 576) {
        navLinks.classList.remove('active');
        menuIcon.classList.remove('fa-xmark');
        menuIcon.classList.add('fa-bars');
    }
});





// 





