// All website text that changes often lives here.
export const PHONE = '+91 99524 40512';
export const PHONE_LINK = 'tel:+919952440512';
export const EMAIL = 'nishutechnologysolutions@gmail.com';

export const whatsappLink = (text) =>
  'https://wa.me/919952440512' + (text ? `?text=${encodeURIComponent(text)}` : '');

export const NAV = [
  ['#services', 'Services'],
  ['#projects', 'Projects'],
  ['#experience', 'Experience'],
  ['#process', 'How we work'],
  ['#about', 'About'],
];

// Sample phone screens shown in the hero section.
export const SAMPLES = {
  Boutique: { name: 'Your Boutique', head: 'New arrivals for the festive season', button: 'Order on WhatsApp', color: '#b81d5b', soft: '#fbe9f0',
    items: [['Silk sarees', 'View'], ['Blouse stitching', 'Book'], ["Kids' wear", 'View'], ['Pay online', 'UPI']] },
  Catering: { name: 'Your Catering', head: 'Feasts for weddings and functions', button: 'Ask for a quote', color: '#a8480c', soft: '#fcefe4',
    items: [['Wedding menu', 'View'], ['Birthday packages', 'View'], ['Check your date', 'Book'], ['Photo gallery', 'Open']] },
  Clinic: { name: 'Your Dental Clinic', head: 'Book your visit without waiting', button: 'Book on WhatsApp', color: '#0b6e86', soft: '#e4f3f6',
    items: [['Cleaning', 'Book'], ['Root canal', 'Book'], ['Doctor and timings', 'View'], ['Directions', 'Map']] },
  Interiors: { name: 'Your Interiors', head: 'See our finished homes and kitchens', button: 'Request a site visit', color: '#5a4a2f', soft: '#f2eee4',
    items: [['Modular kitchens', 'View'], ['Living rooms', 'View'], ['Office interiors', 'View'], ['Site visit', 'Book']] },
  Coaching: { name: 'Your Academy', head: 'Admissions open for the new batch', button: 'Enquire now', color: '#3d3aa8', soft: '#eceafb',
    items: [['Courses', 'View'], ['Batch timings', 'View'], ['Online test', 'Start'], ['Fee payment', 'Pay']] },
};

export const SERVICES = [
  ['Business website', 'Mobile-friendly pages for your products or services, an enquiry form and a WhatsApp button.', 'Customers can find and contact you.'],
  ['Online shop', 'Product catalogue, cart, orders and an admin screen you manage yourself.', 'You can sell beyond your shop.'],
  ['Online payments', 'Razorpay or CC Avenue setup, payment checks and duplicate charge handling.', 'Your orders and money match.'],
  ['WhatsApp and follow-up tools', 'Messages to customers who agreed to receive them, campaign scheduling and lead tracking.', 'You do not miss enquiries.'],
  ['Faster software', 'Fixing slow pages, slow reports and slow database queries.', 'Your staff and customers wait less.'],
  ['Reports and cloud cost', 'Sales dashboards, Excel export, and a review of your AWS server and database use.', 'You see your numbers and avoid waste.'],
];

export const EXPERIENCE = [
  ['Savings and payment platforms', 'APIs for financial transactions, payment reconciliation and secure login.'],
  ['Online education', 'Course management, video streaming, online exams and subscription billing.'],
  ['Office tools', 'Payroll and attendance modules.'],
  ['Telecalling and messaging', 'WhatsApp messaging, campaign scheduling and lead tracking.'],
  ['Large data', 'Reports and data archiving for systems with millions of records.'],
];

export const STEPS = [
  ['Call', '10 minutes to understand what you need.'],
  ['Plan', 'A written list of work, price and delivery date.'],
  ['Start', 'You pay a 50% advance and the work begins.'],
  ['Updates', 'You see the progress while it is being built.'],
  ['Go live', 'You check the work, then your site goes online.'],
];

export const TOOLS = [
  ['Website screens', 'React, Vue.js, HTML, CSS'],
  ['Server side', 'Java, Spring Boot, Node.js, Python'],
  ['Databases', 'MongoDB, PostgreSQL, MySQL, Redis'],
  ['Cloud and security', 'AWS, Docker, GitHub Actions, secure login, user roles, activity logs'],
];

export const FAQ = [
  ['How much does a website cost?', 'It depends on the pages and features. After a short call you get the price in writing, before any work starts.'],
  ['How long does it take?', 'Your written plan includes a delivery date based on your list of work.'],
  ['Will it work on mobile?', 'Yes. Every page is designed for phones first and also works on computers.'],
  ['I am not in Madurai. Can we still work together?', 'Yes. We can talk on phone or WhatsApp and share progress online.'],
  ['What do I need to start?', 'Your business name, what you sell, a few photos and your contact details.'],
];

export const BUSINESS_TYPES = ['Boutique or shop', 'Catering or food', 'Clinic', 'Interiors or construction', 'Coaching or training', 'Other'];

// Projects section. "image" matches a picture in components/Projects.jsx.
export const PROJECTS = [
  {
    "title": "Personal finance tracker",
    "text": "Dashboard for income, expenses, wallets, budgets and savings goals. Front end demo.",
    "tech": "React, TypeScript",
    "image": "finance",
    "alt": "Finance dashboard with income, expense, savings and wallet cards"
  },
  {
    "title": "Bike consultancy system",
    "text": "Admin and user screens for vehicle stock, expenses and profit and loss reports.",
    "tech": "React, Node.js, MongoDB",
    "image": "bike",
    "alt": "Bike consultancy dashboard with stock, sales and revenue"
  },
  {
    "title": "Document chatbot",
    "text": "Upload a PDF and ask questions. Answers come from the document, with page numbers.",
    "tech": "React, Node.js, MongoDB vector search",
    "image": "chatbot",
    "alt": "Chat screen answering a question from a PDF with page numbers"
  },
  {
    "title": "Employee management system",
    "text": "Login with admin and user roles. Admin approves or rejects users and views salary details.",
    "tech": "React, Node.js",
    "image": "employee",
    "alt": "Design of an admin dashboard with employee list and approve and reject buttons",
    "preview": true
  },
  {
    "title": "Clothing online store",
    "text": "A client project. Product page with colour-wise prices, size choice, cart, wishlist and reward points.",
    "image": "store",
    "alt": "Design of a clothing product page with colours, sizes, cart and reward points",
    "preview": true
  },
  {
    "title": "Mobile billing app",
    "text": "Offline Android billing for a small shop: bills, daily sales and Excel export.",
    "tech": "React Native, TypeScript, SQLite",
    "image": "billing",
    "alt": "Design of three billing app screens: sales, new bill and bill list",
    "preview": true
  }
];

export const GITHUB = 'https://github.com/Naveen3873';
