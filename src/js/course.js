document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    if (!id) {
        document.getElementById('course-details').innerHTML = '<p>No course ID provided.</p>';
        return;
    }

    fetch('courses.json')
        .then(response => response.json())
        .then(courses => {
            const course = courses.find(c => c.url.endsWith(`id=${id}`));
            if (course) {
                renderCourseDetails(course);
            } else {
                document.getElementById('course-details').innerHTML = '<p>Course not found.</p>';
            }
        })
        .catch(err => {
            console.error(err);
            document.getElementById('course-details').innerHTML = '<p>Error loading course data.</p>';
        });
});

function renderCourseDetails(course) {
    const container = document.getElementById('course-details');
    container.innerHTML = `
    <div class="course__item">
      <img class="course__img" src="${course.image}" alt="${course.title}" style="width: 300px; height: 300px; object-fit: cover;">
      <h2 class="course__title">${course.title}</h2>
      <p class="course__description">${course.description}</p>
      <p class="course__author">By ${course.author}</p>
      <div class="course__rating">Rating: ${course.rating}</div>
      <button class="course__enroll-button">Enroll Now</button>
    </div>
  `;

    document.querySelector('.course__enroll-button').addEventListener('click', () => {
        alert(`You enrolled in: ${course.title}`);
    });
}