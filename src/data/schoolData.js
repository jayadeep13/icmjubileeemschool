// Central, editable record of verified school information.
// Anything not explicitly confirmed by the school is marked as a placeholder
// so it can never be mistaken for a verified claim.

export const schoolData = {
  name: "ICM Jubilee English Medium School",
  shortName: "ICM Jubilee",
  philosophy: ["Love", "Care", "Serve"],
  tagline: "Where Young Minds Learn, Grow & Lead",
  classesOffered: "Nursery to 7th Class",
  medium: "English Medium",
  admissionsYear: "2026",

  address: {
    line1: "Hanuman Junction",
    line2: "Bapulapadu Mandal",
    line3: "Krishna District, Andhra Pradesh, India",
    full: "Hanuman Junction, Bapulapadu Mandal, Krishna District, Andhra Pradesh, India",
  },

  contact: {
    phones: ["9908938852", "8886046577"],
    email: "icmemschool.edu@gmail.com",
    whatsappNumber: "919908938852",
    whatsappMessage:
      "Hello ICM Jubilee English Medium School, I would like to enquire about admissions for 2026.",
  },

  social: {
    instagram: "https://www.instagram.com/icmjubileeemschool/",
    facebook: "https://www.facebook.com/profile.php?id=61593160922218",
    youtube: "https://www.youtube.com/@ICMJubileeEnglishMediumSchool",
  },

  // Google Maps embed built from the verified address only — no invented coordinates.
  mapsEmbedSrc:
    "https://www.google.com/maps?q=" +
    encodeURIComponent(
      "ICM Jubilee English Medium School, Hanuman Junction, Bapulapadu Mandal, Krishna District, Andhra Pradesh"
    ) +
    "&output=embed",
  mapsLinkHref:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      "ICM Jubilee English Medium School, Hanuman Junction, Bapulapadu Mandal, Krishna District, Andhra Pradesh"
    ),

  transport: {
    available: true,
    note: "School transport / van service is available.",
  },

  placeholder: {
    general: "Information coming soon.",
    editable: "Add school-approved content here.",
  },
};

export const siteMeta = {
  title: "ICM Jubilee English Medium School | Hanuman Junction",
  description:
    "ICM Jubilee English Medium School, Hanuman Junction, Bapulapadu, Krishna District — English medium education from Nursery to 7th Class. Admissions open for 2026.",
  siteUrl: "https://www.icmjubileeschool.edu.in",
};
