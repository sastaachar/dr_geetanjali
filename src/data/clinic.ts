// Single source of truth for clinic details used across the site.

// The clinic exactly as Google Maps lists it — used to build the embedded map.
const mapQuery =
  "Dr. Geetanjali's Dental Care. Implantology, Jambhulkar Chowk, Aastha Seagull Society, Wanwadi, Pune, Maharashtra 411040";

export const clinic = {
  name: "Dr. Geetanjali’s Dental Care",
  tagline: "Implantology · Wanowrie (Wanwadi), Pune",
  fullName: "Dr. Geetanjali’s Dental Care. Implantology",
  doctor: {
    name: "Dr. Geetanjali Shinde",
    role: "Dental Surgeon & Implantologist",
    qualification: "BDS, Nair Hospital Dental College, Mumbai",
    profiles: [
      "https://www.linkedin.com/in/dr-geetanjali-shinde-26618b233/",
      "https://www.practo.com/pune/doctor/dr-geetanjali-shinde-dentist",
    ],
  },
  phoneDisplay: "093731 43403",
  phoneE164: "+919373143403",
  whatsapp: "https://wa.me/919373143403",
  instagram: {
    handle: "@dr.geetanjalis_dentalcare",
    url: "https://www.instagram.com/dr.geetanjalis_dentalcare",
  },
  address: {
    lines: [
      "Office No. 205, Aastha Seagull Society,",
      "Jambhulkar Chowk, Wanwadi,",
      "Pune, Maharashtra 411040",
    ],
    // Directions URL with no origin: Google Maps starts from the visitor's current location.
    mapsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Dr.+Geetanjali's+Dental+Care.+Implantology,+Jambhulkar+Chowk,+Aastha+Seagull+Society,+Wanwadi,+Pune,+Maharashtra+411040",
    // Keyless Google Maps embed — no API key or billing account needed, and the
    // pin lands on the clinic's own listing rather than a bare coordinate.
    mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=16&hl=en&output=embed`,
    // Where the map's "view larger map" link goes.
    mapPlaceUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`,
  },
  hours: [
    { days: "Monday – Saturday", time: "10 am – 9 pm" },
    { days: "Sunday", time: "11 am – 5 pm" },
  ],
  hoursShort: "Mon–Sat 10 am – 9 pm · Sun 11 am – 5 pm",
  rating: { value: 4.9, count: 67 },
  // Approximate clinic coordinates (Wanwadi, Pune) for local-search structured data.
  geo: { lat: 18.4899, lng: 73.8983 },
  // Public profiles, linked via schema.org sameAs so search engines connect them.
  profiles: [
    "https://www.instagram.com/dr.geetanjalis_dentalcare",
    "https://www.practo.com/pune/doctor/dr-geetanjali-shinde-dentist",
    "https://www.justdial.com/Pune/Dr-Geetanjalis-Dental-Care-Wanwadi/020PXX20-XX20-240514124542-R9I1_BZDET",
    "https://www.linkedin.com/in/dr-geetanjali-shinde-26618b233/",
  ],
};

// Practice milestones for the stats band. Kept out of schema.org markup on
// purpose — structured data should only carry numbers Google can verify, and
// these are the clinic's own counts.
export const stats = [
  {
    value: "1,000+",
    label: "Teeth fixed",
    detail: "Fillings, root canals, extractions and implants completed in our chair.",
  },
  {
    value: "100s",
    label: "Smiles saved",
    detail: "Makeovers, whitening and restorations that patients actually smile with.",
  },
  {
    value: `${clinic.rating.value}★`,
    label: `Rated by ${clinic.rating.count} patients`,
    detail: "Our Google rating, written by the people who sat in the chair.",
  },
  {
    value: "7 days",
    label: "Open every week",
    detail: clinic.hoursShort,
  },
];

export const faqs = [
  {
    q: "Where is Dr. Geetanjali’s Dental Care located?",
    a: "The clinic is at Office No. 205, Aastha Seagull Society, Jambhulkar Chowk, Wanwadi (Wanawadi), Pune 411040. It is easy to reach from Wanowrie (Wanowarie), Salunke Vihar, Fatima Nagar, NIBM Road and Pune Camp.",
  },
  {
    q: "What are the clinic timings? Are you open on Sundays?",
    a: "We are open all seven days: Monday to Saturday 10 am – 9 pm, and Sunday 11 am – 5 pm. Evening and Sunday appointments make it easy to visit after work or school.",
  },
  {
    q: "Do you place dental implants at the clinic?",
    a: "Yes, implantology is our specialty. We handle everything from a single missing tooth to full-mouth implant rehabilitation, with planning, placement and the final crown done at the clinic.",
  },
  {
    q: "Is root canal treatment painful?",
    a: "The tooth is numbed with local anaesthesia first, so most patients feel little or no pain. We use rotary instruments, and treatment is usually finished in one or two visits.",
  },
  {
    q: "Do you treat children?",
    a: "Yes, we see children regularly: first dental check-ups, cavity care and preventive advice, delivered gently so kids leave without fear of the dentist.",
  },
  {
    q: "How do I book an appointment?",
    a: "Call or WhatsApp the clinic on 093731 43403. Same-day emergency appointments are kept for sudden pain, swelling or a broken tooth.",
  },
];

// href points to the dedicated treatment page where one exists.
export const services = [
  {
    title: "Dental implants",
    desc: "Single-tooth to full-mouth implant rehabilitation. Our specialty, planned and placed in-clinic.",
    href: "/treatments/dental-implants/",
  },
  {
    title: "Root canal treatment",
    desc: "Modern rotary RCT that saves your natural tooth, usually completed comfortably in one or two visits.",
    href: "/treatments/root-canal-treatment/",
  },
  {
    title: "Check-ups & cleaning",
    desc: "Routine examinations, scaling and polishing to keep gums healthy and problems caught early.",
    href: "/treatments/teeth-cleaning/",
  },
  {
    title: "Smile makeover",
    desc: "Teeth whitening, reshaping and bonding tailored to your face, for subtle, natural-looking results.",
    href: "/treatments/smile-designing/",
  },
  {
    title: "Braces & alignment",
    desc: "Orthodontic correction for crowded or misaligned teeth, for teens and adults.",
    href: "/treatments/braces/",
  },
  {
    title: "Kids’ dentistry",
    desc: "Gentle, patient care for children: first check-ups, cavity care, and habits that last a lifetime.",
    href: "/treatments/pediatric-dentistry/",
  },
  {
    title: "Crowns & bridges",
    desc: "Durable, well-matched restorations to rebuild broken or missing teeth.",
    href: "/treatments/crowns-and-bridges/",
  },
  {
    title: "Extractions",
    desc: "Careful, comfortable removal of damaged or wisdom teeth when saving them isn’t possible.",
    href: "/treatments/wisdom-tooth-removal/",
  },
  {
    title: "Emergency care",
    desc: "Sudden pain, swelling or a broken tooth? Call us. We keep time for same-day emergencies.",
    href: "/treatments/emergency-dentist/",
  },
];

export const implantSteps = [
  {
    title: "Consultation & planning",
    desc: "A thorough examination and X-ray assessment to map your bone and plan the exact position of the implant.",
  },
  {
    title: "Implant placement",
    desc: "The titanium post is placed under local anaesthesia in a short, comfortable procedure, then left to fuse with the bone.",
  },
  {
    title: "Your new tooth",
    desc: "Once healed, a custom-matched crown is fixed on the implant, and you eat, speak and smile as before.",
  },
];

export const reviews = [
  {
    quote:
      "The dentist here is so caring and solved all my problems and guided me well throughout the process. The place is very hygienic and in a good area overall.",
    source: "Google review",
  },
  {
    quote: "Exceptional care, friendly staff, clean environment and efficient service.",
    source: "Google review",
  },
  {
    quote: "I consult her for regular checkups as well, the experience overall is very good.",
    source: "Google review",
  },
];
