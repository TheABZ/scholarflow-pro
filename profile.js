const form=document.querySelector("#profile"), grid=document.querySelector("#fields"), status=document.querySelector("#status");
const long=new Set(["thesis","researchInterests","skills","experience","awards","leadership","researchSummary","projects","courses","employmentSummary","teachingSummary","documentNotes","documentStatus","publicSpeaking","englishTestStatus","fundingPreference"]);
const items=[];
function section(k){
 if(/^ref\d/.test(k))return "Referees";
 if(/^(secondary|wassce)/.test(k))return "School qualifications";
 if(/^(english|language|testTaken)/.test(k))return "English and languages";
 if(/^(university|degree|subject|cgpa|scale|classification|graduation|completion|awardDate|admission|matric|entry|finalGpa|department)/.test(k))return "University education";
 if(/^(orcid|github|linkedin|substack|portfolio|thesis|research|skills|projects|courses)/.test(k))return "Research and portfolio";
 if(/^(experience|awards|leadership|publicSpeaking|employment|teaching|document|preferred|funding)/.test(k))return "Experience and application notes";
 return "Personal information";
}
const sections=new Map();
for(const [key,label] of FIELDS){
 const group=section(key);if(!sections.has(group)){const part=document.createElement("section");part.className="profile-section";const h=document.createElement("h2");h.textContent=group;const body=document.createElement("div");body.className="grid";part.append(h,body);grid.append(part);sections.set(group,{part,body});}
 const wrap=document.createElement("label"), input=document.createElement(long.has(key)?"textarea":"input");
 wrap.textContent=label;input.name=key;if(input.tagName==="INPUT")input.type=key==="dob"||key.endsWith("Date")||["secondaryStart","secondaryEnd"].includes(key)?"date":"text";else input.rows=4;
 input.autocomplete="off";wrap.append(input);sections.get(group).body.append(wrap);items.push({key,label,wrap,input,group});
}
const snapshot=()=>Object.fromEntries(items.map(({key,input})=>[key,input.value.trim()]));
function refresh(){const q=document.querySelector("#filter").value.toLowerCase().trim(),missing=document.querySelector("#missing").checked;const values=snapshot();document.querySelector("#progress").textContent=Object.values(values).filter(Boolean).length+" / "+FIELDS.length+" fields populated (optional fields count too)";for(const i of items)i.wrap.hidden=(missing&&!!values[i.key])||!(i.label+" "+i.key+" "+i.group).toLowerCase().includes(q);for(const [group,{part}] of sections)part.hidden=!items.some(i=>i.group===group&&!i.wrap.hidden);}
function show(profile){for(const {key,input} of items)input.value=typeof profile[key]==="string"?profile[key]:"";refresh();}
document.querySelector("#filter").oninput=refresh;document.querySelector("#missing").onchange=refresh;form.addEventListener("input",refresh);
chrome.storage.local.get("profile").then(({profile})=>show({...initialProfile,...profile})).catch(()=>status.textContent="Profile could not load.");
form.addEventListener("submit",async e=>{e.preventDefault();try{await chrome.storage.local.set({profile:snapshot(),profileVersion:2});status.textContent="Saved locally. You can now scan applications.";}catch{status.textContent="Save failed."}});
document.querySelector("#export").onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(snapshot(),null,2)],{type:"application/json"}));const a=document.createElement("a");a.href=url;a.download="scholarflow-profile.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
document.querySelector("#import").onchange=async e=>{try{const file=e.target.files[0];if(!file)return;let parsed=JSON.parse(await file.text());if(parsed&&typeof parsed==="object"&&parsed.profile&&typeof parsed.profile==="object")parsed=parsed.profile;if(!parsed||Array.isArray(parsed)||typeof parsed!=="object")throw Error();const current=snapshot(),incoming={};let changed=0,conflicts=0;for(const [key] of FIELDS){if(typeof parsed[key]!=="string"||!parsed[key].trim())continue;incoming[key]=parsed[key].trim();if(incoming[key]!==current[key]){changed++;if(current[key])conflicts++;}}
 for(let n=1;n<=5;n++){const prefix="ref"+n,k=prefix+"Name";if(incoming[k]&&incoming[k]!==current[k]&&FIELDS.some(([field])=>field.startsWith(prefix)&&current[field]))conflicts++;}
 if(!changed){status.textContent="No new nonempty profile values found.";return;}
 const replace=conflicts?confirm(conflicts+" existing values differ. OK: use incoming values for these fields. Cancel: fill blank fields only. Referees are merged as identity groups; replacing a referee clears contact details belonging to the old person. Nothing is saved until you review and click Save."):true;
 const merged=mergeProfile(current,incoming,replace);const changedCount=Object.keys(merged).filter(k=>merged[k]!==current[k]).length;
 show(merged);status.textContent="Imported "+changedCount+" changed fields into editor. Review, correct and Save. Referee identities are kept together; replacing a referee clears old contact details for that slot.";
 }catch{status.textContent="Invalid profile JSON.";}finally{e.target.value="";}};
