/* =========================================
   THREE PORTAL - Navigation and page logic
========================================= */

/* MENU ITEMS: [label, page id]. Page ids must match the sections in index.html */
const portalMenus = {
  buyer: [
    ["Dashboard", "buyer-dashboard"],
    ["Catalogue", "buyer-catalogue"],
    ["New enquiry", "buyer-enquiry"],
    ["Enquiries", "buyer-enquiries"],
    ["Quotations", "buyer-quotations"],
    ["Orders", "buyer-orders"],
    ["Shipments", "buyer-shipments"],
    ["Documents", "buyer-documents"]
  ],
  supplier: [
    ["Dashboard", "supplier-dashboard"],
    ["RFQs", "supplier-rfqs"],
    ["Quotations", "supplier-quotes"],
    ["Orders", "supplier-orders"],
    ["Production", "supplier-production"],
    ["Quality", "supplier-quality"],
    ["Dispatch", "supplier-dispatch"]
  ],
  admin: [
    ["Dashboard", "admin-dashboard"],
    ["Deals", "admin-deals"],
    ["Suppliers", "admin-suppliers"],
    ["Quality", "admin-quality"],
    ["Shipments", "admin-shipments"],
    ["Finance", "admin-finance"],
    ["Reports", "admin-reports"]
  ]
};

const pageTitles = {
  "buyer-dashboard": "Buyer Dashboard",
  "buyer-catalogue": "Spice Catalogue",
  "buyer-enquiry": "Create New Enquiry",
  "buyer-enquiries": "My Enquiries",
  "buyer-quotations": "Quotations",
  "buyer-orders": "My Orders",
  "buyer-shipments": "Shipment Tracking",
  "buyer-documents": "Trade Documents",

  "supplier-dashboard": "Supplier Dashboard",
  "supplier-rfqs": "Request for Quotations",
  "supplier-quotes": "My Quotations",
  "supplier-orders": "Purchase Orders",
  "supplier-production": "Production Updates",
  "supplier-quality": "Batch & Quality",
  "supplier-dispatch": "Dispatch",

  "admin-dashboard": "Admin Dashboard",
  "admin-deals": "Deal Management",
  "admin-suppliers": "Supplier Comparison",
  "admin-quality": "Quality Workbench",
  "admin-shipments": "Shipment Management",
  "admin-finance": "Finance & Payments",
  "admin-reports": "Management Reports"
};

let currentPortal = "buyer";

function capitalise(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/* BUILD TOP NAVIGATION */
function buildNavigation(portal) {
  const nav = document.getElementById("sidebarNav");
  if (!nav || !portalMenus[portal]) return;

  nav.innerHTML = "";

  portalMenus[portal].forEach(([label, pageId]) => {
    const button = document.createElement("button");
    button.className = "nav-link";
    button.type = "button";
    button.dataset.page = pageId;
    button.textContent = label;
    button.addEventListener("click", () => showPage(portal, pageId));
    nav.appendChild(button);
  });
}

/* SWITCH BETWEEN BUYER, SUPPLIER AND ADMIN */
function switchPortal(portal) {
  if (!portalMenus[portal]) return;

  currentPortal = portal;

  document.querySelectorAll(".portal-section").forEach((section) => {
    section.classList.toggle("active", section.id === portal);
  });

  const portalName = document.getElementById("currentPortal");
  if (portalName) portalName.textContent = capitalise(portal);

  const profileRole = document.getElementById("profileRole");
  if (profileRole) profileRole.textContent = capitalise(portal);

  const portalSelect = document.getElementById("portalSelect");
  if (portalSelect) portalSelect.value = portal;

  buildNavigation(portal);
  showPage(portal, portalMenus[portal][0][1]);
}

/* SHOW A PAGE INSIDE THE CURRENT PORTAL */
function showPage(portal, pageId) {
  if (portal !== currentPortal) {
    switchPortal(portal);
    if (pageId === portalMenus[portal][0][1]) return;
  }

  const portalSection = document.getElementById(portal);
  if (!portalSection) return;

  portalSection.querySelectorAll(".page").forEach((page) => {
    page.classList.toggle("active", page.id === pageId);
  });

  const heading = document.getElementById("pageHeading");
  if (heading) heading.textContent = pageTitles[pageId] || "Dashboard";

  document.querySelectorAll("#sidebarNav .nav-link").forEach((link) => {
    link.classList.toggle("active", link.dataset.page === pageId);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* PRE-SELECT A PRODUCT AND OPEN THE ENQUIRY FORM */
function selectProduct(product) {
  const productField = document.getElementById("enquiryProduct");
  if (productField) productField.value = product;
  showPage("buyer", "buyer-enquiry");
}

/* ENQUIRY FORM */
function setupEnquiryForm() {
  const form = document.getElementById("enquiryForm");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const product = form.elements["product"].value;
    const message = document.getElementById("enquiryMessage");

    if (message) {
      message.textContent =
        "Enquiry for " + product + " submitted. You will receive quotations soon.";
    }

    form.reset();
  });
}

/* START */
document.addEventListener("DOMContentLoaded", () => {
  switchPortal("buyer");
  setupEnquiryForm();
});
