document
    .querySelector(".notes-section.collapsed .section-title")
    .addEventListener("click", function () {
        const section = this.closest(".notes-section");
        section.classList.toggle("collapsed");
    });
