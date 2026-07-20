const websites = [
  {
    title: "HAES BASIC",
    description: "Modern Landing Page",
    icon: "🌐",
    url: "https://www.akshatsoni.tech/haes-01/"
  },
  {
    title: "Project Two",
    description: "Portfolio Website",
    icon: "💼",
    url: "https://example.com"
  },
  {
    title: "Project Three",
    description: "E-Commerce Store",
    icon: "🛒",
    url: "https://example.com"
  },
  {
    title: "Project Four",
    description: "Dashboard UI",
    icon: "📊",
    url: "https://example.com"
  },
  {
    title: "Project Five",
    description: "AI Application",
    icon: "🤖",
    url: "https://example.com"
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

  data.forEach(site => {
    grid.innerHTML += `
      <a class="card" href="${site.url}" target="_blank">
        <div class="icon">${site.icon}</div>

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