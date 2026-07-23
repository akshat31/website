const websites = [
  {
    title: "HAES BASIC",
    description: "HAES DEMO FOR BASIC",
    icon: "🌐",
    url: "https://www.akshatsoni.tech/haes-01/"
  },
  {
    title: "HAES BASIC 2",
    description: "NEW DEMO FOR BASIC",
    icon: "💼",
    url: "https://www.akshatsoni.tech/haes-02/"
  },
  {
    title: "HAES BEGINNER",
    description: "HAES DEMO FOR BEGINNER",
    icon: "🛒",
    url: "https://www.akshatsoni.tech/haes-03/"
  },
  {
    title: "Project Four",
    description: "HAES DEMO FOR MODERN",
    icon: "📊",
    url: "https://www.akshatsoni.tech/haes-04/"
  },
  {
    title: "Project Five",
    description: "HAES DEMO NEW FOR MODERN",
    icon: "🤖",
    url: "https://www.akshatsoni.tech/haes-05/"
  },
  {
    title: "Project Six",
    description: "Mobile App",
    icon: "📱",
    url: "https://example.com"
  }
];

const grid = document.getElementById("grid");

function renderCards(data) {
  grid.innerHTML = "";

  data.forEach((site, idx) => {
    grid.innerHTML += `
      <a class="card" href="${site.url}" target="_blank">
        <h3>${site.title}</h3>
        <p>${site.description}</p>
        <span class="visit">
          Visit →
        </span>
      </a>
    `;
  });
}

renderCards(websites);

const search = document.getElementById("search");

search.addEventListener("input", () => {

  const value = search.value.toLowerCase();

  const filtered = websites.filter(site =>
      site.title.toLowerCase().includes(value) ||
      site.description.toLowerCase().includes(value)
  );

  renderCards(filtered);

});