// ==================== Interactive Resume Functions ====================

// Dark Mode Toggle
const toggleThemeBtn = document.getElementById('toggleTheme');
const body = document.body;

toggleThemeBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    // Save preference
    const isDarkMode = body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
    
    // Update button text
    toggleThemeBtn.textContent = isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode';
});

// Load dark mode preference on page load
window.addEventListener('load', () => {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        body.classList.add('dark-mode');
        toggleThemeBtn.textContent = '☀️ Light Mode';
    }
});

// ==================== Section Navigation ====================

const sectionButtons = document.querySelectorAll('[data-section]');
const sections = {
    'about': document.getElementById('about-section'),
    'skills': document.getElementById('skills-section'),
    'goal': document.getElementById('goal-section')
};

sectionButtons.forEach(button => {
    button.addEventListener('click', () => {
        const sectionName = button.getAttribute('data-section');
        const section = sections[sectionName];
        
        if (section) {
            // Remove active class from all buttons
            sectionButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Scroll to section
            section.scrollIntoView({ behavior: 'smooth' });
            
            // Highlight the section
            section.style.animation = 'highlight 1s ease';
        }
    });
});

// Add animation for sections
const style = document.createElement('style');
style.textContent = `
    @keyframes highlight {
        0% { background-color: transparent; }
        50% { background-color: rgba(4, 60, 6, 0.1); }
        100% { background-color: transparent; }
    }
    
    .circle-btn.active {
        background-color: white;
        color: #043c06;
    }
    
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(20px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    .resume-section {
        animation: slideInRight 0.6s ease forwards;
    }
`;
document.head.appendChild(style);

// ==================== PDF Download Function ====================

const magicButton = document.getElementById('magicbutton');
magicButton.addEventListener('click', () => {
    // Using browser's print dialog as PDF export
    const originalText = magicButton.textContent;
    magicButton.textContent = '📄 Preparing...';
    
    setTimeout(() => {
        // Show print dialog which can save as PDF
        window.print();
        magicButton.textContent = originalText;
    }, 500);
});

// ==================== Skill Bars Animation ====================

const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && entry.target.classList.contains('skill-bar')) {
            const skillLevel = entry.target.querySelector('.skill-level');
            if (skillLevel && !skillLevel.classList.contains('animated')) {
                // Re-trigger animation
                const width = skillLevel.style.width;
                skillLevel.style.width = '0';
                skillLevel.classList.add('animated');
                
                setTimeout(() => {
                    skillLevel.style.width = width;
                }, 100);
            }
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-bar').forEach(bar => {
    observer.observe(bar);
});

// ==================== Interactive Profile Image ====================

const profileImg = document.querySelector('.profile-img');
if (profileImg) {
    profileImg.addEventListener('click', () => {
        // Add rotation effect
        profileImg.style.animation = 'spin 0.6s ease';
        
        setTimeout(() => {
            profileImg.style.animation = 'none';
        }, 600);
    });
}

// Add spin animation
const spinStyle = document.createElement('style');
spinStyle.textContent = `
    @keyframes spin {
        0% { transform: rotateY(0deg); }
        50% { transform: rotateY(180deg); }
        100% { transform: rotateY(0deg); }
    }
`;
document.head.appendChild(spinStyle);

// ==================== Section Click Animation ====================

document.querySelectorAll('.resume-section h2').forEach(heading => {
    heading.addEventListener('click', () => {
        // Expand/collapse animation
        const parent = heading.parentElement;
        parent.style.transform = 'scale(1.01)';
        
        setTimeout(() => {
            parent.style.transform = 'scale(1)';
        }, 200);
    });
});

// ==================== Add to Contact Copy Feature ====================

const contactInfo = document.querySelector('.contact-info');
if (contactInfo) {
    const paragraphs = contactInfo.querySelectorAll('p');
    paragraphs.forEach(p => {
        p.style.cursor = 'pointer';
        p.addEventListener('click', function(e) {
            const text = this.textContent;
            
            // Extract just the contact info (remove emoji)
            const contactData = text.replace(/[^a-zA-Z0-9@.\s+\-()]/g, '').trim();
            
            // Copy to clipboard
            navigator.clipboard.writeText(contactData).then(() => {
                // Show feedback
                const originalText = this.textContent;
                this.textContent = '✓ Copied!';
                this.style.color = '#043c06';
                
                setTimeout(() => {
                    this.textContent = originalText;
                    this.style.color = '';
                }, 2000);
            });
        });
    });
}

// ==================== Smooth Scrolling ====================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ==================== Console Message ====================

console.log('👋 Welcome to Adam Alizada Resume!');
console.log('💡 Tip: Try clicking on contact info to copy, or use the dark mode toggle!');
console.log('🖨️ Use Ctrl+P (or Cmd+P on Mac) to download as PDF');

// ==================== Certificate Badges Animation ====================

const certBadges = document.querySelectorAll('.cert-badge');
certBadges.forEach((badge, index) => {
    badge.style.animationDelay = `${index * 0.2}s`;
    
    badge.addEventListener('click', function() {
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = 'bounce 0.6s ease';
        }, 10);
    });
});

// ==================== Social Links Hover Effects ====================

const socialIcons = document.querySelectorAll('.social-icon');
socialIcons.forEach(icon => {
    icon.addEventListener('mouseenter', function() {
        this.style.animation = 'pulse 0.6s ease';
    });
});

// ==================== Enhanced Section Animations ====================

const allSections = document.querySelectorAll('.resume-section');
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateX(0)';
        }
    });
}, { threshold: 0.1 });

allSections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateX(-20px)';
    section.style.transition = 'all 0.6s ease';
    sectionObserver.observe(section);
});

// ==================== Keyboard Shortcuts ====================

document.addEventListener('keydown', (e) => {
    // Press 'D' for dark mode
    if (e.key === 'd' || e.key === 'D') {
        toggleThemeBtn.click();
    }
    
    // Press 'P' for print
    if (e.key === 'p' || e.key === 'P') {
        if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            magicButton.click();
        }
    }
});

// ==================== Mouse Trail Effect ====================

let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// Add subtle parallax effect on hover
document.addEventListener('mouseover', (e) => {
    if (e.target.classList.contains('profile-img')) {
        const offsetX = (mouseX - e.target.getBoundingClientRect().left) / 10;
        const offsetY = (mouseY - e.target.getBoundingClientRect().top) / 10;
        e.target.style.transform = `perspective(1000px) rotateX(${offsetY}deg) rotateY(${offsetX}deg)`;
    }
});

// ==================== Progress Bar Animation ====================

const skillBars = document.querySelectorAll('.skill-bar');
const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const skillLevel = entry.target.querySelector('.skill-level');
            if (skillLevel && !skillLevel.classList.contains('animated')) {
                skillLevel.classList.add('animated');
                const width = skillLevel.style.width;
                skillLevel.style.width = '0';
                
                setTimeout(() => {
                    skillLevel.style.transition = 'width 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                    skillLevel.style.width = width;
                }, 100);
            }
        }
    });
}, { threshold: 0.5 });

skillBars.forEach(bar => progressObserver.observe(bar));

// ==================== Scroll Progress Indicator ====================

const resumePage = document.querySelector('.resume-page');
window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / scrollHeight) * 100;
    
    resumePage.style.borderLeft = `4px solid rgba(4, 60, 6, ${scrollPercent / 100})`;
});

// ==================== Floating Action Buttons ====================

magicButton.addEventListener('mouseover', function() {
    this.style.transform = 'scale(1.1) translateY(-3px)';
    this.style.boxShadow = '0 8px 25px rgba(4, 60, 6, 0.4)';
});

magicButton.addEventListener('mouseout', function() {
    this.style.transform = 'scale(1)';
    this.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
});

toggleThemeBtn.addEventListener('mouseover', function() {
    this.style.transform = 'scale(1.1) rotate(20deg)';
});

toggleThemeBtn.addEventListener('mouseout', function() {
    this.style.transform = 'scale(1) rotate(0deg)';
});