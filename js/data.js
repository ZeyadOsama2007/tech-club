/* ==========================================================
   Sample data for the Tech Club portal
   (In a real deployment this could come from a database.)
   ========================================================== */
const EVENTS = [
  { id: 1, title: "Web Development Workshop", date: "2026-12-15", time: "10:00 AM", location: "Lab 3", category: "Workshop", seats: 40,
    description: "A hands-on workshop covering HTML, CSS and JavaScript. You will build and style a small responsive page from scratch. Bring your laptop." },
  { id: 2, title: "Introduction to Python", date: "2026-12-22", time: "11:00 AM", location: "Lab 1", category: "Workshop", seats: 35,
    description: "Learn the basics of Python: variables, loops, functions and simple projects. No prior experience needed." },
  { id: 3, title: "Cybersecurity Awareness Talk", date: "2027-01-05", time: "12:00 PM", location: "Main Hall", category: "Talk", seats: 120,
    description: "A guest speaker explains common online threats such as phishing and weak passwords, and how students can protect their accounts." },
  { id: 4, title: "24-Hour Hackathon", date: "2027-01-16", time: "09:00 AM", location: "Innovation Center", category: "Competition", seats: 60,
    description: "Teams of up to four students build a working prototype in 24 hours. Prizes for the top three teams and mentors available all day." },
  { id: 5, title: "Git & GitHub for Beginners", date: "2027-01-28", time: "10:30 AM", location: "Lab 2", category: "Workshop", seats: 40,
    description: "Learn version control: commits, branches, pull requests and how to publish a project on GitHub." },
  { id: 6, title: "Career Day: Meet the Industry", date: "2027-02-10", time: "01:00 PM", location: "Main Hall", category: "Talk", seats: 150,
    description: "Meet engineers and recruiters from local tech companies, ask questions about internships and get feedback on your CV." }
];

const NEWS = [
  { id: 1, title: "Tech Club opens registration for the new semester", date: "2026-12-01",
    summary: "New members can now join the club for the spring semester. Registration is free for all IT students.",
    content: "Tech Club has opened registration for the new semester. All Information Technology students can join for free and take part in workshops, talks and competitions. Members also get priority seats at every event and access to the club's learning resources." },
  { id: 2, title: "Our team won second place at the regional coding contest", date: "2026-11-20",
    summary: "Three club members represented the university and finished second out of 18 teams.",
    content: "Three Tech Club members represented the university at the regional coding contest and finished second out of 18 teams. The team solved seven of ten problems in four hours. The club congratulates them and plans a practice session for anyone who wants to compete next year." },
  { id: 3, title: "New partnership with the Innovation Center", date: "2026-11-08",
    summary: "Club members can now use the Innovation Center for project work on selected days.",
    content: "The club signed an agreement with the Innovation Center. Members can book workspace on selected days to work on projects, use 3D printers and attend mentoring sessions with experienced engineers." },
  { id: 4, title: "Workshop recap: Building your first website", date: "2026-10-25",
    summary: "More than 45 students attended last month's workshop and published their first pages.",
    content: "More than 45 students attended our first web workshop of the year. Each participant built a personal page and learned how to use the browser developer tools. Slides and code from the session are available from the club committee." }
];

const MEMBERS = [
  { name: "Omar Hassan", role: "Club President", committee: "Management" },
  { name: "Mariam Adel", role: "Vice President", committee: "Management" },
  { name: "Youssef Khaled", role: "Events Lead", committee: "Events" },
  { name: "Nour Ibrahim", role: "Media Lead", committee: "Media" },
  { name: "Salma Mostafa", role: "Technical Lead", committee: "Technical" },
  { name: "Karim Fathy", role: "Treasurer", committee: "Management" },
  { name: "Farida Samir", role: "Content Writer", committee: "Media" },
  { name: "Ali Mahmoud", role: "Workshop Instructor", committee: "Technical" },
  { name: "Laila Ahmed", role: "Event Coordinator", committee: "Events" },
  { name: "Mostafa Tarek", role: "Web Developer", committee: "Technical" },
  { name: "Rana Magdy", role: "Graphic Designer", committee: "Media" },
  { name: "Hassan Saad", role: "Member", committee: "Events" }
];

const COMMITTEES = [
  { name: "Management", text: "Plans the club's year, manages the budget and communicates with the faculty." },
  { name: "Events", text: "Organizes workshops, talks and competitions, from booking rooms to welcoming guests." },
  { name: "Technical", text: "Prepares workshop material, mentors beginners and works on the club's own projects." },
  { name: "Media", text: "Designs posters, writes posts and takes photos of every club activity." }
];

const GALLERY = [
  { title: "Web workshop, October", cls: "c1" },
  { title: "Hackathon teams at work", cls: "c2" },
  { title: "Guest talk in the Main Hall", cls: "c3" },
  { title: "Regional contest team", cls: "c4" },
  { title: "Welcome day for new members", cls: "c5" },
  { title: "Python lab session", cls: "c6" }
];

const FAQS = [
  { q: "Who can join Tech Club?", a: "Any student at the university can join. Students of the Information Technology department get priority." },
  { q: "Is there a membership fee?", a: "No. Membership and all regular events are free." },
  { q: "Do I need programming experience?", a: "No. We run beginner workshops and every event states its level." },
  { q: "How do I register for an event?", a: "Open the Register page, choose the event, fill in the form and submit it. You will see a confirmation message right away." },
  { q: "Can I cancel my registration?", a: "Yes. Contact the Events committee through the Contact page so your seat can be given to someone else." },
  { q: "Do I get a certificate?", a: "Attendance certificates are given for workshops when you attend the full session." }
];

const TEAM = [
  { name: "زياد أسامة محي محمد علي", role: "Team Leader", leader: true },
  { name: "السيد حمادة السيد عبد المنعم", role: "Team Member" },
  { name: "هاجر احمد على عبد المجيد", role: "Team Member" },
  { name: "هاجر حسني ابراهيم علي", role: "Team Member" },
  { name: "احمد ناصر الشاطبي", role: "Team Member" }
];
