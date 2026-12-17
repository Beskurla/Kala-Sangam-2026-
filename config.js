

window.SITE_CONFIG = {

  pageTitle: "Karthika High School – Talent Show 2026 | Invitation",

  /* ---------- LOGO (edit here) ----------
     Put your logo in the images folder and write its path.
     If the file is missing, no logo is shown (nothing breaks).
     Shown on: the cover screen, the top of the hero, the competitions page, the footer. */
  logo: {
    image: "images/KHS/LOGO",
    alt: "Karthika High School logo",
    showOnCover: true,
    showInHero: true,
    showOnCompetitionsPage: true,
    showInFooter: true,
  },


  


  cover: {
    presentedBy: "Presented by",
    school: "Karthika High School & JR. Collage",
    title: "Kala Sangam 2026",
    city: "Kurla · Mumbai",
    invitedText: "You are invited",
    buttonText: "Tap to open",
  },

  
  hero: {
    image: "images/KHS/kalasangam.png", // big background photo (optional)
    eyebrow: "Bharat Education Society's\nKarthika High School & Junior Collage presents",
    title: "Kala Sangam 2026",
    scrollText: "Scroll down",
  },


  invitation: {
    eyebrow: "You are cordially invited",
    headline: "You are cordially invited to the Karthika High School & Jr.Collage's  Kala Sangam 2026",
    about:
      "This year's Talent Show is a spirited school-wide competition where students take the stage to show their skills, creativity and confidence in front of a panel of judges and a cheering audience. Every participant will compete for top honours, and every performer will be celebrated for their courage, effort and hard work. Come, be part of an unforgettable celebration of young talent.",
    image: "images/KHS/khs.jpeg", // photo of the school building (optional)
    imageAlt: "khs invitition	",
    orientation: "portrait",
  },

  scratch: {
    title: "Scratch to reveal the dates",
    dates: "21 · 22 · 23",
    monthYear: "October 2026",
    timeNote: "", 
    hint: "Rub across the gold with your finger",
  },

  countdown: {
    title: "Countdown to the Talent Show",
    target: "2026-10-21T09:00:00+05:30",
    endedText: "The Kala Sangam has begun — see you there!",
  },

 
  highlights: [
    { icon: "★", text: "Young Talent" },
    { icon: "⚖", text: "Expert Judging" },
    { icon: "♥", text: "Cheering Crowd" },
  ],

  quote: "We cordially invite all students, parents and teachers to attend and cheer on our performers.",


  talentShow2025: {
    title: "KHS Talent Show 2025",
    subtitle: "A look back at last year's unforgettable stage",
    description:
      "Last year's Talent Show filled our hall with energy, applause and proud smiles. Here are some of the moments we will always remember.",

    /* IMAGE CAROUSEL — your special / favourite photos.
       Add as many as you like. Each item is either a path string
       or an object with a caption:  { src: "images/ts2025/a.jpg", caption: "Opening act" } */
    carouselTitle: "Highlights",
    carouselAutoplayMs: 4000, // set 0 to turn auto-slide off
    carousel: [
      { src: "images/2025/image_1.png", caption: "" },
      { src: "images/2025/image_2.png", caption: "" },
      { src: "images/2025/image3.png", caption: "" },
      { src: "images/2025/image_4.png", caption: "" },
    ],

   
    galleryTitle: "More moments",
    gallery: [
         "images/Certificates/image_1.jpeg",
      "images/Certificates/image_2.jpeg",
      "images/Certificates/image_3.jpeg",
      "images/Certificates/image_4.jpeg",
      "images/Certificates/image_5.png",
 
    ],
  },

  /* ---------- COMPETITIONS ----------
     Used by the "Competitions" section on the main page (teaser, 2 photos)
     and by the full page competitions.html.
     To add an event: copy one { name, category, ... } line inside a day.
     category must match an "id" in categories below.
     std (optional) shows a small "Std ..." tag; note (optional) shows a line of detail. */
  competitions: {
    /* Teaser section on the main page */
    teaser: {
      eyebrow: "Show your talent",
      title: "Competitions",
      description:
        "From art and craft to stage performances and coding, there is something for every student. Explore every event, date and standard.",
      photos: [
        { src: "images/KHS/567th.jpeg", caption: "" },
        { src: "images/KHS/8910th.jpeg", caption: "" },
      ],
      buttonText: "View all competitions",
    },

    /* Full competitions page */
    page: {
      title: "Competitions",
      eyebrow: "Karthika High School · Kala Sangam 2026",
      intro:
        "Three days of creativity, skill and performance. Pick a day to see its events, or filter by type.",
      backText: "← Back to invitation",
      allLabel: "All",
      eventsWord: "events",
      footerNote: "Karthika High School Talent Show 2026",
    },

    /* Event types (used for the filter chips and card colours) */
    categories: [
      { id: "art", label: "Art & Craft", icon: "🎨" },
      { id: "style", label: "Style & Beauty", icon: "💅" },
      { id: "stage", label: "Stage & Fun", icon: "🎭" },
      { id: "tech", label: "Tech & Brain", icon: "💻" },
    ],

    /* The days */
    days: [
      {
        id: "day1",
        date: "21st December",
        standards: "Std 5th, 6th & 7th",
        events: [
          { name: "Clay Modeling", category: "art" },
          { name: "Best out of Waste", category: "art" },
          { name: "Toran", category: "art" },
          { name: "Button Art", category: "art" },
          { name: "Fun with Numbers", category: "tech" },
          { name: "Diya / Pot Painting", category: "art" },
          { name: "Flower Arrangement", category: "art", note: "Natural / Artificial" },
          { name: "Fancy Dress", category: "stage" },
          { name: "Mehendi", category: "style" },
          { name: "Rangoli", category: "art", note: "Theme: Save Earth" },
          { name: "Excel Champs", category: "tech", std: "Std 5th & 6th" },
          { name: "Code-a-Thon (Python)", category: "tech", std: "Std 7th" },
        ],
      },
      {
        id: "day2",
        date: "22nd December",
        standards: "Std 8th, 9th & 10th",
        events: [
          { name: "Mehendi", category: "style" },
          { name: "Velvet Wire Art", category: "art" },
          { name: "T-Shirt Painting", category: "art" },
          { name: "Best out of Waste", category: "art" },
          { name: "Magic Tricks", category: "stage" },
          { name: "Cake Decoration", category: "art" },
          { name: "Embroidery on Cotton Cloth", category: "art" },
          { name: "Hair Style / Nail Art", category: "style" },
          { name: "Fancy Dress", category: "stage" },
          { name: "Rangoli", category: "art", note: "Theme: Global Warming" },
          { name: "Code-a-Thon", category: "tech", std: "Std 8th" },
          { name: "Web Design Wizards", category: "tech", std: "Std 9th & 10th", note: "HTML & CSS" },
        ],
      },
      {
        id: "day3",
        date: "23rd December",
        standards: "",
        events: [
          { name: "Dance Performance", category: "stage", note: "Solo Dance" },
          { name: "Instrumental Music", category: "stage" },
        ],
      },
    ],
  },

  venue: {
    title: "Venue & Directions",
    name: "Karthika High School & JR.Collage",
    addressLines: [
      "7, New Hall Road, Friends Colony,",
      "Christian Gaon, Kurla West, Kurla,",
      "Mumbai, Maharashtra 400070",
    ],
    mapsLink:
      "https://maps.google.com/?q=Karthika+High+School+7+New+Hall+Road+Friends+Colony+Christian+Gaon+Kurla+West+Mumbai+Maharashtra+400070",
    mapsButtonText: "View on Google Maps",
  },


  footer: "Karthika High School & JR.Collage  Talent Show 2026 · Website Created by H.O.D KHS IT Department and Swaraj Nerlekar (8th C) ",
};
