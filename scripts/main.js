// main.js

// =========================================================
// 1. Language Data Dictionary
// =========================================================
const translations = {
    ar: {
        title: "Robux Generator - أداة روبلوكس",
        heroTitle: "احصل على Robux مجاني",
        heroSubtitle: ["الآن يمكنك الحصول على عملات Robux بطريقة آمنة وسريعة.", "ابدأ الآن وطوّر حسابك!", "متوافق مع كل الأجهزة."],
        btnDelta: "Delta Executor",
        btnRobux: "Robux Tool",
        howTitle: "كيف يعمل",
        howSubtitle: "تعتمد منصتنا على وكلاء آمنين ومكتبة يقودها المجتمع لتزويدك بالموارد بأمان وكفاءة.",
        stepNumber1: "1",
        stepTitle1: "اكتشف",
        stepDesc1: "تصفح مكتبتنا الواسعة أو استخدم فلاتر البحث المتقدمة للعثور على الأدوات والسكربتات التي تحتاجها بالضبط.",
        stepNumber2: "2",
        stepTitle2: "احصل على السكربت",
        stepDesc2: "اختر السكربت الذي تريده، وراجع الأوصاف التفصيلية، وتحقق من تقييمات المجتمع للسلامة.",
        stepNumber3: "3",
        stepTitle3: "نفّذ",
        stepDesc3: "قم بتحميل السكربت إلى المُنفّذ (Executor) المفضل لديك واستمتع بأسلوب لعب محسن. اتبع دائما أفضل الممارسات.",
        navHome: "الرئيسية",
        navRobuxTool: "أداة روبوكس",
        navDeltaExecutor: "Delta Executor",
        // navContact: "اتصل بنا" // Removed
        faqTitle: "الأسئلة الشائعة",
        faqSubtitle: "ابحث عن إجابات للأسئلة الشائعة حول منصتنا، السكربتات، والأمان.",
        faqQ1: "هل السكربتات على هذه المنصة آمنة؟",
        faqA1: "نسعى جاهدين لضمان سلامة جميع السكربتات. تخضع كل سكربت لعملية مراجعة مجتمعية، ويتم تدقيق السكربتات الشائعة بانتظام. ومع ذلك، استخدم دائماً على مسؤوليتك الخاصة.",
        faqQ2: "كم مرة يتم إضافة سكربتات جديدة؟",
        faqA2: "مجتمعنا ينمو باستمرار، ويتم إضافة سكربتات جديدة يومياً! نشجع المستخدمين على المساهمة ومشاركة إبداعاتهم.",
        faqQ3: "هل أحتاج إلى منفذ سكربت (Executor)؟",
        faqA3: "نعم، لتشغيل معظم السكربتات الموجودة هنا، ستحتاج إلى منفذ سكربت موثوق به مثل Delta Executor. يمكنك العثور على مزيد من المعلومات في صفحة 'Delta Executor' الخاصة بنا.",
        faqQ4: "كيف يمكنني إزالة المنفذ/السكربت من حسابي؟",
        faqA4: "السكربتات عادة ما تكون مؤقتة وتتوقف عن العمل بمجرد إغلاق اللعبة أو المنفذ الخاص بك. أما بالنسبة للمنفذات، فما عليك سوى إلغاء تثبيت التطبيق من جهازك.",
        footerDescription: "وجهتك الأولى لسكربتات وأدوات وأدلة روبلوكس. انضم إلى مجتمعنا وارتق بتجربة اللعب اليوم.",
        copyright: "&copy; RILOBNX 2025. جميع الحقوق محفوظة.",
        disclaimer: "إخلاء مسؤولية: RILOBNX هي منصة مستقلة تابعة لجهة خارجية تقدم سكربتات وأدوات لروبلوكس. استخدم جميع الموارد بمسؤولية وعلى مسؤوليتك الخاصة. RILOBNX ليست تابعة لشركة روبلوكس أو معتمدة أو مدعومة أو موافق عليها بشكل خاص من قبلها."
    },
    en: {
        title: "Robux Generator - Roblox Tool",
        heroTitle: "Get FREE Robux Now",
        heroSubtitle: ["You can now get Robux safely and quickly.", "Start now and upgrade your account!", "Compatible with all devices."],
        btnDelta: "Delta Executor",
        btnRobux: "Robux Tool",
        howTitle: "How It Works",
        howSubtitle: "Our platform leverages secure proxies and a community-driven library to provide you with resources safely and efficiently.",
        stepNumber1: "1",
        stepTitle1: "Discover",
        stepDesc1: "Browse our extensive library or use advanced search filters to find the exact scripts and tools you need.",
        singleStepDescription1: "Browse our extensive library or use advanced search filters to find the exact scripts and tools you need.", // Add this line if step descriptions are also arrays
        stepNumber2: "2",
        stepTitle2: "Get Script",
        stepDesc2: "Select your desired script, review detailed descriptions, and check community ratings for safety.",
        stepNumber3: "3",
        stepTitle3: "Execute",
        stepDesc3: "Load the script into your preferred executor and enjoy enhanced gameplay. Always follow best practices.",
        navHome: "Home",
        navRobuxTool: "Robux Tool",
        navDeltaExecutor: "Delta Executor",
        // navContact: "Contact" // Removed
        faqTitle: "Frequently Asked Questions",
        faqSubtitle: "Find answers to common questions about our platform, scripts, and safety.",
        faqQ1: "Are the scripts on this platform safe?",
        faqA1: "We strive to ensure the safety of all scripts. Each script undergoes a community review process, and popular scripts are regularly audited. However, always use at your own risk.",
        faqQ2: "How often are new scripts added?",
        faqA2: "Our community is constantly growing, and new scripts are added daily! We encourage users to contribute and share their creations.",
        faqQ3: "Do I need a script executor?",
        faqA3: "Yes, to run most of the scripts found here, you will need a reliable script executor like Delta Executor. You can find more information on our \"Delta Executor\" page.",
        faqQ4: "How to remove executor/script from my account?",
        faqA4: "Scripts are usually temporary and stop running once you close the game or your executor. For executors, simply uninstall the application from your device.",
        footerDescription: "Your premier destination for Roblox scripts, tools, and guides. Join our community and elevate your gaming experience today.",
        copyright: "&copy; RILOBNX 2025. All rights reserved.",
        disclaimer: "Disclaimer: RILOBNX is an independent third-party platform offering scripts and tools for Roblox. Use all resources responsibly and at your own risk. RILOBNX is not affiliated with, endorsed, sponsored, or specifically approved by Roblox Corporation."
    }
};

let currentLang = 'en';
const langToggleBtn = document.getElementById('lang-toggle-btn');
const langIcon = document.getElementById('lang-icon');
const body = document.body;
const typingTextElement = document.getElementById('typing-text');
const diamondTransition = document.getElementById('diamond-transition'); 

let typingTimeoutId = null; 
const stepCards = document.querySelectorAll('.step-card'); 


// =========================================================
// 2. Language Switch Logic
// =========================================================

function applyTranslation(lang) {
    if (typingTimeoutId) {
        clearTimeout(typingTimeoutId);
    }

    document.querySelectorAll('[data-key]').forEach(el => {
        const key = el.getAttribute('data-key');
        const value = translations[lang][key];
        
        // حماية الشعار RILOBNX من التأثر بالترجمة
        if (el.closest('.navbar-brand')) {
            // نتجاهل عنصر .navbar-brand لأنه يحتوي على تنسيق خاص بالاسم RILOBNX
            return;
        } else if (!Array.isArray(value)) { 
             el.textContent = value;
        }
    });

    body.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    body.style.fontFamily = lang === 'ar' ? 'var(--font-cairo)' : 'var(--font-inter)';

    langToggleBtn.classList.toggle('lang-ar', lang === 'ar');
    langToggleBtn.classList.toggle('lang-en', lang === 'en');

    langIcon.textContent = lang === 'ar' ? '🌙' : '🌍';
    langIcon.style.transform = `rotate(${lang === 'en' ? 360 : 0}deg)`;
    
    startTypingEffect(translations[lang].heroSubtitle, typingTextElement);
}

function toggleLanguage() {
    langToggleBtn.disabled = true; 

    diamondTransition.classList.remove('hide');
    diamondTransition.classList.add('active');

    setTimeout(() => {
        currentLang = currentLang === 'ar' ? 'en' : 'ar';
        applyTranslation(currentLang);

        diamondTransition.classList.add('hide');
        
        setTimeout(() => {
            diamondTransition.classList.remove('active', 'hide'); 
            langToggleBtn.disabled = false; 
        }, 500); 

    }, 500); 
}

langToggleBtn.addEventListener('click', toggleLanguage);


// =========================================================
// 3. Typing Effect Logic
// =========================================================

function startTypingEffect(phrases, targetElement) {
    if (typingTimeoutId) {
        clearTimeout(typingTimeoutId);
    }

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpeed = 70; 
    const deletingSpeed = 40;
    const pauseTime = 1500; 

    function type() {
        if (charIndex === 0 && !isDeleting) {
            phraseIndex = (phraseIndex + 1) % phrases.length;
        }

        const currentPhrase = phrases[phraseIndex];
        
        let speed = isDeleting ? deletingSpeed : typingSpeed;

        if (isDeleting) {
            targetElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
        } else {
            targetElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
        }
        
        if (!isDeleting && charIndex === currentPhrase.length + 1) { 
            speed = pauseTime;
            isDeleting = true;
            charIndex = currentPhrase.length; 
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            speed = 500; 
        }

        typingTimeoutId = setTimeout(type, speed); 
    }
    
    targetElement.textContent = '';
    charIndex = 0;
    phraseIndex = 0; 
    isDeleting = false;
    type();
}


// =========================================================
// 4. Interactive Physics Canvas Logic (حركة الخلفية فقط)
// =========================================================

const canvas = document.getElementById('physics-canvas');
const ctx = canvas.getContext('2d');

let mouse = { x: undefined, y: undefined, radius: 100, isDown: false };
const ballColors = [
    'rgba(96, 165, 250, 0.7)',  // blue, slightly transparent
    'rgba(52, 211, 153, 0.7)',  // green, slightly transparent
    'rgba(59, 130, 246, 0.7)',  // primary blue, slightly transparent
    'rgba(16, 185, 129, 0.7)'   // primary green, slightly transparent
]; 

class Ball {
    constructor(x, y, radius, color) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.color = color;
        this.velocity = { x: (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * 2 };
        this.mass = radius * 0.1; 
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        // INCREASED shadow blur for more pronounced glow
        ctx.shadowBlur = 50; 
        // Set shadow color to be the same as ball color for a "lantern" effect
        ctx.shadowColor = this.color.replace(/,\s*\d+\.?\d*\)$/, ', 1)'); // Make shadow fully opaque
        ctx.fill();
    }

    update() {
        if (this.x + this.radius > canvas.width || this.x - this.radius < 0) {
            this.velocity.x = -this.velocity.x;
        }
        if (this.y + this.radius > canvas.height || this.y - this.radius < 0) {
            this.velocity.y = -this.velocity.y;
        }

        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < mouse.radius) {
            const force = (mouse.radius - distance) / mouse.radius; 
            const angle = Math.atan2(dy, dx);
            this.velocity.x += Math.cos(angle) * force * 0.5; 
            this.velocity.y += Math.sin(angle) * force * 0.5;
        }

        this.x += this.velocity.x;
        this.y += this.velocity.y;
        
        this.velocity.x *= 0.99;
        this.velocity.y *= 0.99;

        this.draw();
    }
}

let balls = [];
const BALL_COUNT = 30; // You can adjust this number

function initCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    balls = [];

    for (let i = 0; i < BALL_COUNT; i++) {
        const radius = Math.random() * 15 + 10;
        const x = Math.random() * (canvas.width - radius * 2) + radius;
        const y = Math.random() * (canvas.height - radius * 2) + radius;
        const color = ballColors[Math.floor(Math.random() * ballColors.length)];
        balls.push(new Ball(x, y, radius, color)); // Pass the color with transparency
    }
}

function animate() {
    requestAnimationFrame(animate);
    ctx.clearRect(0, 0, canvas.width, canvas.height); 

    balls.forEach(ball => {
        ball.update();
    });
}

window.addEventListener('resize', initCanvas);

// --- Event Listeners for Interaction ---

window.addEventListener('mousemove', (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;

    // زر اللغة ثابت ولا يتحرك.
    
    // Parallax effect for step cards (حركة المنظر لبطاقات الخطوات)
    stepCards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const cardX = rect.left + rect.width / 2;
        const cardY = rect.top + rect.height / 2;

        const diffX = event.clientX - cardX;
        const diffY = event.clientY - cardY;

        const parallaxStrength = 0.05; 
        
        const moveX = diffX * parallaxStrength;
        const moveY = diffY * parallaxStrength;

        card.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
        card.style.animationPlayState = 'paused'; 
    });
});

window.addEventListener('mouseout', (event) => {
    // Reset step cards to re-enable floatUp animation
    stepCards.forEach(card => {
        card.style.transform = 'translate3d(0, 0, 0)'; 
        card.style.animationPlayState = 'running'; 
    });
});


window.addEventListener('click', (event) => {
    balls.forEach(ball => {
        const dx = ball.x - event.clientX;
        const dy = ball.y - event.clientY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < mouse.radius * 2) { 
            ball.velocity.x += dx / distance * 5; 
            ball.velocity.y += dy / distance * 5;
        }
    });
});
// --- END Event Listeners ---


// =========================================================
// 5. Card Parallax Interaction
// =========================================================
stepCards.forEach(card => {
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translate3d(0, 0, 0)'; 
        card.style.animationPlayState = 'running'; 
    });
});


// =========================================================
// 6. Initial Call & Button Effects
// =========================================================

document.querySelectorAll('.main-btn').forEach(button => {
    button.addEventListener('click', function() {
        if (this.classList.contains('loading')) return;

        this.classList.add('loading');
        setTimeout(() => {
            this.classList.remove('loading');
            alert('Simulation Complete! Ready to redirect to OGAds.');
        }, 2000); 
    });
});


// =========================================================
// 7. FAQ Accordion Logic (جديد)
// =========================================================
document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
        const accordionItem = header.parentElement;
        const accordionContent = header.nextElementSibling;

        // Close all other open accordions
        document.querySelectorAll('.accordion-item.active').forEach(item => {
            if (item !== accordionItem) {
                item.classList.remove('active');
                item.querySelector('.accordion-content').classList.remove('open');
                item.querySelector('.accordion-content').style.maxHeight = 0;
            }
        });

        // Toggle current accordion
        accordionItem.classList.toggle('active');
        accordionContent.classList.toggle('open');

        if (accordionContent.classList.contains('open')) {
            accordionContent.style.maxHeight = accordionContent.scrollHeight + "px";
        } else {
            accordionContent.style.maxHeight = 0;
        }
    });
});


initCanvas();
applyTranslation(currentLang);
animate();