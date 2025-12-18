
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function highlightNav() {
    let scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightNav);


const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.project-card, .about-content, .cta-content');

    animatedElements.forEach(el => {
        el.setAttribute('data-aos', 'fade-up');
        observer.observe(el);
    });
});


const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
        header.style.backgroundColor = 'rgba(0, 0, 0, 0.98)';
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
    } else {
        header.style.backgroundColor = 'rgba(0, 0, 0, 0.95)';
        header.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});


window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const codeSymbols = document.querySelectorAll('.code-symbol');

    codeSymbols.forEach((symbol, index) => {
        const speed = (index % 2 === 0) ? 0.5 : -0.5;
        symbol.style.transform = `translateY(${scrolled * speed * 0.1}px)`;
    });
});




const projectsData = [
    {
        id: 0, images: [
            "images/shoewebsite.png",
            "images/shoewebsite2.png"]
    },
    {
        id: 1, images: [
            "images/phone-apple-loading.png",
            "images/phone-lock-screen.png",
            "images/phone-facebook-login.png",
            "images/phone-google-browser.png",
            "images/phone-settings.png"
        ]
    },
    {
        id: 2, images: [
            "images/mylifecare-loading.png",
            "images/mylifecare-login.png",
            "images/mylifecare-signup.png",
            "images/mylifecare-welcome.png",
            "images/mylifecare-dashboard.png"
        ]
    },
    {
        id: 3, images: [
            "images/java-code-1.png",
            "images/java-code-2.png",
            "images/java-code-3.png",
            "images/java-code-5.png",
            "images/java-code-6.png",
            "images/java-code-7.png",
            "images/java-code-8.png",
            "images/java-code-9.png",
            "images/java-code-10.png"
        ]
    },
    {
        id: 4, images: [
            "images/ubuntu-1.png",
            "images/ubuntu-2.png",
            "images/ubuntu-3.png"
        ]
    },
    { id: 5, image: "images/project6.png" }
];

let currentProjectIndex = 0;
let currentImageIndex = 0;

function openProjectModal(projectId) {
    currentProjectIndex = projectId;
    currentImageIndex = 0;
    const project = projectsData[projectId];
    const modal = document.getElementById('projectModal');

    const imageUrl = project.images ? project.images[0] : project.image;
    document.getElementById('modalImage').src = imageUrl;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function changeProject(direction) {
    const project = projectsData[currentProjectIndex];
    if (project.images && project.images.length > 1) {
        currentImageIndex += direction;

        if (currentImageIndex < 0) {
            currentImageIndex = project.images.length - 1;
        } else if (currentImageIndex >= project.images.length) {
            currentImageIndex = 0;
        }

        document.getElementById('modalImage').src = project.images[currentImageIndex];
    } else {
        currentProjectIndex += direction;
        currentImageIndex = 0;
        if (currentProjectIndex < 0) {
            currentProjectIndex = projectsData.length - 1;
        } else if (currentProjectIndex >= projectsData.length) {
            currentProjectIndex = 0;
        }

        const newProject = projectsData[currentProjectIndex];
        const imageUrl = newProject.images ? newProject.images[0] : newProject.image;
        document.getElementById('modalImage').src = imageUrl;
    }
}

function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

document.getElementById('projectModal').addEventListener('click', function (e) {
    if (e.target === this) {
        closeProjectModal();
    }
});

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        closeProjectModal();
    }
});

const heroName = document.querySelector('.hero-name');
const textOptions = ['ASHER SALDINO', 'WEB DESIGNER'];
let currentTextIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 150;

function typewriterEffect() {
    const currentText = textOptions[currentTextIndex];

    if (isDeleting) {
        heroName.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        heroName.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = typingSpeed;

    if (isDeleting) {
        speed = 75;
    }


    if (!isDeleting && charIndex === currentText.length) {
        speed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        currentTextIndex = (currentTextIndex + 1) % textOptions.length;
        speed = 500;
    }

    setTimeout(typewriterEffect, speed);
}

// Start the typewriter effect
typewriterEffect();


const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Here you would typically send the data to a server
        // For now, we'll just log it and show a success message
        console.log('Form Submitted:', { name, email, message });

        alert('Thank you for your message! I will get back to you soon.');
        contactForm.reset();
    });
}
