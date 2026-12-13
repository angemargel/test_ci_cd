const sections = [...document.querySelectorAll(".lesson-section")];
const links = [...document.querySelectorAll(".course-link")];
const previousButton = document.getElementById("previous-button");
const nextButton = document.getElementById("next-button");
const progressLabel = document.getElementById("progress-label");
const progressBar = document.getElementById("progress-bar");

let currentSection = 0;

function showSection(index) {
    currentSection = Math.max(0, Math.min(index, sections.length - 1));

    sections.forEach((section, sectionIndex) => {
        section.classList.toggle("active", sectionIndex === currentSection);
    });

    links.forEach((link, linkIndex) => {
        link.classList.toggle("active", linkIndex === currentSection);
    });

    previousButton.disabled = currentSection === 0;
    nextButton.disabled = currentSection === sections.length - 1;
    progressLabel.textContent = `${currentSection + 1} / ${sections.length}`;
    progressBar.style.width =
        `${((currentSection + 1) / sections.length) * 100}%`;
}

links.forEach((link) => {
    link.addEventListener("click", () => {
        showSection(Number(link.dataset.section));
    });
});

previousButton.addEventListener("click", () => {
    showSection(currentSection - 1);
});

nextButton.addEventListener("click", () => {
    showSection(currentSection + 1);
});

document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
        showSection(currentSection - 1);
    }

    if (event.key === "ArrowRight") {
        showSection(currentSection + 1);
    }
});

showSection(0);
