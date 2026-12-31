PHARMACY DEMO WEBSITE (Desire Div)

OPEN:  double-click index.html. No server or internet needed.
  Hindi:            button at top right (or index.html?lang=hi)
  Hospital version: link in the footer (or index.html?type=hospital) - works only while demo is true
  Counter poster:   counter-poster.html, print on A5

SHOW A CLIENT THEIR OWN NAME
  Open config.js, change nameEn, nameHi and address. Keep demo: true until all details are real.

COLLECT FROM THE CLIENT BEFORE GOING LIVE
  1. Shop name exactly as on the drug licence
  2. Drug licence numbers (Form 20 and Form 21 separately) and validity
  3. Licence holder name and address
  4. Licensed premises address with PIN code
  5. Pharmacist name, UP Pharmacy Council registration no., photo (with permission)
  6. Stock list: brand, generic name, form/strength, manufacturer, prescription needed, available
  7. Hospital / in-patient pharmacy only: PTR and PTC for every medicine (PTC not above MRP)
  8. Phone, WhatsApp, hours, the shop's own domain

GOING LIVE
  - demo: false, real websiteUrl, real stockUpdated date
  - Replace the whole sample STOCK list; check the prescription flag against each product's label
  - Update stock and stockUpdated every week
  - Print the poster again after the domain is final and test the QR with a phone

WHAT THE SITE DELIBERATELY DOES NOT HAVE
  No cart or online ordering, no discounts or offers on medicines, no cure claims,
  no patient data or prescription upload.

IMPORTANT
  The requirements come from news reports and vendor summaries of UP FSDA circular
  FSDA/OC/2026-27/3208. The signed order was not seen. Ask a client or Drug Inspector
  for a copy. One report (TeamLease RegTech) says PTR/PTC applies to every retail
  pharmacy; most say hospital pharmacies only. If required, set showPrices: true.
