const FIELDS = [
  ["firstName", "First / given name", "", ["first name", "given name", "forename", "given names"]],
  ["middleName", "Middle name", "", ["middle name", "other names"]],
  ["lastName", "Surname / family name", "", ["last name", "surname", "family name"]],
  ["fullName", "Full name", "", ["full name", "applicant name", "legal name"]],
  ["email", "Email", "", ["email", "email address", "e mail", "primary email"]],
  ["phone", "Telephone", "", ["phone", "phone number", "mobile number", "telephone", "mobile phone"]],
  ["alternatePhone", "Alternative telephone", "", ["alternate phone", "alternative telephone", "secondary phone", "second phone number", "alternative phone number"]],
  ["alternateEmail", "Alternative email", "", ["alternate email", "alternative email", "secondary email", "second email", "alternate email address"]],
  ["gender", "Gender", "", ["gender", "sex"]],
  ["nationality", "Nationality", "", ["nationality", "citizenship", "country of citizenship"]],
  ["country", "Country of residence", "", ["country of residence", "residence country", "current country"]],
  ["city", "City of residence", "", ["city of residence", "residential city", "city"]],
  ["state", "State / province", "", ["state", "province", "state of residence", "state province"]],
  ["address", "Street address", "", ["street address", "address line 1", "residential address"]],
  ["postal", "Postal code", "", ["postal code", "zip code", "postcode"]],
  ["dob", "Date of birth", "", ["date of birth", "birth date", "dob"]],
  ["university", "Bachelor's institution", "", ["university", "institution", "name of university", "previous university", "undergraduate institution", "awarding institution"]],
  ["degree", "Degree title", "", ["degree title", "qualification title", "degree name", "degree obtained"]],
  ["subject", "Major / field of study", "", ["major", "field of study", "subject of study", "discipline", "degree subject"]],
  ["cgpa", "CGPA", "", ["cgpa", "cumulative gpa", "cumulative grade point average"]],
  ["scale", "GPA scale", "", ["gpa scale", "maximum gpa", "grading scale"]],
  ["classification", "Degree classification", "", ["degree classification", "degree class", "honours classification"]],
  ["graduation", "Graduation year", "", ["graduation year", "year of graduation", "year of completion"]],
  ["admissionDate", "University admission date", "", ["university admission date", "undergraduate start date", "degree start date", "university enrollment date"]],
  ["graduationDate", "University graduation date", "", ["graduation date", "degree completion date", "university graduation date"]],
  ["secondarySchool", "Secondary school", "", ["secondary school", "secondary school name", "high school name"]],
  ["secondaryStart", "Secondary school start date", "", ["secondary school start date", "high school start date"]],
  ["secondaryEnd", "Secondary school end date", "", ["secondary school end date", "high school end date"]],
  ["englishQualification", "English qualification", "", ["english language qualification", "english qualification", "english proficiency qualification"]],
  ["finalGpa", "Final semester GPA", "", ["final semester gpa", "final semester grade point average"]],
  ["orcid", "ORCID", "", ["orcid", "orcid id"]],
  ["github", "GitHub URL", "", ["github", "github url", "github profile"]],
  ["linkedin", "LinkedIn URL", "", ["linkedin", "linkedin url", "linkedin profile"]],
  ["substack", "Personal publication URL", "", ["substack", "substack profile"]],
  ["thesis", "Undergraduate thesis title", "", ["undergraduate thesis title", "bachelor thesis title", "thesis title"]],
  ["researchInterests", "Research interests", "", ["research interests", "areas of research interest"]],
  ["skills", "Technical skills", "", ["technical skills", "computational skills", "programming skills"]],
  ["ref1Name", "Referee 1 name", "", ["referee 1 name", "first referee name", "reference 1 name"]],
  ["ref1Email", "Referee 1 email", "", ["referee 1 email", "first referee email", "reference 1 email"]],
  ["ref1Phone", "Referee 1 phone", "", ["referee 1 phone", "first referee phone", "reference 1 phone"]],
  ["ref1Institution", "Referee 1 institution", "", ["referee 1 institution", "first referee institution"]],
  ["ref1Title", "Referee 1 position", "", ["referee 1 position", "referee 1 job title"]],
  ["ref1Relationship", "Referee 1 relationship", "", ["referee 1 relationship", "first referee relationship"]],
  ["ref2Name", "Referee 2 name", "", ["referee 2 name", "second referee name", "reference 2 name"]],
  ["ref2Email", "Referee 2 email", "", ["referee 2 email", "second referee email", "reference 2 email"]],
  ["ref2Phone", "Referee 2 phone", "", ["referee 2 phone", "second referee phone", "reference 2 phone"]],
  ["ref2Institution", "Referee 2 institution", "", ["referee 2 institution", "second referee institution"]],
  ["ref2Title", "Referee 2 position", "", ["referee 2 position", "referee 2 job title"]],
  ["ref2Relationship", "Referee 2 relationship", "", ["referee 2 relationship", "second referee relationship"]],
  ["ref3Name", "Academic referee 3 name", "", ["referee 3 name", "third referee name"]],
  ["ref3Email", "Academic referee 3 email", "", ["referee 3 email", "third referee email"]],
  ["ref3Phone", "Academic referee 3 phone", "", ["referee 3 phone", "third referee phone"]],
  ["ref3Institution", "Academic referee 3 institution", "", ["referee 3 institution", "third referee institution"]],
  ["ref3Title", "Academic referee 3 position", "", ["referee 3 position", "referee 3 job title"]],
  ["ref3Relationship", "Academic referee 3 relationship", "", ["referee 3 relationship", "third referee relationship"]],
  ["ref4Name", "Professional referee 4 name", "", ["referee 4 name", "fourth referee name"]],
  ["ref4Email", "Professional referee 4 email", "", ["referee 4 email", "fourth referee email"]],
  ["ref4Phone", "Professional referee 4 phone", "", ["referee 4 phone", "fourth referee phone"]],
  ["ref4Institution", "Professional referee 4 institution", "", ["referee 4 institution", "fourth referee institution"]],
  ["ref4Title", "Professional referee 4 position", "", ["referee 4 position", "referee 4 job title"]],
  ["ref4Relationship", "Professional referee 4 relationship", "", ["referee 4 relationship", "fourth referee relationship"]],
  ["experience", "Experience summary", "", []],
  ["awards", "Awards and recognition", "", []],
  ["leadership", "Leadership and volunteering", "", []],
  ["title", "Title", "", ["title", "salutation", "applicant title"]],
  ["birthCountry", "Country of birth", "", ["country of birth", "birth country"]],
  ["birthState", "State of birth", "", ["state of birth", "birth state"]],
  ["birthCity", "City of birth", "", ["city of birth", "birth city", "place of birth"]],
  ["marital", "Marital status", "", ["marital status"]],
  ["originState", "State of origin", "", ["state of origin", "origin state"]],
  ["lga", "Local government area", "", ["local government area", "lga"]],
  ["religion", "Religion (optional)", "", []],
  ["kinName", "Next of kin name", "", []],
  ["kinPhone", "Next of kin phone", "", []],
  ["matric", "Matriculation number", "", ["matriculation number", "matric number"]],
  ["entryMode", "University entry mode", "", ["entry mode", "mode of admission"]],
  ["entrySession", "Entry academic session", "", ["entry session", "admission session"]],
  ["englishMoi", "Medium of instruction", "", ["medium of instruction", "language of instruction", "degree language"]],
  ["language", "Language spoken", "", ["language spoken", "primary language"]],
  ["languageLevel", "English proficiency", "", ["english proficiency level", "english language proficiency level"]],
  ["testTaken", "International English test taken", "", ["taken ielts or toefl", "international english test taken"]],
  ["wassceYear", "WASSCE examination year", "", ["wassce examination year", "wassce year", "waec year"]],
  ["wassceMath", "WASSCE Mathematics", "", ["wassce mathematics grade", "waec mathematics grade"]],
  ["wassceEnglish", "WASSCE English Language", "", ["wassce english grade", "waec english grade"]],
  ["wasscePhysics", "WASSCE Physics", "", ["wassce physics grade", "waec physics grade"]],
  ["wassceChemistry", "WASSCE Chemistry", "", ["wassce chemistry grade", "waec chemistry grade"]],
  ["wassceBiology", "WASSCE Biology", "", ["wassce biology grade", "waec biology grade"]],
  ["wassceCivic", "WASSCE Civic Education", "", ["wassce civic education grade"]],
  ["wassceGeography", "WASSCE Geography", "", ["wassce geography grade"]],
  ["wassceFurtherMath", "WASSCE Further Mathematics", "", ["wassce further mathematics grade"]],
  ["wassceData", "WASSCE Data Processing", "", ["wassce data processing grade"]],
  ["ref5Name", "Professional referee 5 name", "", ["referee 5 name", "fifth referee name"]],
  ["ref5Email", "Professional referee 5 email (verify)", "", []],
  ["ref5Phone", "Professional referee 5 phone (verify)", "", []],
  ["ref5Institution", "Professional referee 5 institution", "", ["referee 5 institution"]],
  ["ref5Title", "Professional referee 5 position", "", ["referee 5 position"]],
  ["ref5Relationship", "Professional referee 5 relationship", "", ["referee 5 relationship"]],
  ["documentStatus", "Academic document status", "", []],
  ["publicSpeaking", "Public speaking", "", []]
];
const ADDITIONAL_FIELDS = [
 ["completionYear","Academic completion year","",["degree completion year","year academic requirements completed","year studies completed"]],
 ["completionStatus","Academic study status (not award status)","",["academic study status","status of studies"]],
 ["completionDate","Verified academic completion date","",["date academic requirements completed","date studies completed"]],
 ["awardDate","Formal degree award / conferral date","",["degree award date","date degree awarded","date of conferral","degree conferral date"]],
 ["universityCountry","Bachelor's institution country","",["country of previous institution","country of awarding institution","country of undergraduate university"]],
 ["department","Previous academic department","",["department of previous study","undergraduate department"]],
 ["degreeDuration","Degree duration (years)","",["duration of previous degree years","degree duration in years","undergraduate duration years"]],
 ["secondaryYear","Secondary school completion year","",["secondary school completion year","high school graduation year"]],
 ["englishTestStatus","English test status (manual reference)","",[]],
 ["researchSummary","Research experience summary","",["research experience summary","summary of previous research"]],
 ["projects","Research portfolio / project summaries","",["research project summary","computational project experience"]],
 ["portfolio","Research portfolio URL","",["research portfolio url","portfolio website","personal website"]],
 ["courses","Relevant coursework","",["relevant coursework","relevant academic courses"]],
 ["thesisSupervisor","Undergraduate thesis supervisor","",["undergraduate thesis supervisor","bachelor thesis supervisor"]],
 ["employmentSummary","Employment summary (manual reference)","",[]],
 ["teachingSummary","Teaching experience summary","",["teaching experience summary"]],
 ["preferredStudyLevel","Preferred degree level (manual reference)","",[]],
 ["fundingPreference","Funding preference (manual reference)","",[]],
 ["documentNotes","Document and verification notes (manual reference)","",[]]
];
FIELDS.push(...ADDITIONAL_FIELDS);
const EXTRA_ALIASES = {"firstName":["given names first name","first given name"],"lastName":["family surname","surname family name"],"email":["contact email","e mail address","personal email address"],"phone":["contact telephone number","contact number","telephone number","mobile telephone"],"dob":["birthdate","birth date dd mm yyyy"],"nationality":["nationality citizenship"],"country":["current country of residence"],"university":["name of awarding university","institution attended","undergraduate university"],"degree":["name of qualification","qualification obtained","degree awarded title","name of degree"],"subject":["programme of study completed","academic discipline","major subject","subject area"],"cgpa":["gpa","overall gpa","overall cgpa","cumulative average gpa"],"scale":["maximum grade point average","gpa out of","maximum cgpa","gpa grading scale"],"classification":["class of degree","degree honours classification","class of honours","degree result classification"],"secondarySchool":["name of secondary school","name of high school"],"englishMoi":["language of tuition","language of teaching","language of previous degree"],"englishQualification":["english language evidence","english qualification held"],"orcid":["orcid identifier","orcid number"],"github":["github link"],"linkedin":["linkedin link"],"thesis":["dissertation title","research project title completed"],"researchInterests":["research areas of interest","research interests summary"],"skills":["technical competencies","programming languages and tools"],"experience":["professional experience summary","work experience summary"],"awards":["awards and honours","awards and recognition"],"leadership":["leadership and volunteering summary"]};
for (const row of FIELDS) row[3].push(...(EXTRA_ALIASES[row[0]] || []));
// The older graduation field is intentionally distinct from academic completion and conferral.
const graduationField=FIELDS.find(f=>f[0]==="graduation");
graduationField[3]=graduationField[3].filter(a=>a!=="year of completion");
const dateField=FIELDS.find(f=>f[0]==="graduationDate");
dateField[3]=dateField[3].filter(a=>a!=="degree completion date");
FIELDS.find(f=>f[0]==="ref5Email")[3].push("referee 5 email","fifth referee email");
FIELDS.find(f=>f[0]==="ref5Phone")[3].push("referee 5 phone","fifth referee phone");
const initialProfile = Object.fromEntries(FIELDS.map(([key,label,value])=>[key,value]));

/** Merge only known strings; never combine details of different referee identities. */
function mergeProfile(current,incoming,replace){
 const next={...current};const handled=new Set();
 const clean=v=>typeof v==="string"?v.trim():"";
 const identity=v=>clean(v).toLowerCase().replace(/\s+/g," ");
 for(let n=1;n<=5;n++){
  const prefix="ref"+n, keys=FIELDS.map(f=>f[0]).filter(k=>k.startsWith(prefix));
  for(const k of keys)handled.add(k);
  if(!keys.some(k=>clean(incoming[k])))continue;
  const oldName=identity(current[prefix+"Name"]),newName=identity(incoming[prefix+"Name"]);
  const oldAny=keys.some(k=>clean(current[k]));
  if(oldAny&&(!newName||newName!==oldName)){
   if(!replace||!newName)continue;
   for(const k of keys)next[k]=clean(incoming[k]); // clear contact details tied to old person
  }else for(const k of keys)if(clean(incoming[k])&&(replace||!clean(current[k])))next[k]=clean(incoming[k]);
 }
 for(const [k] of FIELDS)if(!handled.has(k)&&clean(incoming[k])&&(replace||!clean(current[k])))next[k]=clean(incoming[k]);
 return next;
}
