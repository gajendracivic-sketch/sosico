import type { Faq } from "./seo";
import type { MediaKey } from "./media";

export type Market = {
  slug: string;
  path: string;
  country: string;
  photo: MediaKey;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  h1: string;
  intro: string;
  regions: { name: string; places: string[] }[];
  climate: { title: string; text: string }[];
  supply: { k: string; v: string }[];
  faqs: Faq[];
};

export const marketIndia: Market = {
  slug: "india",
  path: "/sports-flooring-india",
  country: "India",
  photo: "tennis",
  seoTitle: "Sports Flooring Manufacturer in India — Courts, Tracks & Indoor Floors",
  seoDescription:
    "Indian sports flooring manufacturer with a factory in Rajasthan: pickleball, tennis and basketball court coatings, PU running tracks, indoor PU and EPDM flooring supplied to contractors, schools and clubs across India.",
  keywords: [
    "sports flooring manufacturer in India",
    "sports flooring company India",
    "court flooring manufacturer India",
    "sports flooring Jaipur",
    "sports flooring Delhi",
    "sports flooring Mumbai",
    "sports flooring Bangalore",
    "synthetic court flooring India",
  ],
  h1: "Sports flooring manufacturer in India.",
  intro:
    "SOSICO manufactures complete sports surface systems at its factory in Reengus (Sikar), Rajasthan — from primer to line paint — and supplies contractors, schools, academies, clubs, builders and government projects across India.",
  regions: [
    { name: "North India", places: ["Jaipur", "Delhi NCR", "Gurugram", "Noida", "Chandigarh", "Lucknow", "Dehradun"] },
    { name: "West India", places: ["Mumbai", "Pune", "Ahmedabad", "Surat", "Udaipur", "Jodhpur", "Goa"] },
    { name: "South India", places: ["Bengaluru", "Hyderabad", "Chennai", "Kochi", "Coimbatore"] },
    { name: "East & Central India", places: ["Kolkata", "Bhubaneswar", "Indore", "Bhopal", "Raipur", "Patna"] },
  ],
  climate: [
    { title: "Summer heat & UV", text: "UV-stabilised acrylic and aliphatic PU finishes protect colour in high-UV regions of Rajasthan, Gujarat and central India." },
    { title: "Monsoon & drainage", text: "A 1:100 slope, cured base and water-based coats applied in the right weather window keep courts free of birdbaths and peeling." },
    { title: "Dust & heavy use", text: "Higher sand loading and extra colour coats give public, school and residential courts a longer life." },
  ],
  supply: [
    { k: "Factory", v: "RIICO Industrial Area, Reengus, Rajasthan" },
    { k: "Dispatch", v: "Pails, drums and bags by road to all Indian states" },
    { k: "Documents", v: "TDS, SDS and batch certificates with every order" },
    { k: "Support", v: "Application guidance and site technical support for contractors" },
  ],
  faqs: [
    {
      q: "Who manufactures sports flooring in India?",
      a: "SOSICO INDIA PVT. LTD. manufactures acrylic court coatings, polyurethane track and indoor systems and EPDM / SBR rubber products at its factory in Reengus (Sikar), Rajasthan, and supplies them across India.",
    },
    {
      q: "Do you supply sports flooring materials outside Rajasthan?",
      a: "Yes. Materials are dispatched by road to all Indian states, and contractors receive data sheets, quantities and application guidance for each project.",
    },
    {
      q: "Which sports surfaces do you make?",
      a: "Pickleball, tennis and basketball court systems, synthetic running tracks, indoor PU floors for badminton and volleyball, and EPDM / SBR rubber surfacing for playgrounds and jogging tracks.",
    },
    {
      q: "How do I get a quotation for a sports court in India?",
      a: "Share the sport, court size and location through the inquiry form, WhatsApp or phone. We reply with the recommended system, material quantities, pricing and delivery options.",
    },
  ],
};

export const marketUae: Market = {
  slug: "uae",
  path: "/sports-flooring-dubai",
  country: "United Arab Emirates",
  photo: "pickleball",
  seoTitle: "Sports Flooring Supplier in Dubai & UAE — Pickleball, Tennis, Tracks",
  seoDescription:
    "Sports flooring systems for Dubai, Abu Dhabi, Sharjah and the wider UAE: heat-resistant acrylic pickleball, tennis and basketball courts, PU running tracks, indoor PU and EPDM flooring, manufactured by SOSICO in India.",
  keywords: [
    "sports flooring Dubai",
    "sports flooring company UAE",
    "pickleball court Dubai",
    "tennis court flooring Dubai",
    "basketball court flooring UAE",
    "running track Dubai",
    "EPDM flooring Dubai",
    "sports flooring Abu Dhabi",
    "sports flooring Sharjah",
  ],
  h1: "Sports flooring for Dubai & the UAE.",
  intro:
    "SOSICO supplies complete court, track and indoor sports surface systems to contractors, developers, schools and clubs across the UAE — manufactured in India and engineered for Gulf heat and sun.",
  regions: [
    { name: "Dubai", places: ["Dubai Marina", "Jumeirah", "Al Barsha", "Dubai Sports City", "Al Quoz", "Deira", "Dubai South"] },
    { name: "Abu Dhabi", places: ["Abu Dhabi City", "Al Reem", "Khalifa City", "Al Ain"] },
    { name: "Northern Emirates", places: ["Sharjah", "Ajman", "Ras Al Khaimah", "Umm Al Quwain", "Fujairah"] },
  ],
  climate: [
    { title: "Extreme surface heat", text: "Lighter court colours and UV-stable binders reduce heat build-up and fading under strong Gulf sun." },
    { title: "Sand & wind", text: "Textured colour coats and EPDM wear layers are chosen for abrasion resistance where sand is blown onto courts." },
    { title: "Cool-hour application", text: "Our application guidance recommends early mornings and cooler months so your contractor's coats cure correctly." },
  ],
  supply: [
    { k: "Shipping", v: "Container loads from India to Jebel Ali and other UAE ports" },
    { k: "Incoterms", v: "EXW, FOB or CIF as required" },
    { k: "Documents", v: "TDS, SDS, batch certificates and export paperwork" },
    { k: "Contact", v: "WhatsApp +971-552901513 for UAE enquiries" },
  ],
  faqs: [
    {
      q: "Do you supply sports flooring in Dubai?",
      a: "Yes. SOSICO supplies pickleball, tennis and basketball court systems, PU running tracks, indoor PU floors and EPDM rubber flooring to projects in Dubai and across the UAE.",
    },
    {
      q: "Which court surface works best in UAE heat?",
      a: "UV-stable acrylic systems in lighter colours, applied in cooler hours on a well-prepared base, perform well in Gulf conditions. Our team helps choose colours and build-ups for each site.",
    },
    {
      q: "How are materials delivered to the UAE?",
      a: "Materials are manufactured in India and shipped in containers to UAE ports, with export documents, data sheets and batch certificates.",
    },
    {
      q: "How can I contact SOSICO from the UAE?",
      a: "Message us on WhatsApp at +971-552901513, email info@sosicoindia.com or use the inquiry form on this website.",
    },
  ],
};

export const marketsList = [marketIndia, marketUae];
