const P={
 tamakkan:{n:"Tamakkan Professional Development Program",pl:"ind",d:"Grants for recognised professional, vocational, technical and leadership training.",f:"Up to 100% for jobseekers · 70% employees · 50% enterprises",u:"tamakkan"},
 ai:{n:"AI Training Program",pl:"ind",d:"AI Generalist, AI Specialist and AI for Executives tracks.",f:"Training for Bahraini professionals",u:"ai-training"},
 exec:{n:"Executive Leadership Development Program (Harvard & EMIC)",pl:"ind",d:"For senior leaders in the private sector.",f:"100% of cost in SMEs · 50% in large enterprises",u:"exec-harvard-emic"},
 nurseSpec:{n:"Nursing Specializations",pl:"ind",d:"Specialise in high-demand nursing fields via UoB and Royal Medical Services.",f:"100% of training cost",u:"nursing-specializations"},
 nurseBach:{n:"Nursing Bachelor's Degree",pl:"ind",d:"For high school graduates, via Ministry of Education scholarships.",f:"100% of program cost",u:"nursing-bachelors-degree"},
 fellow:{n:"Medical Fellowship Program",pl:"ind",d:"International fellowships for doctors and dentists.",f:"For employed doctors & jobseekers",u:"medical-fellowship-program"},
 freelance:{n:"Freelancers Support Initiative",pl:"ind",d:"Pathway to a virtual CR (Sijili) for jobseekers who want to freelance.",f:"Monthly incentive for 1 year",u:"freelance"},
 furas:{n:"Furas Program",pl:"tal",d:"Hiring Bahrainis with no prior work experience.",f:"100% wage support for 3 months",u:"furas-2"},
 nep:{n:"National Employment Program",pl:"tal",d:"Wage support for hiring Bahraini graduates and jobseekers, with tracks for doctors, actuaries, engineers.",f:"Wage support up to 5 years",u:"national-employment-program-3-0"},
 appr:{n:"Apprenticeship Program",pl:"tal",d:"30% study, 70% on-the-job training in trades, IT, cybersecurity.",f:"36 months · training + wage support",u:"apprenticeship-program"},
 qiyada:{n:"Qiyada Leadership Program",pl:"tal",d:"Hiring Bahrainis into managerial roles (small & medium enterprises).",f:"30% of wage for 12 months",u:"qiyada"},
 wage:{n:"Wage Increment Program",pl:"tal",d:"Supports pay rises for Bahraini employees to boost retention.",f:"Support over 12 months",u:"wage-inc"},
 resident:{n:"Resident Doctor Program (Board)",pl:"tal",d:"Private hospitals supporting GPs to obtain Arab/Saudi board.",f:"For private hospitals & clinics",u:"hospital-residency-program"},
 sme:{n:"SME Fund",pl:"ent",d:"Sharia-compliant financing for mSMEs, applied through BDB.",f:"Access to financing",u:"sme-fund"},
 fin:{n:"Financing Support Program",pl:"ent",d:"Subsidised Sharia-compliant financing through partner banks.",f:"Part of financing profit subsidised",u:"tamweel-2"},
 digAI:{n:"Digital Enablement & AI Program",pl:"ent",d:"Adopting scalable software solutions for SMEs.",f:"Up to 50% of eligible costs",u:"digital-enablement"},
 digTools:{n:"Digital Tools Program",pl:"ent",d:"Ready digital tools from partner providers for VmSMEs.",f:"For virtual, micro, small & medium",u:"digital-enablement-program"},
 isteshara:{n:"Isteshara Advisory Program",pl:"ent",d:"Professional consultants for your specific business needs.",f:"Up to 80% of advisory fees",u:"advisory"},
 riyada:{n:"Riyada Business Accelerator",pl:"ent",d:"6-month accelerator for early-stage tech startups, with Salica Investments.",f:"Mentoring + potential funding",u:"riyada-business-accelerator-program"}
};
const PL={ind:"Individual Support Programs",tal:"Talent Empowerment Programs",ent:"Enterprise Growth Programs"};
const R=(top,also,why,note)=>({r:1,top,also:also||[],why,note});

const HIRE={q:"How would you like to support your team?",o:[
 {l:"Hire first-time jobseekers",s:"No prior work experience",x:R(["furas","nep"],["appr"],"You're hiring people starting their careers")},
 {l:"Train apprentices",s:"Learning on the job",x:R(["appr"],["nep","furas"],"You want to grow skills inside your company")},
 {l:"Hire a manager",s:"4+ years' experience",x:R(["qiyada"],["nep"],"You're hiring into a managerial role")},
 {l:"Hire doctors",s:"Private hospitals and clinics",x:R(["resident","nep"],["fellow"],"You run a private hospital or clinic")},
 {l:"Develop current staff",s:"Train or reward them",x:{q:"What do you have in mind?",o:[
   {l:"Train and upskill",s:"Courses and certificates",x:R(["tamakkan","ai"],["exec"],"You want to upskill your team")},
   {l:"Reward with a pay rise",s:"Improve retention",x:R(["wage"],["tamakkan"],"You want to keep and grow your people")}]}}
]};

const TREE={q:"Which describes you best?",root:1,o:[
 {l:"Individual",s:"I want a job, new skills or to freelance",x:{q:"What are you looking for?",o:[
   {l:"A job",s:"Start or restart my career",x:{q:"Where are you right now?",o:[
     {l:"Finishing high school",s:"Choosing what to study",x:R(["nurseBach","appr"],["tamakkan"],"You're about to start your career")},
     {l:"Looking for a job",s:"Jobseeker or graduate",x:R(["appr","furas","nep"],["tamakkan"],"Employers get support to hire you")},
     {l:"Nurse or doctor",s:"Looking for healthcare work",x:R(["nurseSpec","fellow"],["nep"],"Healthcare specialisations are in high demand")}]}},
   {l:"New skills",s:"Training and next career step",x:{q:"Which area interests you?",o:[
     {l:"Healthcare",s:"Nurses, doctors, dentists",x:{q:"You are a…",o:[
       {l:"Nurse",s:"NHRA licensed",x:R(["nurseSpec"],["tamakkan"],"You're a licensed nurse")},
       {l:"Doctor or dentist",s:"",x:R(["fellow","resident"],["tamakkan"],"You're a doctor or dentist")}]}},
     {l:"AI and technology",s:"",x:R(["ai","tamakkan"],["appr"],"You want tech skills")},
     {l:"Leadership",s:"",x:{q:"How much experience do you have?",o:[
       {l:"7+ years",s:"At least 3 leading people",x:R(["exec","ai"],["tamakkan"],"You're an experienced leader")},
       {l:"Less than that",s:"",x:R(["tamakkan"],["ai"],"Leadership courses are covered by Tamakkan")}]}},
     {l:"Another profession",s:"Or a trade",x:R(["tamakkan"],["ai","appr"],"Tamakkan covers recognised training in most fields")}]}},
   {l:"To freelance",s:"Work for myself",x:R(["freelance"],["tamakkan","digTools"],"You want to freelance")}]}},
 {l:"Employer",s:"I want to hire and develop Bahrainis",x:HIRE},
 {l:"Entrepreneur",s:"I'm starting or growing a business",x:{q:"Where is your business today?",o:[
   {l:"A tech idea or startup",s:"Under 3 years old",x:R(["riyada"],["tamakkan"],"You're building a tech startup")},
   {l:"Newly registered",s:"I have a CR",x:R(["fin","digTools","isteshara"],["sme","tamakkan"],"You're a new registered business")},
   {l:"Ready to grow",s:"An established business",x:{q:"What does your business need most?",o:[
     {l:"Funding",s:"Loans and financing",x:R(["sme","fin"],[],"You need financing to grow")},
     {l:"Digital tools and AI",s:"Software and automation",x:R(["digAI","digTools"],["ai"],"You want to digitise your business")},
     {l:"Expert advice",s:"Consultants",x:R(["isteshara"],["digAI"],"You need tailored expert support")},
     {l:"A stronger team",s:"Hire or upskill people",x:HIRE}]}}]}}
]};
