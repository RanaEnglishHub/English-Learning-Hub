/* English Learning Hub settings.
   API_URL: your Google Apps Script Web app link (ends in /exec).
   ON_FOR_ALL_STUDENTS:
     false = test mode. The sign-in window only appears on a device where the
             hub was opened once with ?hubtest=1 at the end of the address
             (open with ?hubtest=0 to switch that device back off).
     true  = every student sees the sign-in window. */
window.HUB_CONFIG = {
  API_URL: "https://script.google.com/macros/s/AKfycbxWNSqRrScIrQ9a4dknVD8LM9AAVFQFUXKvYKLh-DFdscduiIUb77J8tczpqLYCAxOv/exec",
  ON_FOR_ALL_STUDENTS: true,
  // The home page shows "Used by … students from … schools" once at least this many students have joined
  SHOW_COUNTER_FROM: 50,
  TERM: "Term 1 · 2026–2027"
};
