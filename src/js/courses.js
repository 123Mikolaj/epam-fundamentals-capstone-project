let currentPage = 1;
const coursesPerPage = 10;

document.addEventListener('DOMContentLoaded', () => {
    const sortIcon = document.querySelector('.header__sort-icon');
    const filterIcon = document.querySelector('.header__filter-icon');
    const sort = document.querySelector('.header__sort');
    const filter = document.querySelector('.header__filter');

    let coursesData = [];
    let filteredCourses = [];
    let currentSortBy = 'rating';
    let searchQuery = '';

    function renderCourses() {
        const courseContainer = document.getElementById('courses');
        courseContainer.innerHTML = '';

        const startIndex = (currentPage - 1) * coursesPerPage;
        const endIndex = startIndex + coursesPerPage;
        const paginatedCourses = filteredCourses.slice(startIndex, endIndex);

        paginatedCourses.forEach(course => {
            const stars = renderStars(course.rating);
            const difficulty = course.difficulty ? `<div class="content__item-difficulty">(${course.difficulty})</div>` : '';
            const html = `
        <div class="content__item" data-url="${course.url}">
            <div class="content__item-picture">
                <img class="content__item-img" src="${course.image}" alt="Course Picture" style="width: 200px; height: 200px;">
            </div>
            <div class="content__item-description">
                <h2 class="content__item-header">${course.title} ${difficulty}</h2>
                <p class="content__item-paragraph">${course.description}</p>
                <a class="content__item-author" href="#">${course.author}</a>
                <div class="content__item-rating">
                    <span class="rating__stars">${stars}</span>
                    <span class="rating__value">${course.rating}</span>
                </div>
            </div>
        </div>`;

            courseContainer.insertAdjacentHTML('beforeend', html);

            // Add click event to each course to navigate to its URL
            const courseElement = courseContainer.querySelector(`[data-url="${course.url}"]`);
            courseElement.addEventListener('click', () => {
                window.location.href = course.url;
            });
        });

        renderPagination();
    }

    function renderStars(rating) {
        const fullStars = Math.floor(rating);
        const halfStar = rating % 1 >= 0.5;
        let stars = '';

        for (let i = 0; i < fullStars; i++) {
            stars += '<i class="fa-solid fa-star"></i>';
        }

        if (halfStar) {
            stars += '<i class="fa-solid fa-star-half-stroke"></i>';
        }

        while (stars.split('<i').length - 1 < 5) {
            stars += '<i class="fa-regular fa-star"></i>';
        }

        return stars;
    }

    sortIcon.addEventListener('click', () => {
        sort.classList.toggle('show');
    });

    filterIcon.addEventListener('click', () => {
        filter.classList.toggle('show');
    });

    document.addEventListener('click', (e) => {
        if (!sort.contains(e.target)) {
            sort.classList.remove('show');
        }
        if (!filter.contains(e.target)) {
            filter.classList.remove('show');
        }
    });

    const sortOptions = document.querySelectorAll('.header__sort-dropdown li');
    sortOptions.forEach(option => {
        option.addEventListener('click', () => {
            const sortBy = option.dataset.sort;
            console.log('Sort by:', sortBy);
            sort.classList.remove('show');
            currentSortBy = sortBy;

            sortAndFilterCourses();
        });
    });

    const difficultyOptions = document.querySelectorAll('.filter-option input');
    difficultyOptions.forEach(option => {
        option.addEventListener('change', () => {
            sortAndFilterCourses();
        });
    });

    const searchInput = document.getElementById('search');
    searchInput.addEventListener('input', () => {
        searchQuery = searchInput.value.toLowerCase();
        sortAndFilterCourses();
    });

    fetch('courses.json')
        .then(response => response.json())
        .then(data => {
            coursesData = data;
            sortAndFilterCourses();
        })
        .catch(error => console.error('Error loading JSON:', error));

    function filterCourses(courses, difficulties) {
        if (difficulties.length === 0) return courses;
        return courses.filter(course => difficulties.includes(course.difficulty));
    }

    function searchCourses(courses, query) {
        if (!query) return courses;
        return courses.filter(course => course.title.toLowerCase().includes(query));
    }

    function sortCourses(courses, sortBy) {
        if (sortBy === 'name') {
            return courses.sort((a, b) => a.title.localeCompare(b.title));
        } else if (sortBy === 'rating') {
            return courses.sort((a, b) => b.rating - a.rating);
        }
        return courses;
    }

    function sortAndFilterCourses() {
        const selectedDifficulties = getSelectedDifficulties();
        let filteredData = filterCourses(coursesData, selectedDifficulties);

        filteredData = searchCourses(filteredData, searchQuery);
        filteredCourses = sortCourses(filteredData, currentSortBy);

        currentPage = 1;

        renderCourses();
    }

    function renderPagination() {
        const paginationContainer = document.getElementById('pagination');
        paginationContainer.innerHTML = '';

        const totalPages = Math.ceil(filteredCourses.length / coursesPerPage);

        for (let i = 1; i <= totalPages; i++) {
            const pageButton = document.createElement('button');
            pageButton.textContent = i;
            pageButton.classList.add('pagination__button');

            if (i === currentPage) {
                pageButton.classList.add('active');
            }

            pageButton.addEventListener('click', () => {
                currentPage = i;
                renderCourses();
            });

            paginationContainer.appendChild(pageButton);
        }
    }

    function getSelectedDifficulties() {
        const selectedDifficulties = [];
        document.querySelectorAll('.filter-option input:checked').forEach(input => {
            selectedDifficulties.push(input.value);
        });
        return selectedDifficulties;
    }
});
