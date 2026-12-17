// Renames your exported Figma screens to the names the website expects.
//
// How to use (in a terminal):
//   1. Put the exported PNG files of ONE project in a folder, e.g. public/work/clinicos
//   2. Open a terminal in that folder
//   3. Run:   node ../../../tools/rename-images.mjs clinicos      (or salon / edumentor)
//
// It only renames. Nothing is deleted. It tells you what it renamed and what is missing.

import fs from "node:fs";
import path from "node:path";

const maps = {
  "salon": {
    "Home Screen": "salon-home",
    "Map Screen": "salon-map",
    "Salon Details Screen": "salon-details",
    "Salon Details Screen - selected": "salon-details-selected",
    "Stylist Select Screen": "salon-stylist",
    "Stylist Select Screen - Selected": "salon-stylist-selected",
    "Date and Time Selection - Date Select": "salon-date-time",
    "Checkout Screen": "salon-checkout",
    "Select Payment - Successful": "salon-payment-success"
  },
  "clinicos": {
    "Home Page": "clinicos-home",
    "Sign Up-delivery": "clinicos-signup-delivery",
    "Registration - Step 1 Lab": "clinicos-register-lab-step1",
    "Registration - Step 3 pharmacy": "clinicos-register-pharmacy-step3",
    "Dashboard-lab": "clinicos-lab-dashboard",
    "Orders-lab": "clinicos-lab-orders",
    "History-lab": "clinicos-lab-history",
    "Reports-lab": "clinicos-lab-reports",
    "Staff-lab": "clinicos-lab-staff",
    "Dashboard-pharmacy": "clinicos-pharmacy-dashboard",
    "Orders--pharmacy": "clinicos-pharmacy-orders",
    "View Prescription Order-pharmacy": "clinicos-pharmacy-prescription",
    "Inventory-pharmacy": "clinicos-pharmacy-inventory",
    "History-pharmacy": "clinicos-pharmacy-history",
    "Staff--pharmacy": "clinicos-pharmacy-staff",
    "Compliance-pharmacy": "clinicos-pharmacy-compliance",
    "Dashboard delivery partner": "clinicos-delivery-dashboard",
    "Couriers-delivery": "clinicos-delivery-couriers",
    "Delivery History": "clinicos-delivery-history",
    "View Delivery History": "clinicos-delivery-history-view"
  },
  "edumentor": {
    "Admin - Sign in": "edumentor-signin",
    "Admin - Dashboard": "edumentor-admin-dashboard",
    "Admin - Teachers": "edumentor-admin-teachers",
    "Admin - Teacher Details": "edumentor-admin-teacher-details",
    "Admin - Lessons": "edumentor-admin-lessons",
    "Admin - Lesson Details - Transcript": "edumentor-admin-lesson-transcript",
    "Admin - Reports": "edumentor-admin-reports",
    "Admin - System Log": "edumentor-admin-system-log",
    "Admin - Settings - Subcription": "edumentor-admin-settings",
    "Platform Admin - Dashboard": "edumentor-platform-dashboard",
    "Platform Admin - Schools": "edumentor-platform-schools",
    "Platform Admin - School Details": "edumentor-platform-school-details"
  }
};

const project = process.argv[2];
if (!maps[project]) {
  console.log("Tell me the project: salon, clinicos or edumentor");
  process.exit(1);
}

const norm = (s) => s.toLowerCase().replace(/@\d+x/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const wanted = new Map(Object.entries(maps[project]).map(([from, to]) => [norm(from), to]));
const done = new Set();
let renamed = 0;

for (const file of fs.readdirSync(".")) {
  const ext = path.extname(file);
  if (!ext) continue;
  const key = norm(path.basename(file, ext));
  const target = wanted.get(key);
  if (!target) continue;
  if (ext.toLowerCase() !== ".png") console.log(`Note: ${file} is not a PNG. The site expects .png, so export it as PNG.`);
  const newName = target + ".png";
  if (file !== newName) fs.renameSync(file, newName);
  done.add(key);
  renamed++;
  console.log(`${file}  ->  ${newName}`);
}

console.log(`\nRenamed ${renamed} file(s).`);
const missing = [...Object.keys(maps[project])].filter((k) => !done.has(norm(k)));
if (missing.length) console.log("Not found in this folder:\n  " + missing.join("\n  "));
const other = fs.readdirSync(".").filter((f) => path.extname(f) && ![...Object.values(maps[project])].some((t) => f === t + ".png"));
if (other.length) console.log("Files I did not recognise (rename them by hand or tell me):\n  " + other.join("\n  "));
