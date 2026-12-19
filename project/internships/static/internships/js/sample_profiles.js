// Fictional profiles keyed by the application IDs from P21.
const profiles = {
  "1": {
    "university": "Athens University of Economics and Business",
    "degree": "Marketing and Communication",
    "year": 3,
    "email": "eleni.markou@example.com",
    "skills": [
      "Copywriting",
      "Canva",
      "Excel"
    ],
    "message": "I planned a month of posts for our student society and compared link clicks across three formats. I would love to learn how Bloom Studio turns those insights into a campaign for a client."
  },
  "2": {
    "university": "Aristotle University of Thessaloniki",
    "degree": "Informatics",
    "year": 3,
    "email": "giorgos.papadopoulos@example.com",
    "skills": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "message": "I built an events calendar with keyboard navigation and a mobile layout for a student club. I want to work with your developers on accessibility testing and code reviews."
  },
  "3": {
    "university": "University of Piraeus",
    "degree": "Business Administration",
    "year": 3,
    "email": "katerina.ioannou@example.com",
    "skills": [
      "Mentoring",
      "Excel",
      "Survey design"
    ],
    "message": "I paired new students with mentors and collected feedback on the first week of classes. I would like to bring that experience to your onboarding team."
  },
  "4": {
    "university": "University of Piraeus",
    "degree": "Business Administration",
    "year": 4,
    "email": "nikos.laskaris@example.com",
    "skills": [
      "Email marketing",
      "Analytics",
      "Editing"
    ],
    "message": "I tested subject lines for our department newsletter and tracked which stories students read. I am interested in how your team develops a voice for each brand."
  },
  "5": {
    "university": "University of Macedonia",
    "degree": "Business Administration",
    "year": 3,
    "email": "sofia.antoniou@example.com",
    "skills": [
      "Social media",
      "Canva",
      "Interviews"
    ],
    "message": "I wrote short interviews with local authors and scheduled them ahead of a campus book fair. I would like to learn how your team measures engagement beyond likes."
  },
  "6": {
    "university": "University of Macedonia",
    "degree": "Applied Informatics",
    "year": 4,
    "email": "petros.karalis@example.com",
    "skills": [
      "CSS",
      "Git",
      "JavaScript"
    ],
    "message": "I created reusable interface components and tested them on phones and laptops. I want to learn how your team maintains a shared component library."
  },
  "7": {
    "university": "Panteion University",
    "degree": "Psychology",
    "year": 4,
    "email": "maria.petrou@example.com",
    "skills": [
      "Scheduling",
      "Communication",
      "Excel"
    ],
    "message": "I organised shifts for a student festival and kept volunteers informed as assignments changed. I hope to learn how your team coordinates interviews across departments."
  },
  "8": {
    "university": "Athens University of Economics and Business",
    "degree": "Marketing and Communication",
    "year": 4,
    "email": "andreas.papas@example.com",
    "skills": [
      "Market research",
      "Surveys",
      "Excel"
    ],
    "message": "I helped a neighbourhood bakery survey customers and identify the products they wanted to see online. I would enjoy working on your small business campaigns."
  },
  "9": {
    "university": "University of West Attica",
    "degree": "Graphic Design and Visual Communication",
    "year": 3,
    "email": "anna.kritikou@example.com",
    "skills": [
      "Figma",
      "Illustrator",
      "Typography"
    ],
    "message": "I designed posters, tickets and digital banners for our student film festival. I would like to develop visual identities with guidance from your design team."
  },
  "10": {
    "university": "University of Piraeus",
    "degree": "Business Administration",
    "year": 3,
    "email": "dimitra.manou@example.com",
    "skills": [
      "Photography",
      "Canva",
      "Copywriting"
    ],
    "message": "I planned a launch campaign using student portraits and short interviews. I would like to develop my copywriting skills in a creative agency."
  },
  "11": {
    "university": "University of Piraeus",
    "degree": "Informatics",
    "year": 3,
    "email": "stavros.alexiou@example.com",
    "skills": [
      "JavaScript",
      "Git",
      "HTML"
    ],
    "message": "I developed a searchable directory with filters for opening hours and accessible study spaces. I want to learn how your team tests changes before release."
  },
  "12": {
    "university": "University of Macedonia",
    "degree": "Business Administration",
    "year": 4,
    "email": "irini.giannou@example.com",
    "skills": [
      "Analytics",
      "Excel",
      "Social media"
    ],
    "message": "I built a spreadsheet to compare registrations from posters, email and social posts for a workshop. I would like to see how your team sets campaign goals with clients."
  },
  "13": {
    "university": "Aristotle University of Thessaloniki",
    "degree": "Informatics",
    "year": 4,
    "email": "chloe.ralli@example.com",
    "skills": [
      "HTML",
      "CSS",
      "Accessibility"
    ],
    "message": "I added responsive navigation and accessible labels to a web map for new students. I would value feedback from your developers on building accessible interfaces."
  },
  "14": {
    "university": "University of Piraeus",
    "degree": "Business Administration",
    "year": 3,
    "email": "alexis.theodorou@example.com",
    "skills": [
      "Interviewing",
      "Writing",
      "Organisation"
    ],
    "message": "I interviewed volunteer mentors and wrote a guide to their first meeting with a new student. I would like to learn how your team supports new employees."
  },
  "15": {
    "university": "University of West Attica",
    "degree": "Graphic Design and Visual Communication",
    "year": 4,
    "email": "iris.pappa@example.com",
    "skills": [
      "InDesign",
      "Typography",
      "Figma"
    ],
    "message": "I created page layouts and social graphics for our university magazine. I hope to refine my typography skills while working on client projects."
  },
  "16": {
    "university": "Athens University of Economics and Business",
    "degree": "Marketing and Communication",
    "year": 3,
    "email": "panagiotis.nikolaou@example.com",
    "skills": [
      "Social media",
      "Excel",
      "Copywriting"
    ],
    "message": "I created social posts for a student charity drive and tracked donations by referral source. I want to understand how your team selects the right channels for a campaign."
  },
  "17": {
    "university": "University of Macedonia",
    "degree": "Applied Informatics",
    "year": 3,
    "email": "vasiliki.rizou@example.com",
    "skills": [
      "JavaScript",
      "CSS",
      "Git"
    ],
    "message": "I built a form that validates room reservations and explains errors in plain language. I would like to improve my front-end development skills with your team."
  },
  "18": {
    "university": "University of Piraeus",
    "degree": "Business Administration",
    "year": 4,
    "email": "lydia.georgiou@example.com",
    "skills": [
      "Editing",
      "Content planning",
      "Audio"
    ],
    "message": "I edited short audio clips and wrote episode summaries to promote a student podcast. I would love to help your team adapt stories for different platforms."
  },
  "19": {
    "university": "Panteion University",
    "degree": "Psychology",
    "year": 4,
    "email": "christos.vrettos@example.com",
    "skills": [
      "Organisation",
      "Surveys",
      "Excel"
    ],
    "message": "I coordinated sign-ups for a student workshop series and summarised participant feedback. I would like to learn how your HR team plans staff training."
  },
  "20": {
    "university": "University of Piraeus",
    "degree": "Informatics",
    "year": 4,
    "email": "daphne.vasileiou@example.com",
    "skills": [
      "HTML",
      "CSS",
      "Performance"
    ],
    "message": "I built a responsive portfolio for a design student and improved image loading on mobile. I would like to learn how designers and developers collaborate at Bloom Studio."
  },
  "21": {
    "university": "University of Macedonia",
    "degree": "Business Administration",
    "year": 3,
    "email": "stefanos.michou@example.com",
    "skills": [
      "Research",
      "Excel",
      "Editing"
    ],
    "message": "I analysed student survey responses to recommend topics for an alumni newsletter. I would like to connect audience research with creative strategy."
  },
  "22": {
    "university": "University of Piraeus",
    "degree": "Statistics and Insurance Science",
    "year": 3,
    "email": "zoe.konstantinou@example.com",
    "skills": [
      "SQL",
      "Excel",
      "Data visualisation"
    ],
    "message": "I cleaned campaign records and built a dashboard comparing conversion rates by channel. I want to learn how your analysts communicate results to creative teams."
  },
  "23": {
    "university": "Athens University of Economics and Business",
    "degree": "Marketing and Communication",
    "year": 4,
    "email": "alexandra.sotiropoulou@example.com",
    "skills": [
      "Video editing",
      "Analytics",
      "Writing"
    ],
    "message": "I scripted a series of short videos for a campus theatre group and compared completion rates. I would like to help your team turn campaign ideas into engaging short videos."
  },
  "24": {
    "university": "Athens University of Economics and Business",
    "degree": "Statistics",
    "year": 4,
    "email": "leonidas.dimitriou@example.com",
    "skills": [
      "SQL",
      "Python",
      "Statistics"
    ],
    "message": "I used SQL to identify attendance patterns and presented weekly summaries to event organisers. I would like to work with your team on reporting for marketing campaigns."
  }
};
