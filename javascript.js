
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

document.querySelector('.main-btn').addEventListener('click', function () {
    alert('Navigating to Projects Section!');
});


const menuToggle = document.createElement('div');
menuToggle.innerHTML = '☰';
menuToggle.style.cssText = `
    display: none; 
    font-size: 2rem; 
    cursor: pointer; 
    color: #2A3663;
`;

const nav = document.querySelector('.navigation');
header.insertBefore(menuToggle, nav);

menuToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
});

