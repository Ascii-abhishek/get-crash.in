const sites = [
  {
    title: "D. El. Ed.",
    mark: "DE",
    url: "https://deled.courses.karplabs.in/",
    status: "Launching first",
    description:
      "Diploma in Elementary Education crash course with simple topic notes, tests, and progress tracking.",
    features: ["Simple notes", "Practice tests", "Progress"],
    live: true,
  },
];

const grid = document.querySelector("#course-grid");

function createCourseCard(site) {
  const card = document.createElement("a");
  card.className = "course-card";
  card.href = site.url;
  card.rel = "noopener";
  card.setAttribute("aria-label", `Open ${site.title}`);

  const features = site.features
    .map((feature) => `<span>${feature}</span>`)
    .join("");

  card.innerHTML = `
    <div class="course-top">
      <span class="course-mark" aria-hidden="true">${site.mark}</span>
      <span class="status ${site.live ? "is-live" : ""}">${site.status}</span>
    </div>
    <div>
      <h3>${site.title}</h3>
      <p>${site.description}</p>
    </div>
    <div class="features" aria-label="Course features">${features}</div>
    <span class="course-link">Visit site <span aria-hidden="true">-&gt;</span></span>
  `;

  return card;
}

if (grid) {
  const fragment = document.createDocumentFragment();
  sites.forEach((site) => fragment.appendChild(createCourseCard(site)));
  grid.appendChild(fragment);
}
