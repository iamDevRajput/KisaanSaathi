const dotenv = require("dotenv");
const connectDB = require("./config/db");
const { Scheme } = require("./models/schemesModel");
const { Expert } = require("./models/expertsModel");

dotenv.config();

const schemes = [
  {
    id: 1,
    nameEn: "PM Kisan Samman Nidhi",
    nameHi: "पीएम किसान सम्मान निधि",
    description: "Direct income support of ₹6000/year to all landholding farmer families.",
    highlightPrefix: "₹",
    highlight: "6,000",
    category: "SUBSIDY",
    requiredDocs: ["Aadhaar Card", "Bank Account", "Land Records"],
    moreDocsCount: 0,
    link: "https://pmkisan.gov.in/",
    eligibility: { state: ["All"], landHolding: ["Marginal", "Small", "Large"], category: ["All"], gender: ["All"] },
  },
  {
    id: 2,
    nameEn: "Paramparagat Krishi Vikas Yojana (PKVY)",
    nameHi: "परंपरागत कृषि विकास योजना",
    description: "Financial assistance of ₹50,000/hectare for organic farming over 3 years.",
    highlightPrefix: "₹",
    highlight: "50,000/Ha",
    category: "SUBSIDY",
    requiredDocs: ["Aadhaar Card", "Land Records"],
    moreDocsCount: 1,
    link: "https://pgsindia-ncof.gov.in/PKVY/index.aspx",
    eligibility: { state: ["All"], landHolding: ["Marginal", "Small", "Large"], category: ["All"], gender: ["All"] },
  },
  {
    id: 3,
    nameEn: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
    nameHi: "प्रधानमंत्री फसल बीमा योजना",
    description: "Comprehensive crop insurance at highly subsidized premium rates.",
    highlightPrefix: "Premium: ",
    highlight: "1.5%-2%",
    category: "INSURANCE",
    requiredDocs: ["Aadhaar Card", "Bank Account", "Sowing Certificate"],
    moreDocsCount: 1,
    link: "https://pmfby.gov.in/",
    eligibility: { state: ["All"], landHolding: ["Marginal", "Small", "Large"], category: ["All"], gender: ["All"] },
  },
  {
    id: 4,
    nameEn: "Kisan Credit Card (KCC)",
    nameHi: "किसान क्रेडिट कार्ड",
    description: "Easy, collateral-free credit up to ₹1.6 lakh, total limits up to ₹3 lakh.",
    highlightPrefix: "Loan up to ",
    highlight: "₹3.0L",
    category: "LOAN",
    requiredDocs: ["Aadhaar Card", "PAN Card", "Land Records"],
    moreDocsCount: 1,
    link: "https://sbi.co.in/web/agri-rural/agriculture-banking/crop-loan/kisan-credit-card",
    eligibility: { state: ["All"], landHolding: ["Marginal", "Small", "Large"], category: ["All"], gender: ["All"] },
  },
  {
    id: 5,
    nameEn: "PM Krishi Sinchayee Yojana (PMKSY) - Micro Irrigation",
    nameHi: "पीएम कृषि सिंचाई योजना",
    description: "Heavy subsidies on installing drip and sprinkler irrigation systems.",
    highlightPrefix: "Subsidy: ",
    highlight: "55-90%",
    category: "IRRIGATION",
    requiredDocs: ["Aadhaar Card", "Land Records", "Bank Account"],
    moreDocsCount: 0,
    link: "https://pmksy.gov.in/",
    eligibility: { state: ["All"], landHolding: ["Marginal", "Small", "Large"], category: ["All"], gender: ["All"] },
  },
];

const experts = [
  {
    id: "exp-001",
    name: "Dr. Rajesh Kumar",
    title: "Senior Agronomist",
    avatar: "https://i.pravatar.cc/150?img=12",
    location: "Meerut, UP",
    organization: "KVK Meerut",
    isOnline: true,
    isKVKFree: true,
    rating: 4.9,
    totalReviews: 234,
    totalSessions: 1240,
    responseTime: "< 2 hrs",
    languages: ["Hindi", "English", "Punjabi"],
    experience: "15 years",
    specializations: ["Wheat", "Mustard", "Soil Health"],
    cropsCovered: ["Wheat", "Mustard", "Barley"],
    consultationFee: 0,
    about: "15 years experience in wheat and oilseed crops. Expert in modern farming techniques and soil health management.",
    achievements: ["Best KVK Expert Award 2023", "1000+ farmers helped", "Published 12 research papers"],
    qualifications: ["Ph.D Agriculture, BHU Varanasi", "15 Years of practical experience"],
    availability: {
      Mon: ["09:00", "10:00", "11:00", "14:00", "15:00"],
      Tue: ["09:00", "11:00", "14:00", "16:00"],
      Wed: ["10:00", "11:00", "15:00"],
      Thu: ["09:00", "10:00", "14:00", "15:00", "16:00"],
      Fri: ["09:00", "11:00", "13:00", "14:00"],
      Sat: ["10:00", "11:00"],
      Sun: [],
    },
    reviews: [
      { author: "Suresh Yadav", rating: 5, text: "Very helpful, explained everything in simple Hindi.", date: "Mar 2026" },
      { author: "Ramawati Devi", rating: 5, text: "Excellent advisor. Free consultation from KVK is a great initiative.", date: "Feb 2026" },
    ],
  },
  {
    id: "exp-002",
    name: "Ramesh Singh",
    title: "Organic Farming Consultant",
    avatar: "https://i.pravatar.cc/150?img=33",
    location: "Lucknow, UP",
    organization: "Kheti Vikas NGO",
    isOnline: true,
    isKVKFree: false,
    rating: 4.9,
    totalReviews: 340,
    totalSessions: 1560,
    responseTime: "< 3 hrs",
    languages: ["Hindi", "Awadhi"],
    experience: "8 years",
    specializations: ["Organic Farming", "Vegetables", "Pulses"],
    cropsCovered: ["Vegetables", "Fruits", "Pulses"],
    consultationFee: 49,
    about: "Dedicated organic farming consultant helping small farmers transition to sustainable, chemical-free agriculture.",
    achievements: ["Helped 500+ farmers go organic", "State Award for Agriculture 2022", "Certified by ICAR"],
    qualifications: ["M.Sc Agriculture, NDUAT Faizabad", "Certified Organic Farming Trainer"],
    availability: {
      Mon: ["10:00", "11:00", "14:00"],
      Tue: ["09:00", "10:00", "15:00", "16:00"],
      Wed: ["11:00", "14:00", "15:00"],
      Thu: ["10:00", "11:00", "14:00"],
      Fri: ["09:00", "10:00", "16:00"],
      Sat: ["10:00", "12:00"],
      Sun: [],
    },
    reviews: [
      { author: "Geeta Patel", rating: 5, text: "He helped me completely switch to organic methods.", date: "Mar 2026" },
      { author: "Om Prakash", rating: 5, text: "Very knowledgeable and patient.", date: "Feb 2026" },
    ],
  },
];

async function seed() {
  try {
    await connectDB();
    await Scheme.deleteMany();
    await Expert.deleteMany();

    await Scheme.insertMany(schemes);
    await Expert.insertMany(experts);

    console.log("✅ Database seed completed: schemes and experts have been refreshed.");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seed failed:", error);
    process.exit(1);
  }
}

seed();
