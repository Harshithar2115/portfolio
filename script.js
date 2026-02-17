const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = entry.target.dataset.animation || 'slideInUp 0.8s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);


document.addEventListener('DOMContentLoaded', () => {
    
    document.querySelectorAll('.about, .skills, .projects, .experience, .activities, .contact').forEach(section => {
        section.style.opacity = '0';
        observer.observe(section);
    });

    document.querySelectorAll('.project-card, .activity-card, .skill-category').forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
});

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });


    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}


document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        hamburger?.classList.remove('active');
        navMenu?.classList.remove('active');
    }
});


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


const skillBars = document.querySelectorAll('.skill-bar');

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const skillProgress = entry.target.querySelector('.skill-progress');
            const width = skillProgress.style.width;
            skillProgress.style.width = '0';
            
            setTimeout(() => {
                skillProgress.style.transition = 'width 2s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                skillProgress.style.width = width;
            }, 100);
            
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

skillBars.forEach(bar => {
    skillObserver.observe(bar);
});


const navbar = document.querySelector('.navbar');
let lastScrollTop = 0;
const navHeight = navbar?.offsetHeight || 70;

window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;

    if (scrollTop > navHeight) {
        navbar?.style.boxShadow = '0 8px 32px rgba(212, 175, 55, 0.2)';
        navbar?.style.backdropFilter = 'blur(20px)';
    } else {
        navbar?.style.boxShadow = '0 8px 32px rgba(212, 175, 55, 0.1)';
        navbar?.style.backdropFilter = 'blur(10px)';
    }

    lastScrollTop = scrollTop;
});


window.addEventListener('scroll', () => {
    let current = '';
    
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = '#d4af37';
            link.style.textShadow = '0 0 20px rgba(212, 175, 55, 0.8)';
        } else {
            link.style.color = '#e0e0e0';
            link.style.textShadow = 'none';
        }
    });
});


function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 20px 30px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #d4af37 0%, #e8c547 100%)' : 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)'};
        color: ${type === 'success' ? '#000' : '#fff'};
        border-radius: 8px;
        font-weight: 600;
        z-index: 1000;
        animation: slideInRight 0.4s ease-out;
        box-shadow: 0 10px 30px rgba(212, 175, 55, 0.3);
        max-width: 90vw;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.4s ease-out forwards';
        setTimeout(() => {
            notification.remove();
        }, 400);
    }, 3000);
}


const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }

    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(styleSheet);


const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.zIndex = '10';
    });

    card.addEventListener('mouseleave', function() {
        this.style.zIndex = '1';
    });
});

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const hero = document.querySelector('.hero');
    
    if (hero) {
        const parallaxElements = hero.querySelectorAll('.element');
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            element.style.transform = `translateY(${scrollY * speed}px)`;
        });
    }
});


function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';
    
    const type = () => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    };
    
    type();
}


const activityCards = document.querySelectorAll('.activity-card');
let cardIndex = 0;

const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = `slideInUp 0.6s ease-out ${cardIndex * 0.1}s forwards`;
            entry.target.style.opacity = '0';
            cardIndex++;
        }
    });
}, { threshold: 0.1 });

activityCards.forEach(card => {
    cardObserver.observe(card);
});


const scrollTopButton = document.createElement('button');
scrollTopButton.innerHTML = '↑';
scrollTopButton.className = 'scroll-to-top';
scrollTopButton.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #d4af37 0%, #e8c547 100%);
    color: #000;
    border: none;
    border-radius: 50%;
    font-size: 24px;
    font-weight: 900;
    cursor: pointer;
    display: none;
    z-index: 99;
    transition: all 0.3s ease;
    box-shadow: 0 5px 20px rgba(212, 175, 55, 0.4);
`;

document.body.appendChild(scrollTopButton);

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopButton.style.display = 'flex';
        scrollTopButton.style.alignItems = 'center';
        scrollTopButton.style.justifyContent = 'center';
    } else {
        scrollTopButton.style.display = 'none';
    }
});

scrollTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

scrollTopButton.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-5px)';
    this.style.boxShadow = '0 10px 30px rgba(212, 175, 55, 0.6)';
});

scrollTopButton.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
    this.style.boxShadow = '0 5px 20px rgba(212, 175, 55, 0.4)';
});


window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});


document.addEventListener('mousemove', (e) => {
    const x = e.clientX;
    const y = e.clientY;

});


const style = document.createElement('style');
style.innerHTML = `
    ::selection {
        background: linear-gradient(135deg, #d4af37 0%, #e8c547 100%);
        color: #000;
    }

    ::-webkit-scrollbar {
        width: 10px;
    }

    ::-webkit-scrollbar-track {
        background: rgba(26, 31, 58, 0.5);
    }

    ::-webkit-scrollbar-thumb {
        background: linear-gradient(180deg, #d4af37 0%, #e8c547 100%);
        border-radius: 10px;
    }

    ::-webkit-scrollbar-thumb:hover {
        background: linear-gradient(180deg, #e8c547 0%, #d4af37 100%);
    }
`;
document.head.appendChild(style);


document.documentElement.style.opacity = '1';
