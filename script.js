// Scroll Animations con Intersection Observer
const scrollElements = document.querySelectorAll('.animate-on-scroll');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('visible');
        }
    });
},{threshold:0.2});

scrollElements.forEach(el => observer.observe(el));

// Ripple Effect for buttons
const rippleBtns = document.querySelectorAll('.btn-ripple');
rippleBtns.forEach(btn => {
    btn.addEventListener('click', e => {
        const circle = document.createElement('span');
        circle.classList.add('ripple-circle');
        btn.appendChild(circle);
        const rect = btn.getBoundingClientRect();
        circle.style.left = `${e.clientX - rect.left}px`;
        circle.style.top = `${e.clientY - rect.top}px`;
        setTimeout(()=>circle.remove(),600);
    });
});
