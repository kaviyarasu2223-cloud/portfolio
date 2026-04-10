/**
 * script.js - Interactive Developer Portfolio
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. Theme Toggle (Dark/Light Mode)
       ========================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    
    // Check for saved user preference, if any, on load of the website
    const currentTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);

    // Update GitHub Stats theme based on current theme
    updateGithubStatsTheme(currentTheme);

    themeToggleBtn.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        let newTheme = theme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        updateThemeIcon(newTheme);
        updateGithubStatsTheme(newTheme);
    });

    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        } else {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
    }

    function updateGithubStatsTheme(theme) {
        const ghStatsImg1 = document.getElementById('gh-stats-img-1');
        const ghStatsImg2 = document.getElementById('gh-stats-img-2');
        
        if (!ghStatsImg1 || !ghStatsImg2) return;

        let bgColor = theme === 'dark' ? '0a192f' : 'f8fafc';
        let textColor = theme === 'dark' ? '8892b0' : '475569';
        let titleColor = theme === 'dark' ? '64ffda' : '3b82f6';
        let iconColor = theme === 'dark' ? '64ffda' : '3b82f6';

        ghStatsImg1.src = `https://github-readme-stats.vercel.app/api?username=torvalds&show_icons=true&theme=react&hide_border=true&bg_color=${bgColor}&title_color=${titleColor}&text_color=${textColor}&icon_color=${iconColor}`;
        ghStatsImg2.src = `https://github-readme-stats.vercel.app/api/top-langs/?username=torvalds&layout=compact&theme=react&hide_border=true&bg_color=${bgColor}&title_color=${titleColor}&text_color=${textColor}`;
    }

    /* ==========================================================================
       2. Mobile Navigation / Hamburger Menu
       ========================================================================== */
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when clicking a link
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    /* ==========================================================================
       3. Sticky Navbar & Scroll Behavior
       ========================================================================== */
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll <= 0) {
            header.classList.remove('scroll-up');
            header.classList.remove('scrolled');
            return;
        }
        
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        }

        if (currentScroll > lastScroll && !header.classList.contains('scroll-down')) {
            // Scroll Down
            header.classList.remove('scroll-up');
            header.classList.add('scroll-down');
        } else if (currentScroll < lastScroll && header.classList.contains('scroll-down')) {
            // Scroll Up
            header.classList.remove('scroll-down');
            header.classList.add('scroll-up');
        }
        
        lastScroll = currentScroll;
    });

    /* ==========================================================================
       4. Typing Effect (Hero Section)
       ========================================================================== */
    const typedTextSpan = document.getElementById("typed-text");
    const cursorSpan = document.querySelector(".cursor");

    const textArray = [
        "interactive apps.", 
        "performant websites.", 
        "digital experiences.",
        "accessible products."
    ];
    
    const typingDelay = 100;
    const erasingDelay = 50;
    const newTextDelay = 2000;
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (!typedTextSpan) return;
        if (charIndex < textArray[textArrayIndex].length) {
            if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingDelay);
        } else {
            cursorSpan.classList.remove("typing");
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (!typedTextSpan) return;
        if (charIndex > 0) {
            if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingDelay);
        } else {
            cursorSpan.classList.remove("typing");
            textArrayIndex++;
            if(textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingDelay + 1100);
        }
    }

    if(textArray.length) setTimeout(type, newTextDelay + 250);

    /* ==========================================================================
       5. Scroll Animations (Intersection Observer)
       ========================================================================== */
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                
                // Animate skill bars if it's the skills section
                if(entry.target.classList.contains('skills')) {
                    const skillBars = entry.target.querySelectorAll('.skill-bar-fill');
                    skillBars.forEach(bar => {
                        bar.style.width = bar.getAttribute('data-width');
                    });
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));

    /* ==========================================================================
       6. EmailJS Integration for Contact Form
       ========================================================================== */
    // IMPORTANT: To make this work, replace these with your actual EmailJS credentials
    // You can sign up for free at https://www.emailjs.com/
    
    const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY_HERE";
    const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID_HERE";
    const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID_HERE";
    
    try {
        emailjs.init(EMAILJS_PUBLIC_KEY);
    } catch(err) {
        console.warn("EmailJS init failed. You need to configure your Public Key.");
    }

    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if(contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            const submitBtn = document.querySelector('.btn-submit');
            const originalBtnText = submitBtn.innerHTML;
            
            // Show loading state
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;

            // Generate a five digit number for the contact_number variable
            this.contact_number = Math.random() * 100000 | 0;
            
            // If the public key is still the placeholder, we'll just simulate a success 
            // after a delay for demonstration purposes.
            if (EMAILJS_PUBLIC_KEY === "YOUR_PUBLIC_KEY_HERE") {
                console.log("Mocking email send since actual keys are not provided!");
                console.log("Form Data:", {
                    name: this.user_name.value,
                    email: this.user_email.value,
                    subject: this.subject.value,
                    message: this.message.value
                });
                
                setTimeout(() => {
                    formStatus.textContent = "Demo: Message sent successfully! (Configure EmailJS for real emails)";
                    formStatus.className = "form-status status-success";
                    submitBtn.innerHTML = originalBtnText;
                    submitBtn.disabled = false;
                    contactForm.reset();
                    
                    setTimeout(() => formStatus.textContent = "", 5000);
                }, 1500);
                return;
            }

            // Real EmailJS submission
            emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, this)
                .then(function() {
                    console.log('SUCCESS!');
                    formStatus.textContent = "Message sent successfully! I'll get back to you soon.";
                    formStatus.className = "form-status status-success";
                    contactForm.reset();
                }, function(error) {
                    console.log('FAILED...', error);
                    formStatus.textContent = "Failed to send the message. Please try again later.";
                    formStatus.className = "form-status status-error";
                })
                .finally(function() {
                    submitBtn.innerHTML = originalBtnText;
                    submitBtn.disabled = false;
                    setTimeout(() => formStatus.textContent = "", 5000);
                });
        });
    }
});
