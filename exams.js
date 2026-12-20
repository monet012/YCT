/* EXAM VENUES
   Right now this is still SAMPLE DATA. When the real venues are confirmed, set EXAM_SAMPLE to false
   (that hides the yellow "sample" warning).

   Each row is one rule. Use ONE of these two ways to say who it applies to:
   1) serial:[from,to]  = the last 3 digits of the matric number (the student's serial number).
      Example: serial:[1,30] covers F/ND/23/3210001 up to F/ND/23/3210030.
      Optional prefix:"F/ND/23/" limits the rule to one set of students (leave it out to cover everyone).
   2) from:3210001, to:3210060, prefix:"F/ND/23/"  = a full range of matric numbers.

   venue is required. code (a venue code from the VENUES list below, e.g. "NB") is optional: it adds the directions to the result.
   course, date (YYYY-MM-DD), time and note are optional: add them when you have them. */
window.EXAM_SAMPLE=true;
window.EXAMS=[
  {serial:[1,30],venue:"New Building",code:"NB"},
  {serial:[31,60],venue:"New Science Building",code:"NSB"},
  {serial:[61,90],venue:"Multi-purpose Hall",code:"MPT"},
  {serial:[91,120],venue:"Science Complex"}
];

/* VENUE GUIDE: where each venue is on campus. Shown on the Exams page and used for directions in results. */
window.VENUES=[
  {code:"NASB",name:"National Automotive Science and Technology Building",where:"Inside the Science Complex, directly beside the Art Complex."},
  {code:"NSB",name:"New Science Building",where:"Straight down the main walkway, just after the College Hall."},
  {code:"ETF",name:"ETF Building (Education Trust Fund)",where:"Immediately to your right as you enter through the main campus gate."},
  {code:"NB",name:"New Building",where:"Next to the ETF building, near the main entrance."},
  {code:"MPT",name:"Multipurpose Theatre / Hall",where:"On the inner campus loop road, beside the School of Management & Business Studies (SMBS) building."},
  {code:"MPGF",name:"Multipurpose Ground Floor",where:"Directly underneath or behind the main Multipurpose Hall structure."},
  {code:"BAKASSI",name:"Bakassi Building (CBT Center / Sublime Consult)",where:"In the central block of the campus, close to the sports complex areas."}
];
