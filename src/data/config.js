export const BUSINESS = {
  formspreeId: "mljnbjzy",
  name: "Jollof & Co. Kitchen",
  shortName: "Jollof & Co",
  tagline: "Fresh. Hot. Delivered.",
  address: "Plot 14, Sunrise Avenue, Lekki, Lagos",
  phoneDisplay: "0801 234 5678",
  phoneLink: "08012345678",
  instagram: "https://instagram.com/jollofandco",
  hours: {
    weekdays: "Mon to Sat: 10:00 am to 9:00 pm",
    sunday: "Sunday: 12:00 pm to 8:00 pm",
  },
  // Used by the Open/Closed badge. Days: 0 = Sunday ... 6 = Saturday
  // open and close are in 24-hour time
  schedule: {
    0: { open: 12, close: 20 }, // Sunday: 12:00 pm to 8:00 pm
    1: { open: 10, close: 21 }, // Monday to Saturday: 10:00 am to 9:00 pm
    2: { open: 10, close: 21 },
    3: { open: 10, close: 21 },
    4: { open: 10, close: 21 },
    5: { open: 10, close: 21 },
    6: { open: 10, close: 21 },
  },

  // Formspree form ID (from formspree.io)
  formspreeId: "mljnbjzy",

  // International format: no plus, no spaces, no leading zero.
  // Replace with YOUR test number, e.g. 08012345678 becomes 2348012345678
  whatsappNumber: "2348038688004",
};
