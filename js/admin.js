/* Broker — Admin review panel. Client-side only demo: the password gate and
   all storage run in this browser via localStorage, so it is not real security
   and submissions are not shared across devices. */

const ADMIN_PASSWORD = 'broker2026';
const SESSION_KEY = 'broker_admin_session';

const loginScreen = document.getElementById('loginScreen');
const adminApp = document.getElementById('adminApp');
let activeTab = 'pending';

function showApp() {
  loginScreen.style.display = 'none';
  adminApp.style.display = 'block';
  render();
}

document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const value = document.getElementById('adminPassword').value;
  if (value === ADMIN_PASSWORD) {
    sessionStorage.setItem(SESSION_KEY, 'true');
    showApp();
  } else {
    document.getElementById('loginError').style.display = 'block';
  }
});

document.getElementById('logoutBtn').addEventListener('click', () => {
  sessionStorage.removeItem(SESSION_KEY);
  location.reload();
});

if (sessionStorage.getItem(SESSION_KEY) === 'true') {
  showApp();
}

document.querySelectorAll('.admin-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    activeTab = tab.dataset.tab;
    render();
  });
});

function metaRow(s) {
  return `
    <div class="submission-meta">
      <span>📍 ${s.location}, ${s.district}</span>
      <span>${PURPOSE_LABELS[s.purpose]} · ${s.type}</span>
      <span>${formatPrice(s)}</span>
      ${s.beds ? `<span>🛏 ${s.beds} Beds</span>` : ''}
      ${s.baths ? `<span>🛁 ${s.baths} Baths</span>` : ''}
      <span>📐 ${s.size} ${s.sizeUnit}</span>
    </div>`;
}

function photoStrip(images) {
  if (!images || !images.length) return '<p style="font-size:13px; color:var(--color-text-muted); margin-bottom:10px;">No photos uploaded — will use stock photos for this property type.</p>';
  return `<div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:10px;">${images.map(src => `<img src="${src}" style="width:72px; height:72px; object-fit:cover; border-radius:8px; border:1px solid var(--color-border);">`).join('')}</div>`;
}

function pendingCardHTML(s) {
  return `
    <div class="submission-card">
      <div>
        <span class="status-pill pending">Pending</span>
        <h3 style="margin-top:8px;">${s.title}</h3>
        ${metaRow(s)}
        ${photoStrip(s.images)}
        <p class="submission-desc">${s.description}</p>
        ${s.amenities && s.amenities.length ? `<div class="submission-tags">${s.amenities.map(a => `<span>${a}</span>`).join('')}</div>` : ''}
        <div class="submission-seller">
          Submitted by <strong>${s.sellerName}</strong> · ${s.sellerPhone} · ${s.sellerEmail}<br>
          Ref: ${s.refNumber} · Submitted ${new Date(s.submittedAt).toLocaleString()}
        </div>
      </div>
      <div class="submission-actions">
        <button class="btn btn-dark btn-sm" data-approve="${s.id}">Approve &amp; Publish</button>
        <button class="btn btn-outline btn-sm" data-reject="${s.id}" style="border-color:var(--color-danger); color:var(--color-danger);">Reject</button>
      </div>
    </div>`;
}

function approvedCardHTML(s) {
  return `
    <div class="submission-card">
      <div>
        <span class="status-pill approved">Published</span>
        <h3 style="margin-top:8px;">${s.title}</h3>
        ${metaRow(s)}
        <div class="submission-seller">Listed by <strong>${s.sellerName}</strong> · ${s.sellerPhone} · Approved ${new Date(s.approvedAt).toLocaleString()}</div>
      </div>
      <div class="submission-actions">
        <a href="listing-detail.html?id=${s.id}" class="btn btn-ghost btn-sm" target="_blank" rel="noopener">View Listing</a>
        <button class="btn btn-outline btn-sm" data-unpublish="${s.id}" style="border-color:var(--color-danger); color:var(--color-danger);">Unpublish</button>
      </div>
    </div>`;
}

function rejectedCardHTML(s) {
  return `
    <div class="submission-card">
      <div>
        <span class="status-pill rejected">Rejected</span>
        <h3 style="margin-top:8px;">${s.title}</h3>
        ${metaRow(s)}
        ${s.reason ? `<p class="submission-desc"><strong>Reason:</strong> ${s.reason}</p>` : ''}
        <div class="submission-seller">Submitted by <strong>${s.sellerName}</strong> · ${s.sellerPhone} · Rejected ${new Date(s.rejectedAt).toLocaleString()}</div>
      </div>
      <div class="submission-actions">
        <button class="btn btn-ghost btn-sm" data-restore="${s.id}">Restore to Pending</button>
      </div>
    </div>`;
}

function render() {
  const pending = getPendingListings();
  const approved = getApprovedListings();
  const rejected = getRejectedListings();

  document.getElementById('countPending').textContent = pending.length;
  document.getElementById('countApproved').textContent = approved.length;
  document.getElementById('countRejected').textContent = rejected.length;

  const tabContent = document.getElementById('tabContent');
  let list, cardFn, emptyText;

  if (activeTab === 'pending') { list = pending; cardFn = pendingCardHTML; emptyText = 'No listings waiting for review.'; }
  else if (activeTab === 'approved') { list = approved; cardFn = approvedCardHTML; emptyText = 'No published listings yet.'; }
  else { list = rejected; cardFn = rejectedCardHTML; emptyText = 'No rejected listings.'; }

  list = list.slice().sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));

  tabContent.innerHTML = list.length
    ? list.map(cardFn).join('')
    : `<div class="admin-empty"><p>${emptyText}</p></div>`;
}

document.getElementById('tabContent').addEventListener('click', (e) => {
  const approveId = e.target.dataset.approve;
  const rejectId = e.target.dataset.reject;
  const unpublishId = e.target.dataset.unpublish;
  const restoreId = e.target.dataset.restore;

  if (approveId) {
    approveListing(Number(approveId));
    render();
  } else if (rejectId) {
    const reason = prompt('Reason for rejecting this listing (optional):');
    if (reason !== null) {
      rejectListing(Number(rejectId), reason);
      render();
    }
  } else if (unpublishId) {
    if (confirm('Remove this listing from the live site?')) {
      unpublishListing(Number(unpublishId));
      render();
    }
  } else if (restoreId) {
    restoreListing(Number(restoreId));
    render();
  }
});
