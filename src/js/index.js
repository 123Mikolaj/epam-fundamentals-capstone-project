let currentIndex = 0;
let slideInterval;

function loadCourses() {
    fetch('courses.json')
        .then(response => response.json())
        .then(data => {
            const featuredCourses = data.filter(course => course.featured);

            const sliderContainer = document.querySelector('.slider-container');

            featuredCourses.forEach(course => {
                const slideItem = document.createElement('div');
                slideItem.classList.add('slider-item');

                const link = document.createElement('a');
                link.href = course.url;

                const img = document.createElement('img');
                img.src = course.image;
                img.alt = course.title;

                const caption = document.createElement('div');
                caption.classList.add('slider-caption');
                caption.textContent = course.title;

                link.appendChild(img);
                link.appendChild(caption);

                slideItem.appendChild(link);

                sliderContainer.appendChild(slideItem);
            });

            startAutoSlide();
        })
        .catch(error => console.error('Error loading courses:', error));
}

function changeSlide(direction) {
    const slides = document.querySelectorAll('.slider-item');
    const totalSlides = slides.length;

    currentIndex += direction;

    if (currentIndex < 0) {
        currentIndex = totalSlides - 1;
    } else if (currentIndex >= totalSlides) {
        currentIndex = 0;
    }

    const sliderContainer = document.querySelector('.slider-container');
    sliderContainer.style.transform = `translateX(-${currentIndex * 100}%)`;

    resetAutoSlideTimer();
}

function startAutoSlide() {
    slideInterval = setInterval(() => changeSlide(1), 5000);
}

function resetAutoSlideTimer() {
    clearInterval(slideInterval);
    startAutoSlide();
}

window.onload = loadCourses;