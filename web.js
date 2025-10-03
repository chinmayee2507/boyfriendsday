// Pause all Spotify iframes by reloading them
document.getElementById('pauseAllBtn').addEventListener('click', () => {
    const iframes = document.querySelectorAll('.songs-container iframe');
    iframes.forEach(iframe => {
        const src = iframe.src;
        iframe.src = src; // reload stops the playing
    });
});

// Carousel
const track = document.querySelector('.carousel-track');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let index = 0;

nextBtn.addEventListener('click', () => {
    index = (index + 1) % track.children.length;
    track.style.transform = `translateX(-${index * 600}px)`;
    track.style.transition = 'transform 0.5s ease';
});

prevBtn.addEventListener('click', () => {
    index = (index - 1 + track.children.length) % track.children.length;
    track.style.transform = `translateX(-${index * 600}px)`;
    track.style.transition = 'transform 0.5s ease';
});
