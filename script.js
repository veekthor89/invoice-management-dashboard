// Sample invoice data
const invoices = [
  {
    id: "INV-2025-001",
    client: "TechWave Ltd",
    clientId: "techwave",
    amount: 125000,
    currency: "NGN",
    status: "paid",
    dueDate: "2025-11-15",
    issuedDate: "2025-10-15",
    items: [
      { desc: "Annual Portal Maintenance", qty: 1, unit: 125000 }
    ]
  },
  {
    id: "INV-2025-002",
    client: "Eduvate Solutions",
    clientId: "eduvate",
    amount: 85000,
    currency: "NGN",
    status: "pending",
    dueDate: "2025-12-10",
    issuedDate: "2025-11-10",
    items: [
      { desc: "User License (50 seats)", qty: 50, unit: 1700 }
    ]
  },
  {
    id: "INV-2025-003",
    client: "Nexus Innovations",
    clientId: "nexus",
    amount: 210000,
    currency: "NGN",
    status: "overdue",
    dueDate: "2025-11-20",
    issuedDate: "2025-10-20",
    items: [
      { desc: "Custom Module Development", qty: 1, unit: 210000 }
    ]
  },
  {
    id: "INV-2025-004",
    client: "TRCN",
    clientId: "trcn",
    amount: 500000,
    currency: "NGN",
    status: "pending",
    dueDate: "2026-01-05",
    issuedDate: "2025-12-05",
    items: [
      { desc: "Infrastructure Audit & Report", qty: 1, unit: 500000 }
    ]
  }
];

// DOM Elements
const invoiceList = document.getElementById('invoiceList');
const previewPanel = document.getElementById('previewPanel');
const previewContent = document.getElementById('previewContent');
const closePreview = document.getElementById('closePreview');
const statusCheckboxes = document.querySelectorAll('input[data-filter="status"]');
const clientFilter = document.getElementById('clientFilter');
const dateFilter = document.getElementById('dateFilter');
const resetFiltersBtn = document.getElementById('resetFilters');
const newInvoiceBtn = document.getElementById('newInvoiceBtn');

let currentFilters = {
  status: ['paid', 'pending', 'overdue'],
  client: 'all',
  date: 'all'
};

// Render invoice list
function renderInvoices() {
  const filtered = invoices.filter(inv => {
    // Status
    if (!currentFilters.status.includes(inv.status)) return false;
    // Client
    if (currentFilters.client !== 'all' && inv.clientId !== currentFilters.client) return false;
    // Date (simplified)
    if (currentFilters.date === 'last7') {
      const due = new Date(inv.dueDate);
      const now = new Date();
      const diff = (now - due) / (1000 * 60 * 60 * 24);
      return diff <= 7 && diff >= 0;
    }
    // Add more date logic if needed
    return true;
  });

  if (filtered.length === 0) {
    invoiceList.innerHTML = '<div style="text-align:center; padding:40px; color:#9ca3af;">No invoices found.</div>';
    return;
  }

  invoiceList.innerHTML = filtered.map(inv => `
    <div class="invoice-card" data-id="${inv.id}">
      <div class="invoice-header">
        <div class="invoice-id">${inv.id}</div>
        <span class="status-tag status-${inv.status}">${inv.status}</span>
      </div>
      <div>Client: ${inv.client}</div>
      <div class="invoice-meta">
        <span>Due: ${new Date(inv.dueDate).toLocaleDateString()}</span>
        <span class="amount">${inv.currency} ${inv.amount.toLocaleString()}</span>
      </div>
    </div>
  `).join('');

  // Add click listeners
  document.querySelectorAll('.invoice-card').forEach(card => {
    card.addEventListener('click', () => showPreview(card.dataset.id));
  });
}

// Show invoice preview
function showPreview(invoiceId) {
  const inv = invoices.find(i => i.id === invoiceId);
  if (!inv) return;

  previewContent.innerHTML = `
    <h3>${inv.client}</h3>
    <div class="preview-row">
      <span>Invoice #</span>
      <strong>${inv.id}</strong>
    </div>
    <div class="preview-row">
      <span>Status</span>
      <strong class="status-tag status-${inv.status}">${inv.status}</strong>
    </div>
    <div class="preview-row">
      <span>Issued</span>
      <strong>${new Date(inv.issuedDate).toLocaleDateString()}</strong>
    </div>
    <div class="preview-row">
      <span>Due Date</span>
      <strong>${new Date(inv.dueDate).toLocaleDateString()}</strong>
    </div>
    <div class="preview-row" style="margin-top: 16px;">
      <span>Total</span>
      <strong style="font-size:18px;">${inv.currency} ${inv.amount.toLocaleString()}</strong>
    </div>
    <div style="margin-top:16px;">
      <h4>Items</h4>
      ${inv.items.map(item => `
        <div style="margin:8px 0; font-size:14px;">
          ${item.desc} — ${item.qty} × ${inv.currency} ${item.unit.toLocaleString()}
        </div>
      `).join('')}
    </div>
  `;

  previewPanel.classList.add('active');
}

// Close preview
closePreview.addEventListener('click', () => {
  previewPanel.classList.remove('active');
});

// Filter: Status checkboxes
statusCheckboxes.forEach(cb => {
  cb.addEventListener('change', () => {
    currentFilters.status = Array.from(statusCheckboxes)
      .filter(c => c.checked)
      .map(c => c.value);
    renderInvoices();
  });
});

// Filter: Client
clientFilter.addEventListener('change', () => {
  currentFilters.client = clientFilter.value;
  renderInvoices();
});

// Filter: Date (basic)
dateFilter.addEventListener('change', () => {
  currentFilters.date = dateFilter.value;
  renderInvoices();
});

// Reset filters
resetFiltersBtn.addEventListener('click', () => {
  // Reset checkboxes
  statusCheckboxes.forEach(cb => cb.checked = true);
  currentFilters.status = ['paid', 'pending', 'overdue'];
  clientFilter.value = 'all';
  dateFilter.value = 'all';
  currentFilters.client = 'all';
  currentFilters.date = 'all';
  renderInvoices();
});

// New Invoice (placeholder)
newInvoiceBtn.addEventListener('click', () => {
  alert('Create new invoice feature would open here.');
});

// Initial render
renderInvoices();