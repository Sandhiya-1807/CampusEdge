// data.js: Hard-coded sample data (jobs, FAQs, statuses, employer accounts). Will move to the database

const jobs = [
  {company:'BuildTech Solutions',abbr:'BT',role:'Engineering Design Intern',type:'internship',duration:'3 months',stipend:'₹12,000/mo'},
  {company:'NeuralNest AI',abbr:'NN',role:'AI/ML Intern',type:'internship',duration:'6 months',stipend:'₹22,000/mo'},
  {company:'DataPilot',abbr:'DP',role:'Data & Product Engineer',type:'internship',duration:'4 months',stipend:'₹18,000/mo'},
  {company:'PixelCraft Labs',abbr:'PL',role:'Frontend Developer Intern',type:'internship',duration:'3 months',stipend:'₹15,000/mo'},
  {company:'ChainWorks',abbr:'CW',role:'Blockchain Developer Intern',type:'internship',duration:'6 months',stipend:'₹25,000/mo'},
  {company:'StackForge',abbr:'SF',role:'Full Stack Developer Intern',type:'internship',duration:'4 months',stipend:'₹20,000/mo'},
  {company:'TechCorp India',abbr:'TC',role:'Software Developer Intern',type:'internship',duration:'3 months',stipend:'₹15,000/mo'},
  {company:'DataWorks',abbr:'DW',role:'Data Analyst Intern',type:'internship',duration:'6 months',stipend:'₹18,000/mo'},
  {company:'CloudSoft',abbr:'CS',role:'Backend Developer Intern',type:'internship',duration:'4 months',stipend:'₹20,000/mo'},
  {company:'MediaHub',abbr:'MH',role:'Content Writer',type:'part-time',duration:'Ongoing',stipend:'₹8,000/mo'},
  {company:'EduStart',abbr:'ES',role:'Campus Ambassador',type:'part-time',duration:'Ongoing',stipend:'₹5,000/mo'},
  {company:'FreelanceHub',abbr:'FH',role:'UI/UX Designer',type:'part-time',duration:'Ongoing',stipend:'₹10,000/mo'},
];

const faqs = [
  {q:'What is the minimum CGPA required to register for placements?',a:'The minimum CGPA required is 6.0 on a 10-point scale. Some companies may have higher requirements (7.0+), which will be mentioned in their individual job listing.'},
  {q:'How do I know if my application was received?',a:'After submitting your application through this portal, you will receive a confirmation email on your registered email address within 24 hours. If not, please contact placements@eec.ac.in.'},
  {q:'Can first-year and second-year students apply for internships?',a:'Yes! Part-time roles and some internships are open to all years. However, final placement drives are typically for 3rd and 4th year students only. Check each listing for specific eligibility.'},
  {q:'What documents do I need to apply?',a:'You need an updated resume (PDF preferred), a recent passport-size photo, your college ID, and your latest mark sheet. Some companies may ask for additional documents during the interview stage.'},
  {q:'How long does the selection process take?',a:'The timeline varies by company. Typically, shortlisting takes 3–7 working days after the application deadline. You will be notified by email and through your college ID for interviews and further rounds.'},
];

const statusConfig = {
  submitted:  {label:'Submitted',   cls:'status-submitted'},
  review:     {label:'Under Review',cls:'status-review'},
  shortlisted:{label:'Shortlisted', cls:'status-shortlisted'},
  interview:  {label:'Interview',   cls:'status-interview'},
  selected:   {label:'Selected 🎉', cls:'status-selected'},
};

const defaultNotifs = [
  {id:1,icon:'👋',text:'Welcome to CampusEdge! Browse available opportunities and apply today.',time:'Just now',read:false},
];

const employerAccounts = {
  'hr@techcorp.com':       {password:'techcorp123',   company:'TechCorp India'},
  'hr@neuralnest.com':     {password:'neural123',     company:'NeuralNest AI'},
  'hr@datapilot.com':      {password:'datapilot123',  company:'DataPilot'},
  'hr@pixelcraft.com':     {password:'pixel123',      company:'PixelCraft Labs'},
  'hr@chainworks.com':     {password:'chain123',      company:'ChainWorks'},
  'hr@stackforge.com':     {password:'stack123',      company:'StackForge'},
  'hr@buildtech.com':      {password:'build123',      company:'BuildTech Solutions'},
};
