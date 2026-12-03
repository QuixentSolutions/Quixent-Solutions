// Single source of truth for the "Our Products" section and /products/:slug pages.
//
// type "external": the product has its own website. Its card opens `website`
//                  in a new tab, and /products/<slug> redirects there.
// type "internal": no website of its own. Its card links to /products/<slug>,
//                  which renders the content below.
//
// screens: phone screenshots (status bar cropped off). `bar` = the colour of
// the top edge of that screenshot, so the drawn status bar blends in (default white).
//
// storeRedirect: true makes /products/<slug> work as a printed QR link. Opened
// directly on a phone, it sends Android to `playStore` and iPhone/iPad to
// `appStore` (see netlify/edge-functions/store-redirect.js). Desktops, and
// clicks inside the site, still get the product page. Its card also shows
// public/products/qr/<slug>.svg, a QR code of that link.
//
// To add a product: add an entry here and drop a square icon in
// public/products/<slug>.png. No component changes needed.

const PLAY = "https://play.google.com/store/apps/details?id=";

const products = [
  {
    slug: "onezy",
    type: "external",
    name: "Onezy",
    category: "Bookings",
    tagline: "Book easily. Anytime. Anywhere.",
    summary:
      "Appointment and slot booking for service businesses and their customers.",
    icon: "/products/onezy.png",
    website: "https://onezy.net/",
    playStore: `${PLAY}com.identifier.confirmslot`,
    appStore: "https://apps.apple.com/in/app/confirmslot/id6758349903",
    storeRedirect: true,
  },
  {
    slug: "equalbalance",
    type: "external",
    name: "EqualBalance",
    category: "Finance",
    tagline: "GST filing & tax compliance.",
    summary:
      "Simple GST filing and tax compliance for businesses.",
    icon: "/products/equalbalance.png",
    website: "https://equalbalance.in/",
    playStore: `${PLAY}com.quixentsolutions.taxdesk`,
    appStore: "https://apps.apple.com/in/app/taxdesk/id6768902189",
    storeRedirect: true,
  },
  {
    slug: "cooliego",
    type: "internal",
    name: "CoolieGo",
    category: "Workforce",
    accent: "#073A79",
    tagline: "Your community. Every service. One place.",
    summary:
      "Connects trade unions, store owners and workers to book, assign and track loading and transport work.",
    icon: "/products/cooliego.png",
    playStore: `${PLAY}com.quixent.cooliego`,
    screens: [
      { src: "/products/screens/cooliego/1.jpg", caption: "Pick your role" },
      { src: "/products/screens/cooliego/2.jpg", caption: "Union dashboard" },
      { src: "/products/screens/cooliego/3.jpg", caption: "Group chats" },
      { src: "/products/screens/cooliego/4.jpg", caption: "Bookings & schedule" },
    ],
    platforms: ["Android", "iOS"],
    overview: [
      "CoolieGo is a workforce platform for trade unions. Union leaders run their union in the app: they publish services and prices, approve member stores and workers, and register the union's vehicles.",
      "Stores book a service or hire a truck in a few taps and track the job until it's done. Workers get their tasks and trips on their phone and update progress as they go. Everyone signs in with their mobile number and an OTP. No passwords.",
    ],
    audiences: [
      {
        title: "Union Leaders",
        points: [
          "Register the union and complete KYC",
          "Publish services and prices",
          "Approve, invite or add stores and workers",
          "Accept bookings, assign workers and vehicles, verify finished work",
          "See reports across the union",
        ],
      },
      {
        title: "Store Owners",
        points: [
          "Join one or more unions",
          "See each union's services and prices",
          "Book a service or hire a truck",
          "Track the booking and confirm completion",
        ],
      },
      {
        title: "Workers",
        points: [
          "Register with KYC and join a union",
          "Accept jobs offered to all workers",
          "Start, update and complete tasks",
          "Drive assigned trips with live progress",
        ],
      },
    ],
    features: [
      { title: "Phone + OTP login", text: "One mobile number, one role. No passwords to remember." },
      { title: "Service catalogue", text: "Each union publishes its own services and prices." },
      { title: "Bookings & truck hire", text: "Stores book labour or vehicles and follow every step." },
      { title: "Smart assignment", text: "Assign chosen workers, or offer the job to all and pick from who accepts." },
      { title: "Trips & vehicles", text: "Register vehicles and assign a worker to drive each trip." },
      { title: "KYC & approvals", text: "Unions, stores and workers are verified before they go live." },
      { title: "Notifications", text: "Everyone is told the moment a booking or task changes." },
      { title: "Reports", text: "Union leaders see bookings, work done and earnings at a glance." },
    ],
    steps: [
      "Store books a service or hires a truck",
      "Union leader reviews and accepts",
      "Workers (and a vehicle) are assigned",
      "Workers complete the job and post updates",
      "Leader verifies, store confirms, booking closes",
    ],
  },
  {
    slug: "strideearn",
    type: "internal",
    name: "StrideEarn",
    category: "Health & Rewards",
    accent: "#D7263D",
    tagline: "Walk more. Earn rewards.",
    summary:
      "Turns your daily steps into points you spend as vouchers at partner outlets.",
    icon: "/products/strideearn.png",
    playStore: `${PLAY}com.strideearn.app`,
    storeRedirect: true, // Play Store only until the iOS app is live
    screens: [
      { src: "/products/screens/strideearn/1.jpg", caption: "Today’s steps", bar: "#df193c" },
      { src: "/products/screens/strideearn/2.jpg", caption: "Points & vouchers", bar: "#df193c" },
      { src: "/products/screens/strideearn/3.jpg", caption: "Redeem at outlets", bar: "#df193c" },
      { src: "/products/screens/strideearn/4.jpg", caption: "Simple phone login" },
    ],
    platforms: ["Android"],
    overview: [
      "StrideEarn rewards people for staying active. It reads your daily steps from your phone's health app, turns them into points automatically, and lets you spend those points as vouchers at registered partner outlets.",
      "There's nothing to claim by hand. Walk, and the points land in your wallet. To redeem, generate a short-lived code at the counter and the outlet applies your voucher to the bill. Points are rewards, never cash.",
    ],
    audiences: [
      {
        title: "Users",
        points: [
          "Track daily steps and activity",
          "Earn points automatically",
          "Keep points and vouchers in one wallet",
          "Redeem at partner outlets",
        ],
      },
      {
        title: "Partner Outlets",
        points: [
          "Register the outlet to accept vouchers",
          "Verify redeem codes at the counter",
          "See redemptions in the outlet's admin portal",
          "Bring active, health-minded customers in",
        ],
      },
    ],
    features: [
      { title: "Automatic step sync", text: "Reads steps from Google Health Connect / Apple Health." },
      { title: "Points wallet", text: "See your balance, history and earned vouchers in one place." },
      { title: "Auto vouchers", text: "Hit a milestone and the voucher is issued. No manual claim." },
      { title: "Secure redemption", text: "A one-time code, valid for 5 minutes, is used at the outlet." },
      { title: "Phone + OTP login", text: "Sign in with your mobile number in seconds." },
    ],
    steps: [
      "Walk with your phone or wearable",
      "Steps sync and convert to points",
      "Points turn into vouchers",
      "Show a redeem code at a partner outlet",
    ],
  },
  {
    slug: "turfspot",
    type: "internal",
    name: "TurfSpot",
    category: "Sports",
    accent: "#2E9B3A",
    tagline: "Find a turf. Book your slot.",
    summary:
      "Players discover nearby sports turfs and book hourly slots; owners list and manage their venues.",
    icon: "/products/turfspot.png",
    playStore: `${PLAY}com.turfspot.app`,
    appStore: "https://apps.apple.com/in/app/turfspot/id6813556865",
    storeRedirect: true,
    screens: [
      { src: "/products/screens/turfspot/1.jpg", caption: "Discover turfs" },
      { src: "/products/screens/turfspot/2.jpg", caption: "Turf details" },
      { src: "/products/screens/turfspot/3.jpg", caption: "My bookings" },
      { src: "/products/screens/turfspot/4.jpg", caption: "Owner dashboard" },
    ],
    platforms: ["Android", "iOS"],
    overview: [
      "TurfSpot makes booking a football, cricket or multi-sport turf as easy as booking a movie seat. Browse turfs by city or sport, check photos, amenities, prices and reviews, then pick a date and an open slot.",
      "Turf owners list their venues for free. Each listing is verified before it goes live. Owners then manage bookings, block slots for maintenance or events, and keep their pricing up to date from the same app.",
    ],
    audiences: [
      {
        title: "Players",
        points: [
          "Browse turfs by city, sport or distance",
          "See photos, amenities, pricing and reviews",
          "Book hourly slots in a few taps",
          "Manage upcoming and past bookings",
        ],
      },
      {
        title: "Turf Owners",
        points: [
          "List a venue (verified before it goes live)",
          "Confirm, cancel or mark no-shows",
          "Block slots for maintenance or events",
          "Book walk-in or phone customers too",
        ],
      },
    ],
    features: [
      { title: "Discover nearby", text: "Search, filter by sport or city, and switch between list and map." },
      { title: "Live slot grid", text: "See real availability by date and pick your duration." },
      { title: "Turf details", text: "Photos, amenities, surface type, pricing and reviews." },
      { title: "Pay at venue", text: "Book now and pay at the turf. No card needed in the app." },
      { title: "Owner dashboard", text: "All bookings, availability and edits in one tab." },
      { title: "Verified listings", text: "Every turf is reviewed before players can see it." },
    ],
    steps: [
      "Pick a city or tap \"Near me\"",
      "Choose a turf and check details",
      "Select a date, slot and duration",
      "Confirm and play",
    ],
  },
  {
    slug: "streetcart",
    type: "internal",
    name: "StreetCart",
    category: "Food",
    accent: "#F26A1B",
    tagline: "Find local stalls near you.",
    summary:
      "Discover the roadside food stalls around you, and give stall owners simple tools to take orders and bill.",
    icon: "/products/streetcart.png",
    playStore: `${PLAY}com.streeteats.app`,
    screens: [
      { src: "/products/screens/streetcart/1.jpg", caption: "Stalls near you", bar: "#f87115" },
      { src: "/products/screens/streetcart/2.jpg", caption: "Stall details" },
      { src: "/products/screens/streetcart/3.jpg", caption: "Menu & dishes" },
      { src: "/products/screens/streetcart/4.jpg", caption: "Manage your stalls" },
    ],
    platforms: ["Android", "iOS"],
    overview: [
      "The best food in town often comes from a cart with no signboard and no address. StreetCart puts these chai carts, dosa stalls and chaat counters on the map, so people nearby can find them, see the menu and read honest reviews.",
      "Stall owners register in under a minute: the app captures their location by GPS, with no address to type. Once the listing is approved, owners can also run their stall from the app: take orders, send them to the kitchen and print bills.",
    ],
    audiences: [
      {
        title: "Food Lovers",
        points: [
          "See stalls near you on a map or list",
          "Search by dish, even by voice",
          "Filter veg-only",
          "Read and write reviews, save favourites",
        ],
      },
      {
        title: "Stall Owners",
        points: [
          "Register with one-tap GPS location",
          "Add menu, photos and opening hours",
          "Take dine-in and parcel orders",
          "Kitchen queue, billing and printed receipts",
        ],
      },
    ],
    features: [
      { title: "Nearby discovery", text: "Stalls around you, sorted by distance, on map or list." },
      { title: "Dish categories", text: "Browse by what you're craving, from dosa to chaat." },
      { title: "Voice search", text: "Just say the dish you want." },
      { title: "Trusted reviews", text: "Only signed-in customers can review, so ratings stay real." },
      { title: "Approved listings", text: "Every stall is checked before it goes live." },
      { title: "Stall billing", text: "Orders, kitchen queue, biller and receipt printing for staff." },
      { title: "Staff roles", text: "Add your chef, food runner and biller by mobile number." },
      { title: "Refer & share", text: "Invite friends with your own referral code." },
    ],
    steps: [
      "Allow location",
      "See stalls near you",
      "Open a stall to view the menu and reviews",
      "Go eat, then leave a review",
    ],
  },
  {
    slug: "ansora",
    type: "internal",
    name: "Ansora",
    category: "Relationships",
    accent: "#C8102E",
    tagline: "Discover your compatibility, together.",
    summary:
      "A private space for two people to answer questions together and explore their match score.",
    icon: "/products/ansora.png",
    playStore: `${PLAY}com.quixentsolutions.ansora`,
    screens: [
      { src: "/products/screens/ansora/1.jpg", caption: "Private & simple", bar: "#ffffff" },
      { src: "/products/screens/ansora/2.jpg", caption: "Connect with a code", bar: "#c80f2e" },
      { src: "/products/screens/ansora/3.jpg", caption: "Compatibility score", bar: "#c80f2e" },
      { src: "/products/screens/ansora/4.jpg", caption: "Private chat", bar: "#c80f2e" },
    ],
    platforms: ["Android", "iOS"],
    overview: [
      "Ansora is a private space for two people who are getting to know each other. One person shares a code, the other enters it, and the two are connected: no public profiles, no swiping, no strangers.",
      "Both answer the same set of compatibility questions. Ansora then shows a match score with a breakdown of where you align and where you differ. That gives you something real to talk about in the app's private chat.",
    ],
    audiences: [
      {
        title: "Couples & families",
        points: [
          "Couples who are just starting to talk",
          "Families exploring a proposed match",
          "Partners who want to know each other better",
        ],
      },
    ],
    features: [
      { title: "Private pairing", text: "Connect with one person using a shared code. Nobody else sees you." },
      { title: "Compatibility quiz", text: "Answer thoughtful questions about values, lifestyle and goals." },
      { title: "Match score", text: "A compatibility percentage with a clear breakdown." },
      { title: "In-app chat", text: "Message your connected partner without sharing your number." },
      { title: "Simple profile", text: "Name, age range, city and a short bio. Nothing more." },
      { title: "Phone + OTP login", text: "Secure sign-in with your mobile number." },
    ],
    steps: [
      "Set up your profile",
      "Share your code, or enter your partner's",
      "Both answer the questions",
      "See your compatibility score and chat",
    ],
  },
  {
    slug: "steelconnect",
    type: "internal",
    name: "Steel Connect",
    category: "Field Operations",
    accent: "#E8490F",
    tagline: "Branding sites, inspections and loyalty in one app.",
    summary:
      "A field-management app for a TMT steel brand: branding sites, inspections, dealers and bar-bender loyalty.",
    icon: "/products/steelconnect.png",
    playStore: `${PLAY}com.company.steel`,
    screens: [
      { src: "/products/screens/steelconnect/1.jpg", caption: "Super Admin dashboard", bar: "#a72e01" },
      { src: "/products/screens/steelconnect/2.jpg", caption: "Inspector dashboard", bar: "#ca3e03" },
      { src: "/products/screens/steelconnect/3.jpg", caption: "Area Sales Officer", bar: "#f86b33" },
      { src: "/products/screens/steelconnect/4.jpg", caption: "Issue stamp cards", bar: "#f96c36" },
    ],
    platforms: ["Android", "iOS"],
    overview: [
      "Steel Connect is a role-based field app built for a TMT steel manufacturer. The head office creates vendors and invoices for Outdoor and Retail branding work. Inspectors in the field then record every branded site with its photos, measurements, map location and dates.",
      "The same app runs the brand's loyalty programme. Area sales officers manage dealers and issue stamp cards to bar benders, the masons who choose the steel on site. Bar benders track their stamps and redeem gifts.",
    ],
    audiences: [
      {
        title: "Super Admin",
        points: [
          "Create vendors under Outdoor or Retail branding",
          "Raise invoices inside each vendor",
          "Assign inspectors to invoices",
          "Manage users, see all sites and reports",
        ],
      },
      {
        title: "Inspectors",
        points: [
          "See assigned invoices by brand type",
          "Create sites with photos and map link",
          "Record size, wall type, owner and dates",
          "Expire an invoice when work is complete",
        ],
      },
      {
        title: "Area Sales Officers",
        points: [
          "Create and manage dealers",
          "Issue stamp cards to bar benders",
          "Approve gift redemptions",
        ],
      },
      {
        title: "Bar Benders",
        points: [
          "View their stamp card",
          "Track stamp progress",
          "Submit gift redemptions",
        ],
      },
    ],
    features: [
      { title: "Outdoor & Retail branding", text: "Every vendor, invoice and site is organised by brand type." },
      { title: "Site documentation", text: "Photos, map link, dimensions with auto-calculated area, and dates." },
      { title: "Inspection reminders", text: "Retail check dates are auto-set 90 days after installation." },
      { title: "Loyalty stamp cards", text: "Digital stamp cards and gift redemption for bar benders." },
      { title: "Role-based dashboards", text: "Four roles, each seeing only what they need." },
      { title: "OTP & biometric login", text: "Phone OTP, then fingerprint or Face ID." },
      { title: "Light & dark mode", text: "Comfortable to use outdoors and indoors." },
      { title: "Works in the field", text: "Built for phones, so sites are captured on the spot." },
    ],
    steps: [
      "Admin creates a vendor",
      "Admin raises an invoice and assigns an inspector",
      "Inspector adds and documents sites",
      "Inspector expires the invoice when done",
    ],
  },
  {
    slug: "quicksend",
    type: "internal",
    name: "QuickSend",
    category: "Utilities",
    accent: "#6750A4",
    tagline: "Text instantly without saving contacts.",
    summary:
      "Send a WhatsApp message to any number without adding it to your contacts.",
    icon: "/products/quicksend.png",
    playStore: `${PLAY}com.quixentapps.quicksendinstantly`,
    screens: [
      { src: "/products/screens/quicksend/1.jpg", caption: "Enter any number", bar: "#b0e0e6" },
      { src: "/products/screens/quicksend/2.jpg", caption: "Pick any country", bar: "#000000" },
      { src: "/products/screens/quicksend/3.jpg", caption: "Type & send", bar: "#b0e0e6" },
    ],
    platforms: ["Android"],
    overview: [
      "Tired of saving contacts just to send one WhatsApp message? With QuickSend you enter the number, type your message and tap send. WhatsApp opens the chat straight away, and nothing is added to your contacts.",
      "It's ideal for one-off chats with cab drivers, handymen or delivery partners. Paste a number copied from anywhere, pick the country code, and you're done. Your contact list and your WhatsApp stay private and clutter-free.",
    ],
    audiences: [
      {
        title: "Anyone on WhatsApp",
        points: [
          "Message cab drivers, handymen and deliveries",
          "Reply to a number from an SMS, email or website",
          "Reach customers or leads without saving them",
          "Keep your contact list clean and private",
        ],
      },
    ],
    features: [
      { title: "No contact needed", text: "Message any number without saving it first." },
      { title: "Opens WhatsApp instantly", text: "One tap takes you straight into the chat." },
      { title: "Copy & paste numbers", text: "Paste a number copied from anywhere." },
      { title: "Every country code", text: "Search and pick any country from the list." },
      { title: "Pre-type your message", text: "Write the message first; it's ready when WhatsApp opens." },
      { title: "Free & simple", text: "One screen, no sign-up, no hassle." },
    ],
    steps: [
      "Pick the country code",
      "Enter or paste the number",
      "Type your message",
      "Tap send and WhatsApp opens the chat",
    ],
  },
];

export const getProduct = (slug) => products.find((p) => p.slug === slug);

export default products;
