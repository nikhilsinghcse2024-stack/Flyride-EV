# Flyrides — Kamla Nagar, Agra

Production website for **Flyrides** (*Flyrides Autotech Private Limited*), G-1, Kamla Nagar, Bye Pass Road, Agra (Google Maps listing: G-1, Ghatwasan, Kamla Nagar, Agra, Uttar Pradesh 282005).

---

## 1. Editing Content in `/src/data/site.ts`

All editable company, showroom, pricing, and calculator data lives in **`src/data/site.ts`**:

- **Contact & Social (`SITE_CONFIG`)**: Addresses, primary & secondary phone numbers (`+91 91933 33503`, `+91 91933 33603`), WhatsApp number, email addresses (`info@flyrides.in`, `flyridesautotech@gmail.com`), Instagram & Facebook links, hours, landmark/parking notes, and `googleReviews.urlPlaceholder`.
- **Legal Flag (`SITE_CONFIG.showNoRtoClaim`)**: Kept `false` until the showroom confirms the legal basis (rated motor power, speed, type approval) before publishing any RTO exemption claim.
- **Models (`SCOOTER_MODELS`)**: Includes the four models (**Eric**, **Scout**, **Stork**, **Myna**), battery variants (`Without battery`, `60V/26Ah`, `60V/29Ah`, `63V/34Ah`), colour options, dimensions, curb weight, chassis clearance, and warranty (`WARRANTY_TEXT`). Items needing owner confirmation carry comments/flags directly in `site.ts`.
- **Standalone Retail Lists (`RETAIL_BATTERIES`, `RETAIL_CHARGERS`)**: Lithium-Ion battery pack prices (with & without charger) and `16S/6A` & `17S/6A` chargers shown inside the Retail Price List modal.
- **Calculator Assumptions (`CALCULATOR_ASSUMPTIONS`)**: `evKwhPerKm`, `companyStatedCostPerKmPaise` (`20`), `rangeClaimBands`, conservative `rangeFactors`, and `emiDefaults`.
- **Reviews (`CUSTOMER_REVIEWS`)**: Verbatim Google reviews. Update `reviewerName` only with confirmed reviewer permission.

---

## 2. Images & Ownership Notice

- Product & brand assets are stored under `public/images/{eric,scout,stork,myna,brand}/` with automatic fallback to `https://flyrides.in/wp-content/uploads/2022/08/` via `src/components/ui/ImageWithFallback.tsx`.
- **Photos belong to Flyrides Autotech; use only with the owner's permission.**

---

## 3. Setting Up the Google Sheets Webhook (Optional)

1. Open Google Sheets and go to **Extensions → Apps Script**.
2. Paste a minimal `doPost(e)` handler:

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    new Date(),
    data.type || '',
    data.refId || '',
    data.name || '',
    data.phone || '',
    data.model || data.city || '',
    data.date || data.issue || data.partName || data.businessType || '',
    data.timeSlot || data.batteryVariant || '',
    data.color || '',
    data.message || data.notes || ''
  ]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

3. Click **Deploy → New deployment → Web app** (Execute as: *Me*, Who has access: *Anyone*).
4. Copy the Web App URL into `SITE_CONFIG.integrations.bookingWebhookUrl` and `SITE_CONFIG.integrations.serviceWebhookUrl` inside `src/data/site.ts`.

---

## 4. Local Development & Deployment

```bash
npm install
npm run dev      # Local dev server
npm run build    # Production bundle in dist/
npm run lint     # Type-check / lint
```
