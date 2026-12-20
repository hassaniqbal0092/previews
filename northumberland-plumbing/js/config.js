/*
 * PREVIEW SITE — Northumberland Plumbing Heating and Gas Services
 * ---------------------------------------------------------------------------
 * A sample website made by Hassan Iqbal to show the business what a site of
 * their own could look like. NOT their official website.
 *
 * Every business fact below comes from their public Facebook page and Google
 * listing (checked 2026-12-21). Nothing else is invented: no team, prices,
 * licence numbers, job counts or response-time promises.
 * ---------------------------------------------------------------------------
 */

window.SITE_CONFIG = {

  business: {
    name: "Northumberland Plumbing Heating and Gas Services",
    shortName: "Northumberland Plumbing",
    tagline: "Heating &amp; Gas",
    licenseNumber: "Gas Safe plumber &amp; heating engineer",
    insuranceNote: "Based in Cramlington, covering South East Northumberland",
    description:
      "Gas Safe plumber and heating engineer in Cramlington. Boilers, plumbing repairs, leaks, radiators, emergency callouts and CP12s. Fast, reliable, local.",
  },

  contact: {
    phoneDisplay: "07784 849009",
    phoneHref: "tel:+447784849009",
    smsHref: "sms:+447784849009",
    whatsappHref: "https://wa.me/447784849009",
    email: "",
    address: {
      street: "",
      city: "Cramlington",
      state: "Northumberland",
      zip: "",
    },
    mapsLink: "https://www.google.com/maps/search/Northumberland+Plumbing+and+Gas+Cramlington",
    mapEmbedSrc: "https://www.google.com/maps?q=Cramlington,+Northumberland&output=embed",
  },

  hours: {
    regular: [
      { days: "Monday – Sunday", time: "Open 24 hours" },
    ],
    emergencyNote: "Emergency callouts available. Call any time.",
  },

  serviceArea: {
    primaryCity: "Cramlington",
    radiusNote: "Across Cramlington, Blyth, Seaton Delaval, Seghill, Bedlington and surrounding areas",
    towns: [
      { name: "Cramlington" },
      { name: "Blyth" },
      { name: "Seaton Delaval" },
      { name: "Seghill" },
      { name: "Bedlington" },
      { name: "Surrounding areas" },
    ],
  },

  stats: {
    licensedInsured: "Gas Safe",
    googleRating: 5.0,
    googleReviewCount: 111,
  },

  services: [
    {
      id: "boiler-install",
      name: "New Boiler Installation",
      icon: "flame",
      emergency: false,
      shortDesc:
        "Replacing old or broken boilers with a modern combi, including full conversions from older system boiler setups.",
      covers: [
        "Combi boiler replacement",
        "System boiler to combi conversions",
        "A clear, detailed quote before work starts",
      ],
      whenToCall: "If your boiler has packed in, or it's old and you're thinking about replacing it.",
    },
    {
      id: "boiler-repair",
      name: "Boiler Repairs",
      icon: "wrenchShield",
      emergency: true,
      shortDesc:
        "No heating or hot water? Boiler faults diagnosed and fixed, and unsafe appliances made safe.",
      covers: [
        "No heating or no hot water",
        "Boiler breakdowns and faults",
        "Making unsafe appliances safe",
      ],
      whenToCall: "As soon as you lose heating or hot water. Emergency callouts available.",
    },
    {
      id: "gas-safety",
      name: "Gas Safety Certificates (CP12)",
      icon: "shield",
      emergency: false,
      shortDesc:
        "Gas safety checks and CP12 certificates, with all the checks and paperwork done for you.",
      covers: [
        "Landlord gas safety certificates (CP12)",
        "Gas appliance safety checks",
        "All paperwork completed",
      ],
      whenToCall: "When your yearly landlord certificate is due, or you want peace of mind on your gas appliances.",
    },
    {
      id: "leaks",
      name: "Leaks &amp; Plumbing Repairs",
      icon: "pipe",
      emergency: true,
      shortDesc:
        "Leaking pipes, taps and sinks fixed properly, with honest advice on what will and won't work.",
      covers: [
        "Leaking pipes, sinks and taps",
        "Under-sink pipework",
        "Outdoor taps",
      ],
      whenToCall: "If water is leaking, call straight away. Small drips are worth fixing before they get worse.",
    },
    {
      id: "radiators",
      name: "Radiators",
      icon: "faucet",
      emergency: false,
      shortDesc:
        "Radiator problems sorted, from cold radiators to fitting new ones.",
      covers: [
        "Radiators not heating up",
        "New or replacement radiators",
        "Leaking radiators and valves",
      ],
      whenToCall: "When a radiator stays cold, leaks, or you want to upgrade.",
    },
    {
      id: "emergency",
      name: "Emergency Callouts",
      icon: "bolt",
      emergency: true,
      shortDesc:
        "Open 24 hours for plumbing and heating emergencies across Cramlington and nearby.",
      covers: [
        "Burst or leaking pipes",
        "No heating or hot water",
        "Urgent gas appliance problems",
      ],
      whenToCall: "Any time, day or night. If you smell gas, call the National Gas Emergency line on 0800 111 999 first.",
    },
  ],

  testimonials: [
    {
      name: "Aimee R.",
      location: "Google review",
      rating: 5,
      service: "New combi boiler",
      text: "Shaun had a look at the job then sent a detailed quote which was competitive... He turned up on time and did the job to a high standard. Would recommend his company.",
    },
    {
      name: "Simon W.",
      location: "Google review",
      rating: 5,
      service: "System to combi conversion",
      text: "He did a great job at a good price, was professional and did the job to a good finish. I would definitely recommend.",
    },
    {
      name: "Sophie B.",
      location: "Google review",
      rating: 5,
      service: "Leak repair",
      text: "Great service from start to finish. Shaun was responsive and came round at the expected time, he gave honest advice... no more leaks :)",
    },
  ],

  social: {
    google: "https://www.google.com/maps/search/Northumberland+Plumbing+and+Gas+Cramlington",
    facebook: "https://www.facebook.com/profile.php?id=61554260195104",
    instagram: "",
  },

  // Brand colours: deep Northumberland blue with a warm boiler-flame accent.
  brand: {
    colors: {
      ink: "#14233A",
      inkSoft: "#34465F",
      surface: "#F4F6F9",
      surfaceAlt: "#E6EBF2",
      card: "#FFFFFF",
      accent: "#E2591B",
      accentDark: "#BF4710",
      safety: "#F5B335",
      steel: "#5A6878",
      success: "#2F7D4F",
      whatsapp: "#25D366",
      danger: "#C6302B",
      border: "#D5DDE7",
    },
    fontHeading: "'Oswald', 'Arial Narrow', sans-serif",
    fontBody: "'Inter', -apple-system, 'Segoe UI', sans-serif",
  },

  form: { endpoint: "" },
};
