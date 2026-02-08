const reviews = [
    { id: 1, name: "Alex Rivera", job: "Software Engineer", img: "https://i.pravatar.cc/150?u=11", text: "The cleanest interface I've used in years. Highly recommended for dev teams who care about speed." },
    { id: 2, name: "Sarah Chen", job: "UI Designer", img: "https://i.pravatar.cc/150?u=22", text: "Attention to detail here is incredible. The UX flow is butter smooth and the color palette is spot on." },
    { id: 3, name: "Marcus Thorne", job: "Product Manager", img: "https://i.pravatar.cc/150?u=33", text: "Helped our team increase productivity by 40% in the first month alone. A total game changer." },
    { id: 4, name: "Elena Rodriguez", job: "Marketing Director", img: "https://i.pravatar.cc/150?u=44", text: "The analytics dashboard provides insights we couldn't find anywhere else. Simple yet powerful." },
    { id: 5, name: "David Kim", job: "Data Scientist", img: "https://i.pravatar.cc/150?u=55", text: "Robust API and great documentation. Integration was a total breeze for our backend developers." },
    { id: 6, name: "Jessica Wu", job: "Freelancer", img: "https://i.pravatar.cc/150?u=66", text: "Finally an app that understands what independent creators actually need. The pricing is also very fair." },
    { id: 7, name: "Tom Baker", job: "Project Lead", img: "https://i.pravatar.cc/150?u=77", text: "Customer support is top-notch. They responded to my technical query in less than ten minutes." },
    { id: 8, name: "Aisha Khan", job: "Content Strategist", img: "https://i.pravatar.cc/150?u=88", text: "The collaboration features are essential for remote teams. It feels like we're in the same room." },
    { id: 9, name: "Leo Vance", job: "CTO", img: "https://i.pravatar.cc/150?u=99", text: "Security and scalability were our main concerns; this platform passed every single stress test." },
    { id: 10, name: "Grace Hopper", job: "Systems Architect", img: "https://i.pravatar.cc/150?u=100", text: "A masterpiece of modern web engineering. The performance is consistently lightning fast." }
];

let currentIndex = 0;

// Element Selectors
const img = document.getElementById('person-img');
const author = document.getElementById('author');
const job = document.getElementById('job');
const info = document.getElementById('info');
const dotsContainer = document.getElementById('dots');
const nextBtn = document.querySelector('.next-btn');
const prevBtn = document.querySelector('.prev-btn');
const shuffleBtn = document.querySelector('.shuffle-btn');

// Initialize Dots
function createDots() {
    reviews.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        // Make dots clickable too!
        dot.addEventListener('click', () => {
            currentIndex = index;
            updateUI();
        });
        dotsContainer.appendChild(dot);
    });
}

// Update UI Function
function updateUI() {
    const item = reviews[currentIndex];

    // Smooth transition effect
    img.style.opacity = 0;
    setTimeout(() => {
        img.src = item.img;
        author.textContent = item.name;
        job.textContent = item.job;
        info.textContent = item.text;
        img.style.opacity = 1;
    }, 150);

    // Update dots
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentIndex);
    });
}

// Event Listeners
nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % reviews.length;
    updateUI();
});

prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    updateUI();
});

shuffleBtn.addEventListener('click', () => {
    let newIndex;
    do {
        newIndex = Math.floor(Math.random() * reviews.length);
    } while (newIndex === currentIndex); // Ensure we don't pick the same one

    currentIndex = newIndex;
    updateUI();
});

// Run on Startup
createDots();
updateUI();