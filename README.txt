WAYAN BEAN WEBSITE
==================

FILES
- index.html: website structure and contact details
- style.css: responsive styling and animations
- script.js: product catalogue, mobile menu and WhatsApp forms
- assets/wayan-bean-logo-transparent.png: transparent version of supplied logo
- assets/coffee-hero-background.webp: supplied full-screen coffee landing background

HOW TO OPEN
1. Extract the ZIP file.
2. Open index.html in Chrome, Edge or Firefox.
3. Internet connection is needed for Google Fonts and the remote coffee product photographs.

WHATSAPP
The enquiry forms use the WhatsApp number configured in script.js:
const WHATSAPP_NUMBER = "8589900277";
WhatsApp opens with a pre-filled message. The visitor must press Send in WhatsApp.

EDIT CONTACT DETAILS
Open index.html and search for:
- info@wayanbean.com
- www.wayanbean.com
Replace these sample contact details with your official business email and website if different.
Location is currently Dubai, United Arab Emirates.

ADD OR EDIT PRODUCTS
Open script.js and find the PRODUCTS array near the top.
Copy one product object and edit:
- id: unique short identifier
- name: product name
- category: small category label
- description: product description
- image: image URL or local path such as assets/my-coffee.jpg
- tag: product card label

To use your own product image, copy the image into the assets folder and set image to "assets/your-image.jpg".

SOCIAL MEDIA
Footer social icons currently use # placeholders. Replace each href="#" in index.html with your Instagram, Facebook and LinkedIn profile URLs.

LOGO
The supplied logo background has been made transparent and saved as a PNG in assets.


LATEST INTERACTION UPDATE
- Scroll-triggered reveal effects for page sections and product cards.
- Active navigation highlight while scrolling.
- Fixed header compact state while scrolling.
- Mobile menu closes after selection or Escape key.
- Footer Back to top link scrolls smoothly to the top.
- Floating WhatsApp contact has a professional prompt:
  "Need coffee beans or sourcing support? Chat with Wayan Bean"
- WhatsApp opens with a pre-filled business enquiry message.

NAVBAR LOGO UPDATE
- Increased navbar logo size slightly for improved visibility.
- Preserved the transparent logo and proportional scaling.
- Adjusted header height to keep the larger logo comfortably aligned.
