/* Broker — Browse Listings: filtering, sorting, URL sync */

function propertyCardHTML(p) {
  return `
    <a href="listing-detail.html?id=${p.id}" class="property-card">
      <div class="property-media">
        <img src="${p.images[0]}" alt="${p.title}" loading="lazy">
        <span class="tag ${p.purpose}">${PURPOSE_LABELS[p.purpose]}</span>
        ${p.featured ? '<span class="tag-featured">Featured</span>' : ''}
      </div>
      <div class="property-body">
        <div class="property-price">${formatPrice(p)}</div>
        <div class="property-title">${p.title}</div>
        <div class="property-location">📍 ${p.location}, ${p.district}</div>
        <div class="property-meta">
          ${p.beds ? `<span>🛏 ${p.beds} Beds</span>` : ''}
          ${p.baths ? `<span>🛁 ${p.baths} Baths</span>` : ''}
          <span>📐 ${p.size} ${p.sizeUnit}</span>
        </div>
      </div>
    </a>`;
}

const params = new URLSearchParams(window.location.search);
const state = {
  purpose: params.get('purpose') || 'any',
  type: params.get('type') || 'any',
  location: params.get('q') || params.get('location') || '',
  minPrice: params.get('minPrice') || '',
  maxPrice: params.get('maxPrice') || '',
  beds: params.get('beds') || 'any',
  sort: 'newest'
};

const resultsGrid = document.getElementById('resultsGrid');
const resultsCount = document.getElementById('resultsCount');
const noResults = document.getElementById('noResults');

function syncFormToState() {
  document.querySelectorAll('#purposeChips .chip').forEach(chip => {
    chip.classList.toggle('active', chip.dataset.value === state.purpose);
  });
  document.getElementById('fType').value = state.type;
  document.getElementById('fLocation').value = state.location;
  document.getElementById('fMinPrice').value = state.minPrice;
  document.getElementById('fMaxPrice').value = state.maxPrice;
  document.getElementById('fBeds').value = state.beds;
}

function render() {
  let results = filterProperties(state);

  if (state.sort === 'price-asc') results = results.slice().sort((a, b) => a.price - b.price);
  else if (state.sort === 'price-desc') results = results.slice().sort((a, b) => b.price - a.price);
  else results = results.slice().sort((a, b) => new Date(b.datePosted) - new Date(a.datePosted));

  resultsCount.textContent = `${results.length} propert${results.length === 1 ? 'y' : 'ies'} found`;

  if (results.length === 0) {
    resultsGrid.innerHTML = '';
    noResults.style.display = 'block';
  } else {
    noResults.style.display = 'none';
    resultsGrid.innerHTML = results.map(propertyCardHTML).join('');
  }
}

document.getElementById('purposeChips').addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  state.purpose = chip.dataset.value;
  syncFormToState();
  render();
});

document.getElementById('filterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  state.type = document.getElementById('fType').value;
  state.location = document.getElementById('fLocation').value;
  state.minPrice = document.getElementById('fMinPrice').value;
  state.maxPrice = document.getElementById('fMaxPrice').value;
  state.beds = document.getElementById('fBeds').value;
  render();
});

document.getElementById('resetFilters').addEventListener('click', () => {
  state.purpose = 'any'; state.type = 'any'; state.location = '';
  state.minPrice = ''; state.maxPrice = ''; state.beds = 'any';
  syncFormToState();
  render();
});

document.getElementById('sortSelect').addEventListener('change', (e) => {
  state.sort = e.target.value;
  render();
});

syncFormToState();
render();
