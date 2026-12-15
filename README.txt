KHS TALENT SHOW 2026 - INVITATION WEBSITE
==========================================

HOW TO VIEW
  Double-click index.html (needs an internet connection to load React and fonts).

FOLDER STRUCTURE
  index.html                  The page (no need to edit)
  config.js                   EDIT THIS: all text, dates, links and photo paths
  css/styles.css              Colours, fonts and layout
  js/app.js                   The React code (scratch card, carousel, countdown)
  images/                     Put your photos here
    hero.jpg                  Big background photo on the first screen (optional)
    school.jpg                School building photo (optional)
    talent-show-2025/         Photos for the KHS Talent Show 2025 section

HOW TO ADD PHOTOS
  1. Copy your photos into the images folder (or images/talent-show-2025).
  2. Open config.js and write the path, for example "images/school.jpg".
  3. Carousel photos: edit the "carousel" list under talentShow2025.
     Gallery photos:  edit the "gallery" list under talentShow2025.
  Add or remove lines freely. A missing photo shows a placeholder box.

OTHER THINGS YOU CAN CHANGE IN config.js
  - scratch.dates / scratch.monthYear / scratch.timeNote   (the revealed date)
  - countdown.target                                        (countdown date and time)
  - venue.addressLines / venue.mapsLink                     (venue and Google Maps link)
  - music                                                   (e.g. "song.mp3", optional)

NOTE
  The countdown date is 21 October 2026, 9:00 AM IST. Update it in config.js
  if the date changes.

PUBLISHING FREE ON GITHUB PAGES
  Upload this whole folder to a GitHub repository, then turn on
  Settings > Pages > Deploy from branch (main, root).
