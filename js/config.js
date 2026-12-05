/* ==========================================================================
   config.js — the only file you need to edit for site settings
   ========================================================================== */
window.SITE_CONFIG = {
  // CONTACT FORM ---------------------------------------------------------
  // Option A (recommended): paste a form-service URL (Formspree, Getform, Web3Forms, ...).
  //   The form is then POSTed there as JSON and you receive the email from that service.
  // Option B: leave formEndpoint empty. Submitting then opens the visitor's email app
  //   addressed to contactEmail (works with no server, but depends on the visitor's mail app).
  formEndpoint: '',
  contactEmail: 'ashrafhussain786@yahoo.com',

  // CURRENCY CONVERTER KEYS (kept from the original plugin; they are visible to anyone
  // who views the page source, so use free-tier keys and rotate them if abused).
  exchangeRateApiKey: '4594ac44a84b4517180410e8',   // exchangerate-api.com  (Currency Converter — Today)
  apilayerKey: 'cb7a1e0511f5d87072a925cc234a4bfd'           // apilayer.com exchangerates_data (Currency Converter — Particular Date)
};
