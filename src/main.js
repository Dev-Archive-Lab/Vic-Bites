import './style.css'

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    document.querySelector(targetId).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Mobile Menu Toggle
const menuToggle = document.querySelector('.mobile-menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    // Simple toggle for now, in a real app we'd animate this
    const isVisible = mainNav.style.display === 'block';
    if (isVisible) {
      mainNav.style.display = 'none';
      menuToggle.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
      `;
    } else {
      mainNav.style.display = 'block';
      mainNav.style.background = 'rgba(10,10,10,0.95)';
      mainNav.style.position = 'absolute';
      mainNav.style.top = '100%';
      mainNav.style.left = '0';
      mainNav.style.width = '100%';
      mainNav.style.padding = '20px';
      mainNav.style.textAlign = 'center';
      
      const ul = mainNav.querySelector('ul');
      ul.style.flexDirection = 'column';
      
      menuToggle.innerHTML = '✕';
      menuToggle.style.color = 'white';
      menuToggle.style.fontSize = '24px';
    }
  });
}

console.log('Vic Bites website loaded successfully!');
