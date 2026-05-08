export const clientData = {
  // 🌐 LANGUAGE SETTINGS
  languageSettings: {
    sinhalaEnabled: true, // Set to true to enable Sinhala mode
  },

  // 🎨 FONT CONFIGURATION
  fonts: {
    english: {
      heading: "'Playfair Display', serif",
      body: "'Montserrat', sans-serif",
      accent: "'Playfair Display', serif"
    },
    sinhala: {
      names: "var(--font-noto-serif-sinhala), 'Sinha Sithumina', serif",
      heading: "var(--font-noto-serif-sinhala), 'Sinha Sithumina', serif",
      body: "var(--font-noto-sinhala), sans-serif",
      accent: "var(--font-noto-serif-sinhala), 'Sinha Sithumina', serif"
    }
  },

  // 📝 ENGLISH CONTENT
  contentEN: {
    hero: {
      welcomeText: "We are getting married",
      groomName: "Kasun",
      brideName: "Nethmi",
      heroImages: {
        mobile: "https://images.pexels.com/photos/36813779/pexels-photo-36813779.jpeg",
        desktop: "https://images.pexels.com/photos/36813782/pexels-photo-36813782.jpeg"
      }
    },
    couple: {
      groom: {
        role: "The Groom",
        fullName: "Kasun Perera",
        description: "With love and deep gratitude, I look forward to a lifetime of standing beside you sharing dreams, building a home, and growing together through every season of life.",
      },
      bride: {
        role: "The Bride",
        fullName: "Nethmi Silva",
        description: "With all my heart, I look forward to a lifetime of love, laughter, and gentle moments walking hand in hand with my best friend and forever partner.",
      }
    },
    story: {
      title: "Our Love Story",
      description: "It all started with a simple hello. Over the years, our bond grew stronger through countless adventures, shared dreams, and endless laughter. Now, we are ready to take the next step together.",
    },
    timeline: {
      sectionTitle: "Event Timeline",
      items: [
        { time: "08:30 AM", title: "Guest Arrival", description: "Welcome drinks and finding your seats." },
        { time: "09:15 AM", title: "Ceremony", description: "The exchange of vows and rings." },
        { time: "11:00 AM", title: "Cocktail Hour", description: "Light refreshments and photography." },
        { time: "12:30 PM", title: "Lunch", description: "A grand feast to celebrate the occasion." },
        { time: "02:30 PM", title: "Party", description: "Music, dancing, and making memories." },
        { time: "05:00 PM", title: "Going Away", description: "The couple departs for their honeymoon." }
      ]
    },
    location: {
      sectionTitle: "When & Where",
      venueName: "The Grand Hotel",
      address: "123 Wedding Lane, Colombo",
      duration: "09:00 AM - 05:00 PM",
      labels: {
        marker: "Wedding Location",
        maps: "Open in Maps",
        calendar: "Add to Calendar"
      }
    },
    rsvp: {
      sectionTitle: "We Would Be Delighted By Your Presence",
      subtitle: "Kindly respond by November 15th, 2026",
      labels: {
        name: "Full Name",
        phone: "Phone Number",
        attendance: "Will you attend?",
        accept: "Joyfully Accept",
        decline: "Regretfully Decline",
        guests: "Guests Attending",
        food: "Food Preferences",
        allergies: "Allergies (if any)",
        message: "Message for the couple",
        submit: "Send via WhatsApp"
      },
      placeholders: {
        name: "Kasun Silva",
        phone: "+94 76 978 5263",
        allergies: "e.g. Peanuts, Dairy...",
        message: "Leave a message for the couple..."
      },
      errors: {
        required: "Please provide both your name and phone number.",
        attendance: "Please select whether you will attend."
      },
      foodOptions: ["Vegetarian", "Non-Veg", "Non-Pork", "Non-Beef"]
    },
    footer: {
      tagLine: "\"A celebration of love, laughter & forever\""
    }
  },

  // 📝 SINHALA CONTENT (Skeleton - User will edit these later)
  contentSI: {
    hero: {
      welcomeText: "අපගේ විවාහ මංගල්‍යයට ඔබ සැම සාදරයෙන් පිළිගනිමු",
      groomName: "කසුන්", 
      brideName: "නෙත්මි",
      weddingDate: "2026 නොවැම්බර් 15",
      location: "කොළඹ, ශ්‍රී ලංකාව",
      heroImages: {
        mobile: "https://images.pexels.com/photos/36813779/pexels-photo-36813779.jpeg",
        desktop: "https://images.pexels.com/photos/36813782/pexels-photo-36813782.jpeg"
      },
      countdownLabels: {
        days: "දින",
        hours: "පැය",
        mins: "මිනිත්තු",
        secs: "තත්පර"
      },
      dateLabels: {
        Sunday: "ඉරිදා",
        Monday: "සඳුදා",
        Tuesday: "අඟහරුවාදා",
        Wednesday: "බදාදා",
        Thursday: "බ්‍රහස්පතින්දා",
        Friday: "සිකුරාදා",
        Saturday: "සෙනසුරාදා",
        Jan: "ජනවාරි",
        Feb: "පෙබරවාරි",
        Mar: "මාර්තු",
        Apr: "අප්‍රේල්",
        May: "මැයි",
        Jun: "ජූනි",
        Jul: "ජූලි",
        Aug: "අගෝස්තු",
        Sep: "සැප්තැම්බර්",
        Oct: "ඔක්තෝබර්",
        Nov: "නොවැම්බර්",
        Dec: "දෙසැම්බර්"
      }
    },
    couple: {
      groom: {
        role: "මනාලයා",
        fullName: "කසුන් පෙරේරා",
        description: "ආදරය සහ ගැඹුරු අවබෝධයෙන් යුතුව, ඔබ අසලින්ම සිටිමින් සිහින බෙදා ගනිමින්, ජීවිතයේ සෑම කාල පරිච්ඡේදයක් පුරාම ඔබ සමඟ එකට දිවි ගෙවීමට මම බලාපොරොත්තු වෙමි.",
      },
      bride: {
        role: "මනාලිය",
        fullName: "නෙත්මි සිල්වා",
        description: "මගේ මුළු හදවතින්ම, මගේ හොඳම මිතුරා සහ සදාකාලික සහකරු සමඟ අත්වැල් බැඳගෙන ආදරය, සිනහව සහ මෘදු මොහොතවල් පිරුණු ජීවිතයක් මම බලාපොරොත්තු වෙමි.",
      }
    },
    story: {
      title: "අපේ ආදර කතාව",
      description: "ඒ සියල්ල ආරම්භ වූයේ සරල වැරදි කෙටි පණිවිඩයකිනි. වසර ගණනාවක් පුරා, ගණන් කළ නොහැකි වික්‍රමාන්විතයන්, බෙදාගත් සිහින සහ නිමක් නැති සිනහව හරහා අපගේ බැඳීම ශක්තිමත් විය. දැන්, අපි එක්ව ඊළඟ පියවර ගැනීමට සූදානම්.",
    },
    timeline: {
      sectionTitle: "වැඩසටහන් පෙළගැස්ම",
      items: [
        { time: "පෙ.ව. 08:30", title: "අමුත්තන්ගේ පැමිණීම", description: "පිළිගැනීමේ බීම සහ ඔබේ අසුන් පනවා ගැනීම." },
        { time: "පෙ.ව. 09:15", title: "විවාහ උත්සවය", description: "පොරොන්දු සහ මුදු හුවමාරු කර ගැනීම." },
        { time: "පෙ.ව. 11:00", title: "සුහද හමුව", description: "සංග්‍රහ සහ ඡායාරූප ගැනීම." },
        { time: "ප.ව. 12:30", title: "දිවා ආහාරය", description: "උත්සවය සැමරීම සඳහා භෝජන සංග්‍රහය." },
        { time: "ප.ව. 02:30", title: "සාදය", description: "සංගීතය, නැටුම් සහ මතකයන් නිර්මාණය කිරීම." },
        { time: "ප.ව. 05:00", title: "පිටත්ව යාම", description: "අඹුසැමි යුවළ ඔවුන්ගේ මධුසමය සඳහා පිටත්ව යාම." }
      ]
    },
    location: {
      sectionTitle: "කවදාද සහ කොහේද..?",
      venueName: "The Grand Hotel",
      address: "නො. 123 විවාහ මාවත, කොළඹ",
      duration: "පෙ.ව. 09:00 - ප.ව. 05:00",
      labels: {
        marker: "විවාහ ස්ථානය",
        maps: "සිතියම බලන්න",
        calendar: "දින දර්ශනයට එක් කරන්න"
      }
    },
    gallery: {
      sectionTitle: "මතක සටහන්"
    },
    rsvp: {
      sectionTitle: "කාරුණිකව ආරාධනා කරමි... ",
      subtitle: "කරුණාකර 2026 නොවැම්බර් 15 වන දිනට පෙර ප්‍රතිචාර දක්වන්න",
      labels: {
        name: "සම්පූර්ණ නම",
        phone: "දුරකථන අංකය",
        attendance: "ඔබ සහභාගී වන්නේද?",
        accept: "සතුටින් පිළිගනිමි",
        decline: "කණගාටුවෙන් ප්‍රතික්ෂේප කරමි",
        guests: "සහභාගී වන අමුත්තන් ගණන",
        food: "ආහාර මනාපයන්",
        allergies: "ආසාත්මිකතා (ඇත්නම්)",
        message: "යුවළ සඳහා පණිවිඩයක්",
        submit: "WhatsApp මඟින් යවන්න"
      },
      placeholders: {
        name: "කසුන් සිල්වා",
        phone: "+94 76 978 5263",
        allergies: "උදා: රටකජු, කිරි නිෂ්පාදන...",
        message: "යුවළ සඳහා පණිවිඩයක් තබන්න..."
      },
      errors: {
        required: "කරුණාකර ඔබේ නම සහ දුරකථන අංකය ඇතුළත් කරන්න.",
        attendance: "කරුණාකර ඔබ සහභාගී වන්නේද නැද්ද යන්න තෝරන්න."
      },
      foodOptions: ["නිර්මාංශ", "නිර්මාංශ නොවන", "ඌරු මස් රහිත", "හරක් මස් රහිත"]
    },
    footer: {
      tagLine: "\"හමුවෙමු... ආදරය, සිනහව සහ සදාකාලික බැඳීමක සැමරුමකින්...\""
    },
    status: {
      loading: "A NEW BEGINNING",
      audioMute: "නිශ්ශබ්ද කරන්න",
      audioUnmute: "සංගීතය ක්‍රියාත්මක කරන්න"
    }
  },

  // ⚙️ SYSTEM SETTINGS (Static data)
  weddingDate: "2026-12-15T09:00:00",
  weddingTime: "09:00 AM",
  whatsappNumber: "94768638725",
  
  location: {
    lat: "6.927079",
    lng: "79.861244",
    googleMapsUrl: "https://maps.google.com/?q=The+Grand+Hotel+Colombo",
    embedMapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126743.63162584166!2d79.77380313880625!3d6.921833527637841!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae253d10f7a7003%3A0x320b2e4d32d3838d!2sColombo!5e0!3m2!1sen!2slk!4v1714732644265!5m2!1sen!2slk",
  },

  couple: {
    groom: {
      image: "https://i.pinimg.com/736x/07/7e/b0/077eb0d57dba17ca3892ad7c47874390.jpg",
      socials: { instagram: "https://instagram.com/kasun", facebook: "https://facebook.com/kasun" }
    },
    bride: {
      image: "https://i.pinimg.com/736x/f8/e5/ad/f8e5ad85f42656d7f338437a55d11b72.jpg",
      socials: { instagram: "https://instagram.com/nethmi", facebook: "https://facebook.com/nethmi" }
    }
  },

  gallery: [
    "https://i.pinimg.com/1200x/63/bd/e5/63bde5d2d866f990192cb12ecf576128.jpg",
    "https://i.pinimg.com/1200x/c7/2c/f8/c72cf80f9f782c1b7306aa8d952ea4a3.jpg",
    "https://i.pinimg.com/1200x/24/c0/47/24c047cc66fc9be947d29091de000c07.jpg",
    "https://i.pinimg.com/1200x/c9/9d/f2/c99df2d61d085bf4ca15715f0270bc1c.jpg",
    "https://i.pinimg.com/1200x/e0/c5/9b/e0c59bfd773a27b1d979b7f5f540bd50.jpg",
    "https://i.pinimg.com/1200x/41/59/84/4159843aa177ee6dfe24d63a3eeb4afb.jpg",
    "https://i.pinimg.com/1200x/28/f8/22/28f822c6ff638c29f983298105409fcb.jpg",
    "https://i.pinimg.com/1200x/0f/99/86/0f9986e739743629c25c928651cfca8f.jpg",
    "https://i.pinimg.com/1200x/35/0a/2b/350a2b1fd1917f5dc8f37b97786810f9.jpg",
    "https://i.pinimg.com/1200x/c1/67/e2/c167e20158244e77795e4bdbb5647f3c.jpg",
    "https://i.pinimg.com/736x/43/86/81/4386810ca7d46fecbc1e533d194de40f.jpg",
    "https://i.pinimg.com/1200x/27/e9/62/27e96229be371eb73eba43cfaafa070a.jpg",
    "https://i.pinimg.com/736x/49/24/07/49240708c09d7b8043833103b8f82430.jpg",
    "https://i.pinimg.com/736x/cf/0f/4c/cf0f4c6fbd50bfbee3e369dfde1bf52e.jpg",
    "https://i.pinimg.com/736x/15/57/92/155792c754998dcd42d7a66319b7e6bf.jpg",
    "https://i.pinimg.com/736x/91/51/57/915157bff376e1a1f85d13a7937143b1.jpg",
  ],

  toggles: {
    showWelcomeText: false,
    showRSVP: true,
    showSocialLinks: true,
    showMusic: true,
    showLoveStory: true,
    showCountdown: true,
    showTimeline: true,
    showGallery: true,
  },

  theme: {
  primary: "#1E2D2B",
  secondary: "#C9A13B",
  accent: "#C9A13B",
  text: "#1E2D2B",
  background: "#F8F7F4",
},

  musicFile: "/audio/romantic-bg.mp3",
};
