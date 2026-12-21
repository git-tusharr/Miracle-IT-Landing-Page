/**
 * MIRACLE IT CAREER ACADEMY — CENTRAL CONFIGURATION
 */

export const SITE_CONFIG = {
  // Business Identity
  academyName: "Miracle IT Career Academy",
  tagline: "Career-Focused IT Learning & Practical Guidance",
  city: "Bhopal",
  state: "Madhya Pradesh",

  // Contact Details
  phone: "+917880003127",
  phoneDisplay: "+91 78800 03127",
  bhopalLandline: "0755-4907790",
  email: "info@miracleinfoserv.com",

  whatsapp: "+917880003127",
  whatsappDisplay: "+91 78800 03127",
  whatsappDefaultMessage: "Hello Miracle IT, I want to book a free career counselling visit in Bhopal.",

  // Physical Location & Directions [M.P. Nagar, Bhopal Main Campus]
  locationHub: "M.P. Nagar, Bhopal",
  address: "Plot No.80, 3rd Floor, Aakriti Complex, Zone-2, M.P.Nagar, Bhopal, M.P.",
  addressShort: "Zone-2, M.P. Nagar, Bhopal (M.P.)",
  landmark: "Near Sargam Cinema & Chetak Bridge • Aakriti Complex Zone-2",

  // Google Maps & Directions Link
  directionsUrl: "https://maps.google.com/?q=Plot+No.80,+Aakriti+Complex,+Zone-2,+M.P.+Nagar,+Bhopal",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14668.618683504856!2d77.4300!3d23.2330!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c4266395b0577%3A0xe54d8689ff8dbf9!2sMaharana+Pratap+Nagar%2C+Bhopal%2C+Madhya+Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",

  // Visiting & Operating Hours
  counsellingHours: "Monday to Saturday: 10:00 AM – 7:00 PM (Sunday by appointment)",
  batchTimings: "Morning, Afternoon & Weekend Batches Available",

  // All Training Centers & Regional Network
  centers: [
    {
      city: "Bhopal",
      type: "Main Campus & Head Office",
      address: "Plot No.80, 3rd Floor, Aakriti Complex, Zone-2, M.P.Nagar, Bhopal, M.P.",
      phone: "0755-4907790",
      mapUrl: "https://maps.google.com/?q=Plot+No.80,+Aakriti+Complex,+Zone-2,+M.P.+Nagar,+Bhopal"
    },
    {
      city: "Jabalpur",
      type: "Regional Center",
      address: "2nd Floor, In front of Maruti Suzuki Showroom, Jabalpur Hospital Road, Napier Town, Jabalpur, M.P.",
      phone: "0761-4920378",
      mapUrl: "https://maps.google.com/?q=Miracle+IT+Career+Academy,+Jabalpur+Hospital+Road,+Napier+Town,+Jabalpur,+Madhya+Pradesh"
    },
    {
      city: "Gwalior",
      type: "Regional Center",
      address: "A-8, 201, 2nd Floor, Opp. Aditya College, City Center, Gwalior, M.P.",
      phone: "0751-4901188",
      mapUrl: "https://maps.google.com/?q=Miracle+IT+Career+Academy,+A-8,+201,+City+Center,+Gwalior,+Madhya+Pradesh"
    },
    {
      city: "Ratlam",
      type: "Regional Center",
      address: "76, B-Plaza, First Floor, T.I.Y Road Corner, Above Raymond Showroom, Station Road, Ratlam, M.P.",
      phone: "07412-403025",
      mapUrl: "https://maps.google.com/?q=Miracle+IT+Career+Academy,+76,+B-Plaza,+Station+Road,+Ratlam,+Madhya+Pradesh"
    },
    {
      city: "Ujjain",
      type: "Regional Center",
      address: "301, 3rd Floor, Mahakaal Kanak, Malipura, Dewas Gate, Ujjain, M.P.",
      phone: "0734-4030236",
      mapUrl: "https://maps.google.com/?q=Miracle+IT+Career+Academy,+301,+Mahakaal+Kanak,+Malipura,+Dewas+Gate,+Ujjain,+Madhya+Pradesh"
    },
    {
      city: "Nagpur",
      type: "Regional Center",
      address: "Plot No. 12, 1st Floor, Near Sitabuldi Metro Interchange, Wardha Road, Sitabuldi, Nagpur, Maharashtra",
      phone: "0712-2550188",
      mapUrl: "https://maps.google.com/?q=Miracle+IT+Career+Academy,+Nagpur,+Maharashtra"
    }
  ],

  googleScriptUrl: "https://script.google.com/macros/s/AKfycbyMkZtOwDdkUDARaL16YADv4DocQMN3WG-K0-2qD20_q467nGbqIjfwht9414gjDJhh/exec",
  spreadsheetId: "1S2NJv_zpO1Uo7iBf3kCotJigzz5zck6I3QVb5nwBpkA",
  sheetName: "Leads",
  apiBaseUrl: "/api/counselling",

  urls: {
    home: "/",
    counsellingLanding: "/",
    visitPage: "/visit-bhopal/",
    thankYou: "/thank-you/",
    courses: {
      fullStack: "/full-stack-course-bhopal/",
      dataAnalytics: "/data-analytics-course-bhopal/",
      aiMl: "/ai-ml-course-bhopal/",
      cybersecurity: "/cybersecurity-course-bhopal/",
      cloudDevops: "/cloud-devops-course-bhopal/"
    }
  }
};

export function getWhatsAppUrl(customMessage) {
  const msg = encodeURIComponent(customMessage || SITE_CONFIG.whatsappDefaultMessage);
  const cleanNumber = SITE_CONFIG.whatsapp.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanNumber}?text=${msg}`;
}

export function getPhoneUrl() {
  return `tel:${SITE_CONFIG.phone}`;
}

export function getDirectionsUrl() {
  return SITE_CONFIG.directionsUrl;
}
