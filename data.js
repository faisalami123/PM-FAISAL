// ================== বাংলা ডাটাবেস ==================
const symptoms_bn = {
    "মাথা ব্যথা": {
      causes: ["স্ট্রেস", "ঘুমের অভাব", "চোখের সমস্যা"],
      doctor: "নিউরোলজিস্ট",
      home: ["বিশ্রাম", "পানি পান", "হালকা ব্যথানাশক"],
      warning: "৩ দিনের বেশি হলে ডাক্তার দেখান"
    },
    "কাশি": {
      causes: ["ঠান্ডা", "অ্যালার্জি", "ইনফেকশন"],
      doctor: "মেডিসিন স্পেশালিস্ট",
      home: ["গরম পানি পান", "বাষ্প গ্রহণ"],
      warning: "দীর্ঘস্থায়ী হলে ডাক্তার দেখান"
    },
    "পেট ব্যথা": {
      causes: ["অম্বল", "গ্যাস", "সংক্রমণ"],
      doctor: "গ্যাস্ট্রোএন্টেরোলজিস্ট",
      home: ["হালকা খাবার", "পানি পান"],
      warning: "তীব্র ব্যথা হলে ডাক্তার দেখান"
    },
    "জ্বর": {
      causes: ["ভাইরাস", "ব্যাকটেরিয়া সংক্রমণ"],
      doctor: "মেডিসিন স্পেশালিস্ট",
      home: ["বিশ্রাম", "পানি পান"],
      warning: "১০২°F এর বেশি হলে ডাক্তার দেখান"
    },
    "ডায়রিয়া": {
      causes: ["দূষিত খাবার", "সংক্রমণ"],
      doctor: "গ্যাস্ট্রোএন্টেরোলজিস্ট",
      home: ["ORS পান করুন", "হালকা খাবার"],
      warning: "ডিহাইড্রেশন হলে ডাক্তার দেখান"
    },
    "বমি": {
      causes: ["ফুড পয়জনিং", "গ্যাস্ট্রিক"],
      doctor: "মেডিসিন স্পেশালিস্ট",
      home: ["ORS পান করুন", "বিশ্রাম নিন"],
      warning: "অতিরিক্ত হলে ডাক্তার দেখান"
    },
    "শ্বাসকষ্ট": {
      causes: ["অ্যাজমা", "অ্যালার্জি", "হার্ট সমস্যা"],
      doctor: "পালমোনোলজিস্ট",
      home: ["ইনহেলার ব্যবহার করুন", "শান্ত থাকুন"],
      warning: "তীব্র হলে জরুরি বিভাগে যান"
    },
    "চর্মরোগ": {
      causes: ["অ্যালার্জি", "সংক্রমণ"],
      doctor: "ডার্মাটোলজিস্ট",
      home: ["অ্যান্টিহিস্টামিন", "পরিষ্কার রাখুন"],
      warning: "ছড়িয়ে পড়লে ডাক্তার দেখান"
    },
    "দাঁতের ব্যথা": {
      causes: ["ক্যাভিটি", "ইনফেকশন"],
      doctor: "ডেন্টিস্ট",
      home: ["লবণ পানি দিয়ে কুলকুচি", "পেইনকিলার"],
      warning: "দীর্ঘস্থায়ী হলে ডাক্তার দেখান"
    },
    "চোখের ব্যথা": {
      causes: ["চোখের চাপ", "ইনফেকশন"],
      doctor: "অপথালমোলজিস্ট",
      home: ["চোখ ধুয়ে নিন", "বিশ্রাম নিন"],
      warning: "দৃষ্টিশক্তি কমলে ডাক্তার দেখান"
    }
  };
  
  const firstAid_bn = {
    "কাটা": ["ক্ষত পরিষ্কার করুন", "অ্যান্টিসেপটিক লাগান", "ব্যান্ডেজ করুন"],
    "পোড়া": ["ঠান্ডা পানি দিন", "অ্যালোভেরা ব্যবহার করুন", "ডাক্তার দেখান যদি গুরুতর হয়"],
    "মাথায় আঘাত": ["বিশ্রাম নিন", "বরফ দিন", "অচেতন হলে ডাক্তার দেখান"]
  };
  
  // ================== English Database ==================
  const symptoms_en = {
    "Headache": {
      causes: ["Stress", "Lack of sleep", "Eye strain"],
      doctor: "Neurologist",
      home: ["Rest", "Drink water", "Mild painkiller"],
      warning: "See a doctor if it lasts more than 3 days"
    },
    "Cough": {
      causes: ["Cold", "Allergy", "Infection"],
      doctor: "Medicine Specialist",
      home: ["Drink warm water", "Steam inhalation"],
      warning: "See a doctor if persistent"
    },
    "Stomach Pain": {
      causes: ["Acidity", "Gas", "Infection"],
      doctor: "Gastroenterologist",
      home: ["Light food", "Drink water"],
      warning: "See a doctor if severe pain"
    },
    "Fever": {
      causes: ["Viral infection", "Bacterial infection"],
      doctor: "Medicine Specialist",
      home: ["Rest", "Drink water"],
      warning: "See a doctor if above 102°F"
    },
    "Diarrhea": {
      causes: ["Contaminated food", "Infection"],
      doctor: "Gastroenterologist",
      home: ["Drink ORS", "Light food"],
      warning: "See a doctor if dehydration occurs"
    },
    "Vomiting": {
      causes: ["Food poisoning", "Gastric"],
      doctor: "Medicine Specialist",
      home: ["Drink ORS", "Take rest"],
      warning: "See a doctor if excessive"
    },
    "Breathing Difficulty": {
      causes: ["Asthma", "Allergy", "Heart problem"],
      doctor: "Pulmonologist",
      home: ["Use inhaler", "Stay calm"],
      warning: "Go to ER if severe"
    },
    "Skin Rash": {
      causes: ["Allergy", "Infection"],
      doctor: "Dermatologist",
      home: ["Antihistamine", "Keep clean"],
      warning: "See a doctor if spreading"
    },
    "Toothache": {
      causes: ["Cavity", "Infection"],
      doctor: "Dentist",
      home: ["Salt water rinse", "Painkiller"],
      warning: "See a doctor if persistent"
    },
    "Eye Pain": {
      causes: ["Eye strain", "Infection"],
      doctor: "Ophthalmologist",
      home: ["Wash eyes", "Take rest"],
      warning: "See a doctor if vision decreases"
    }
  };
  
  const firstAid_en = {
    "Cut": ["Clean the wound", "Apply antiseptic", "Bandage it"],
    "Burn": ["Cool with water", "Use aloe vera", "See a doctor if severe"],
    "Head Injury": ["Take rest", "Apply ice", "See a doctor if unconscious"]
  };
  