/* Broker — Property detail page rendering */

function miniCardHTML(p) {
  return `
    <a href="listing-detail.html?id=${p.id}" class="property-card">
      <div class="property-media">
        <img src="${p.images[0]}" alt="${p.title}" loading="lazy">
        <span class="tag ${p.purpose}">${PURPOSE_LABELS[p.purpose]}</span>
      </div>
      <div class="property-body">
        <div class="property-price">${formatPrice(p)}</div>
        <div class="property-title">${p.title}</div>
        <div class="property-location">📍 ${p.location}, ${p.district}</div>
      </div>
    </a>`;
}

const id = new URLSearchParams(window.location.search).get('id');
const property = getPropertyById(id);

if (!property) {
  document.getElementById('notFoundSection').style.display = 'block';
} else {
  document.getElementById('detailSection').style.display = 'block';
  document.title = property.title + ' | Broker';
  document.getElementById('pageTitle').textContent = property.title + ' | Broker';
  document.getElementById('crumbTitle').textContent = property.title;

  document.getElementById('gallery').innerHTML = `
    <div class="gallery-main"><img src="${property.images[0]}" alt="${property.title}"></div>
    <div class="gallery-side">
      <img src="${property.images[1]}" alt="${property.title} interior">
      <img src="${property.images[2]}" alt="${property.title} view">
    </div>`;

  const tagEl = document.getElementById('detailTag');
  tagEl.textContent = PURPOSE_LABELS[property.purpose];
  tagEl.classList.add(property.purpose);

  document.getElementById('detailTitle').textContent = property.title;
  document.getElementById('detailLocation').textContent = `📍 ${property.location}, ${property.district} District`;
  document.getElementById('detailPrice').textContent = formatPrice(property);
  document.getElementById('detailDescription').textContent = property.description;

  const stats = [];
  if (property.beds) stats.push([property.beds, 'Bedrooms']);
  if (property.baths) stats.push([property.baths, 'Bathrooms']);
  stats.push([`${property.size} ${property.sizeUnit}`, 'Size']);
  stats.push([property.type, 'Property Type']);
  document.getElementById('detailStats').innerHTML = stats.map(([v, l]) => `<div><strong>${v}</strong><span>${l}</span></div>`).join('');

  document.getElementById('amenityGrid').innerHTML = property.amenities.map(a => `<li>${a}</li>`).join('');

  document.getElementById('mapBox').textContent = `📍 ${property.location}, ${property.district} District, Uganda — map preview unavailable in this demo`;

  const initials = property.agent.name.split(' ').map(n => n[0]).join('');
  document.getElementById('agentAvatar').textContent = initials;
  document.getElementById('agentName').textContent = property.agent.name;
  const phoneLink = document.getElementById('agentPhone');
  phoneLink.textContent = property.agent.phone;
  phoneLink.href = 'tel:' + property.agent.phone.replace(/\s/g, '');
  const emailLink = document.getElementById('agentEmail');
  emailLink.textContent = property.agent.email;
  emailLink.href = 'mailto:' + property.agent.email;

  document.getElementById('inquiryForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    const original = btn.textContent;
    btn.textContent = 'Inquiry Sent ✓';
    btn.disabled = true;
    setTimeout(() => { btn.textContent = original; btn.disabled = false; e.target.reset(); }, 2500);
  });

  const similar = PROPERTIES.filter(p => p.id !== property.id && (p.purpose === property.purpose || p.type === property.type)).slice(0, 3);
  const fallbackSimilar = similar.length ? similar : PROPERTIES.filter(p => p.id !== property.id).slice(0, 3);
  document.getElementById('similarGrid').innerHTML = fallbackSimilar.map(miniCardHTML).join('');
}
