/* ==========================================================================
   config.js  —  EDIT THIS FILE to change text, dates and PHOTOS.
   You never need to touch app.js or styles.css for normal changes.

   HOW TO ADD PHOTOS
   1. Copy your photos into the "images" folder next to index.html
      (create the folder if it doesn't exist).
   2. Write the file path below, e.g.  "images/school.jpg"
   3. Any photo that is missing or has a wrong path shows a neat
      placeholder box, so the page never looks broken.
   ========================================================================== */

window.SITE_CONFIG = {
  /* ---------- Browser tab title ---------- */
  pageTitle: "Karthika High School – Talent Show 2026 | Invitation",

  /* ---------- Optional background music ----------
     Put an mp3 in the same folder and write its name, e.g. "song.mp3".
     Leave as "" for no music. It starts when the guest taps "Tap to open". */
  music: "",

  /* ---------- Cover screen ("Tap to open") ---------- */
  cover: {
    presentedBy: "Presented by",
    school: "Karthika High School",
    title: "Talent Show 2026",
    city: "Kurla · Mumbai",
    invitedText: "You are invited",
    buttonText: "Tap to open",
  },

  /* ---------- Hero (first screen after opening) ---------- */
  hero: {
    image: "images/KHS/khs.jpg", // big background photo (optional)
    eyebrow: "Karthika High School",
    title: "Talent Show 2026",
    scrollText: "Scroll down",
  },

  /* ---------- Invitation text (shown ABOVE the scratch card) ---------- */
  invitation: {
    eyebrow: "You are cordially invited",
    headline: "You are cordially invited to the Karthika High School's Talent Show 2026",
    about:
      "This year's Talent Show is a spirited school-wide competition where students take the stage to show their skills, creativity and confidence in front of a panel of judges and a cheering audience. Every participant will compete for top honours, and every performer will be celebrated for their courage, effort and hard work. Come, be part of an unforgettable celebration of young talent.",
    image: "images/KHS/khs.png", // photo of the school building (optional)
    imageAlt: "Karthika High School building",
  },

  /* ---------- Scratch card ---------- */
  scratch: {
    title: "Scratch to reveal the dates",
    dates: "21 · 22 · 23",
    monthYear: "October 2026",
    timeNote: "", // e.g. "From 11 AM onwards" (leave "" to hide)
    hint: "Rub across the gold with your finger",
  },

  /* ---------- Countdown ----------
     Date/time is in India Standard Time (+05:30). */
  countdown: {
    title: "Countdown to the Talent Show",
    target: "2026-10-21T09:00:00+05:30",
    endedText: "The Talent Show has begun — see you there!",
  },

  /* ---------- Three highlight tiles ---------- */
  highlights: [
    { icon: "★", text: "Young Talent" },
    { icon: "⚖", text: "Expert Judging" },
    { icon: "♥", text: "Cheering Crowd" },
  ],

  /* ---------- Closing quote ---------- */
  quote: "We cordially invite all students, parents and teachers to attend and cheer on our performers.",

  /* ---------- KHS Talent Show 2025 section ---------- */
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

    /* PHOTO GALLERY — a grid of more photos (tap a photo to enlarge). */
    galleryTitle: "More moments",
    gallery: [
      "images/Certificates/image_1.jpeg",
      "images/Certificates/image_2.jpeg",
      "images/Certificates/image_3.jpeg",
      "images/Certificates/image_4.jpeg",
      "images/Certificates/image_5.png"
 
    ],
  },

  /* ---------- Venue ---------- */
  venue: {
    title: "Venue & Directions",
    name: "Karthika High School",
    addressLines: [
      "7, New Hall Road, Friends Colony,",
      "Christian Gaon, Kurla West, Kurla,",
      "Mumbai, Maharashtra 400070",
    ],
    mapsLink:
      "https://maps.google.com/?q=Karthika+High+School+7+New+Hall+Road+Friends+Colony+Christian+Gaon+Kurla+West+Mumbai+Maharashtra+400070",
    mapsButtonText: "View on Google Maps",
  },

  /* ---------- Footer ---------- */
  footer: "Karthika High School Talent Show 2026 · Website Created by KHS IT Department ",
};
