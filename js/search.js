const sitePages = [
  { title: "Home — KHATAM", desc: "Collections, hero slider & corporate highlights", url: "index.html", keywords: "home index pasabumi pangku pendeng pesatiga tanun heritage" },
  { title: "About Us — KHATAM", desc: "Our heritage, story, vision & mission", url: "about.html", keywords: "about us heritage story vision mission history sustainability" },
  { title: "Store Locations — KHATAM", desc: "16 official boutiques across Malaysia", url: "stores.html", keywords: "store locations boutique kedai cawangan selangor kl johor penang" },
  { title: "Career — Join Us!", desc: "Perks, benefits & open roles at KHATAM", url: "career.html", keywords: "career job kerja join us perks benefits teamwork" },
  { title: "KHATAM Experience", desc: "After-sales care, warranty, alterations & pickup", url: "experience.html", keywords: "experience warranty alterations exchange pickup eco ardence larkin putrajaya" },
  { title: "Contact Us — KHATAM", desc: "HQ address, phone, email & inquiry form", url: "contact.html", keywords: "contact us hq shah alam phone email complaints bulk corporate" }
];

function globalSearch() {
  const input = document.getElementById('searchInput');
  const resultsBox = document.getElementById('searchResults');
  if (!input || !resultsBox) return;

  const query = input.value.toLowerCase().trim();

  if (!query) {
    resultsBox.innerHTML = '';
    resultsBox.classList.add('hidden');
    return;
  }

  const matches = sitePages.filter(page =>
    page.title.toLowerCase().includes(query) ||
    page.desc.toLowerCase().includes(query) ||
    page.keywords.toLowerCase().includes(query)
  );

  if (matches.length === 0) {
    resultsBox.innerHTML = `<div class="search-empty">No results found for "${query}"</div>`;
  } else {
    resultsBox.innerHTML = matches.map(page => `
      <a href="${page.url}" class="search-result-item">
        <strong>${page.title}</strong>
        <span>${page.desc}</span>
      </a>
    `).join('');
  }
  resultsBox.classList.remove('hidden');
}