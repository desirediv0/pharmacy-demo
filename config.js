/* ============================================================
   EDIT ONLY THIS FILE FOR EACH CLIENT.
   Everything on the website and the counter poster comes from here.
   All values below are SAMPLE values, not a real shop.
   ============================================================ */
window.SHOP = {
  demo: true,              // true = shows "sample website" strip. Set false only after entering the client's real details.
  storeType: "retail",     // "retail" or "hospital" (hospital = pharmacy in a hospital / serving admitted patients)
  showPrices: false,       // true = also show PTR / PTC price list on a retail store

  nameEn: "Arogya Medical Store",
  nameHi: "आरोग्य मेडिकल स्टोर",

  licences: [              // exactly as printed on the drug licence
    { form: "Form 20", number: "UP-SAMPLE-20-000000", validTill: "31 Mar 2029" },
    { form: "Form 21", number: "UP-SAMPLE-21-000000", validTill: "31 Mar 2029" }
  ],
  holderName: "Sample Licence Holder",
  holderAddress: "Shop No. 0, Sample Market, Gomti Nagar, Lucknow, Uttar Pradesh 226010",
  premisesAddress: "Shop No. 0, Sample Market, Gomti Nagar, Lucknow, Uttar Pradesh 226010",

  pharmacist: {
    name: "Sample Pharmacist",
    regNo: "UPPC-SAMPLE-00000",
    qualification: "D.Pharm",
    photo: "assets/pharmacist.svg"   // replace with e.g. "assets/pharmacist.jpg" (take pharmacist's permission)
  },

  phone: "+91 00000 00000",
  whatsapp: "910000000000",
  email: "shop@example.com",
  hoursEn: "Every day, 8:00 am to 10:00 pm",
  hoursHi: "रोज़ सुबह 8:00 से रात 10:00 बजे तक",
  mapQuery: "Gomti Nagar, Lucknow 226010",

  websiteUrl: "https://www.example.com",   // the shop's own domain; the QR code opens this

  // Date the stock list was last checked (YYYY-MM-DD). Must be updated every week.
  // While demo is true this is ignored and the latest Monday is shown.
  stockUpdated: "2026-12-28"
};

/* SAMPLE stock list (made-up brand names). Replace with the client's real stock.
   rx: true = prescription needed (check each product's label). available: true/false.
   mrp / ptr / ptc are used only for the price list; ptc must not exceed mrp. */
window.STOCK = [
  {"brand": "Febrimol 500", "generic": "Paracetamol 500 mg", "form": "Tablet", "maker": "Sample Pharma Ltd", "rx": false, "available": true, "mrp": 20, "ptr": 13, "ptc": 18},
  {"brand": "Febrimol Kids", "generic": "Paracetamol 125 mg/5 ml", "form": "Syrup, 60 ml", "maker": "Sample Pharma Ltd", "rx": false, "available": true, "mrp": 42, "ptr": 29, "ptc": 38},
  {"brand": "Ibunorm 400", "generic": "Ibuprofen 400 mg", "form": "Tablet", "maker": "Sample Pharma Ltd", "rx": true, "available": true, "mrp": 18, "ptr": 12, "ptc": 16},
  {"brand": "Dicloease", "generic": "Diclofenac diethylamine 1.16%", "form": "Gel, 30 g", "maker": "Sample Pharma Ltd", "rx": false, "available": true, "mrp": 85, "ptr": 58, "ptc": 76},
  {"brand": "Cetrizen", "generic": "Cetirizine 10 mg", "form": "Tablet", "maker": "Sample Pharma Ltd", "rx": true, "available": true, "mrp": 22, "ptr": 14, "ptc": 19},
  {"brand": "Montezin LC", "generic": "Montelukast 10 mg + Levocetirizine 5 mg", "form": "Tablet", "maker": "Sample Pharma Ltd", "rx": true, "available": true, "mrp": 165, "ptr": 112, "ptc": 148},
  {"brand": "Pantosafe 40", "generic": "Pantoprazole 40 mg", "form": "Tablet", "maker": "Sample Pharma Ltd", "rx": true, "available": true, "mrp": 110, "ptr": 74, "ptc": 99},
  {"brand": "Acilite", "generic": "Aluminium hydroxide + Magnesium hydroxide + Simethicone", "form": "Suspension, 170 ml", "maker": "Sample Pharma Ltd", "rx": false, "available": true, "mrp": 105, "ptr": 71, "ptc": 94},
  {"brand": "Rehydra", "generic": "Oral rehydration salts (WHO formula)", "form": "Sachet", "maker": "Sample Pharma Ltd", "rx": false, "available": true, "mrp": 22, "ptr": 15, "ptc": 20},
  {"brand": "Zincora 20", "generic": "Zinc sulphate 20 mg", "form": "Dispersible tablet", "maker": "Sample Pharma Ltd", "rx": false, "available": true, "mrp": 28, "ptr": 19, "ptc": 25},
  {"brand": "Ondaset 4", "generic": "Ondansetron 4 mg", "form": "Tablet", "maker": "Sample Pharma Ltd", "rx": true, "available": true, "mrp": 55, "ptr": 37, "ptc": 49},
  {"brand": "Amoclav Plus 625", "generic": "Amoxicillin 500 mg + Clavulanic acid 125 mg", "form": "Tablet", "maker": "Sample Pharma Ltd", "rx": true, "available": true, "mrp": 201, "ptr": 142, "ptc": 184},
  {"brand": "Azinorm 500", "generic": "Azithromycin 500 mg", "form": "Tablet", "maker": "Sample Pharma Ltd", "rx": true, "available": true, "mrp": 120, "ptr": 82, "ptc": 108},
  {"brand": "Cefinex 200", "generic": "Cefixime 200 mg", "form": "Tablet", "maker": "Sample Pharma Ltd", "rx": true, "available": false, "mrp": 109, "ptr": 74, "ptc": 98},
  {"brand": "Glucomet 500", "generic": "Metformin 500 mg", "form": "Tablet", "maker": "Sample Pharma Ltd", "rx": true, "available": true, "mrp": 19, "ptr": 12, "ptc": 17},
  {"brand": "Glimet M1", "generic": "Glimepiride 1 mg + Metformin 500 mg", "form": "Tablet", "maker": "Sample Pharma Ltd", "rx": true, "available": true, "mrp": 72, "ptr": 48, "ptc": 64},
  {"brand": "Amlosure 5", "generic": "Amlodipine 5 mg", "form": "Tablet", "maker": "Sample Pharma Ltd", "rx": true, "available": true, "mrp": 32, "ptr": 21, "ptc": 28},
  {"brand": "Telmisure 40", "generic": "Telmisartan 40 mg", "form": "Tablet", "maker": "Sample Pharma Ltd", "rx": true, "available": true, "mrp": 78, "ptr": 52, "ptc": 70},
  {"brand": "Atorlip 10", "generic": "Atorvastatin 10 mg", "form": "Tablet", "maker": "Sample Pharma Ltd", "rx": true, "available": true, "mrp": 68, "ptr": 45, "ptc": 61},
  {"brand": "Thyronorm-S 50", "generic": "Levothyroxine 50 mcg", "form": "Tablet", "maker": "Sample Pharma Ltd", "rx": true, "available": false, "mrp": 135, "ptr": 92, "ptc": 121},
  {"brand": "Calvita D3", "generic": "Calcium carbonate 500 mg + Vitamin D3", "form": "Tablet", "maker": "Sample Pharma Ltd", "rx": false, "available": true, "mrp": 115, "ptr": 78, "ptc": 103},
  {"brand": "Ferrofol", "generic": "Ferrous ascorbate + Folic acid", "form": "Tablet", "maker": "Sample Pharma Ltd", "rx": true, "available": true, "mrp": 145, "ptr": 98, "ptc": 130},
  {"brand": "Vitabee", "generic": "Vitamin B complex", "form": "Capsule", "maker": "Sample Pharma Ltd", "rx": false, "available": true, "mrp": 38, "ptr": 25, "ptc": 34},
  {"brand": "Albenda 400", "generic": "Albendazole 400 mg", "form": "Chewable tablet", "maker": "Sample Pharma Ltd", "rx": true, "available": true, "mrp": 11, "ptr": 7, "ptc": 10},
  {"brand": "Clotrima", "generic": "Clotrimazole 1%", "form": "Cream, 15 g", "maker": "Sample Pharma Ltd", "rx": false, "available": true, "mrp": 62, "ptr": 42, "ptc": 55},
  {"brand": "Povisept", "generic": "Povidone iodine 5%", "form": "Ointment, 20 g", "maker": "Sample Pharma Ltd", "rx": false, "available": true, "mrp": 58, "ptr": 39, "ptc": 52},
  {"brand": "Salbuair", "generic": "Salbutamol 100 mcg", "form": "Inhaler", "maker": "Sample Pharma Ltd", "rx": true, "available": true, "mrp": 155, "ptr": 106, "ptc": 139},
  {"brand": "Normasal", "generic": "Sodium chloride 0.9%", "form": "IV infusion, 500 ml", "maker": "Sample Pharma Ltd", "rx": true, "available": true, "mrp": 40, "ptr": 27, "ptc": 36}
];
