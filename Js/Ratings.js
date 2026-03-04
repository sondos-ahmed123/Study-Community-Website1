
document.querySelectorAll(".rating").forEach(rating => {

    
    for (let i = 1; i <= 5; i++) {
        const star = document.createElementNS("http://www.w3.org/2000/svg", "svg");

        star.setAttribute("data-value", i);
        star.setAttribute("fill", "currentColor");
        star.classList.add("star", "w-6", "h-6", "cursor-pointer", "text-gray-300");

        star.innerHTML = `<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.955a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.448a1 1 0 00-.364 1.118l1.287 3.955c.3.921-.755 1.688-1.538 1.118l-3.368-2.448a1 1 0 00-1.176 0l-3.368 2.448c-.783.57-1.838-.197-1.538-1.118l1.287-3.955a1 1 0 00-.364-1.118L2.073 9.382c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.276-3.955z"/>`;

        rating.appendChild(star);
    }

    const stars = rating.querySelectorAll(".star");

    stars.forEach(star => {
        star.addEventListener("click", function () {
            const value = this.getAttribute("data-value");

            stars.forEach(s => s.classList.remove("text-yellow-400"));
            for (let i = 0; i < value; i++) {
                stars[i].classList.add("text-yellow-400");
            }

            console.log("Course:", rating.dataset.course, "Rating:", value);
        });
    });

});
