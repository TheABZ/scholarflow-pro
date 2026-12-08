// Review first. Only selected values are written; no submission.
function inspectApplication(mappings, learned, approved=null) {
 const norm=s=>String(s??"").replace(/([a-z])([A-Z])/g,"$1 $2").toLowerCase().replace(/[^a-z0-9]+/g," ").replace(/\b(required|optional)\b/g,"").trim().replace(/\s+/g," ");
 const aliases=new Map();
 for(const [key,,,words] of mappings)for(const word of words){const n=norm(word);if(!aliases.has(n))aliases.set(n,new Set());aliases.get(n).add(key);}
 const auto={"given-name":"firstName","additional-name":"middleName","family-name":"lastName","name":"fullName","email":"email","tel":"phone","bday":"dob","postal-code":"postal","address-line1":"address","address-level2":"city","address-level1":"state","country-name":"country","honorific-prefix":"title"};
 const blocked=/password|captcha|verification|security question|signature|consent|declaration|passport|national id|bank|payment|credit card|essay|statement of purpose|motivation|agreement|certify|submit|login|sign in|username|recommendation letter/i;
 const rows=[], reviews=[];
 const emptySelect=el=>el.tagName==="SELECT"&&(!el.value||el.selectedOptions[0]?.disabled||/^(please )?(select|choose)( an?| your)?( option| value| country| nationality)?[. …-]*$/i.test((el.selectedOptions[0]?.text??"").trim())||/^(not selected|-- select --)$/i.test((el.selectedOptions[0]?.text??"").trim()));
 const refOrdinal=raw=>{const m=norm(raw).match(/\b(?:referee|reference|recommender|ref)\s*([1-5])\b|\b(first|second|third|fourth|fifth)\s+(?:referee|reference|recommender)\b/);return m?(m[1]||String(["first","second","third","fourth","fifth"].indexOf(m[2])+1)):"";};
 const refSuffix={name:"Name","full name":"Name","referee name":"Name","email":"Email","email address":"Email","e mail":"Email","phone":"Phone","phone number":"Phone","telephone":"Phone","institution":"Institution","university":"Institution","organization":"Institution","organisation":"Institution","position":"Title","job title":"Title","relationship":"Relationship","relationship to applicant":"Relationship"};
 const secondaryKeys={"institution":"secondarySchool","school":"secondarySchool","school name":"secondarySchool","name of school":"secondarySchool","start date":"secondaryStart","end date":"secondaryEnd","completion year":"secondaryYear"};
let existing=0,filled=0,failed=0;
 for(const [index,el] of [...document.querySelectorAll("input,select,textarea")].entries()){
  if(el.disabled||el.readOnly||!el.getClientRects().length||getComputedStyle(el).visibility==="hidden")continue;
  const label=[...(el.labels??[])].map(l=>l.innerText).join(" ");
  const aria=[el.getAttribute("aria-label"),...(el.getAttribute("aria-labelledby")??"").split(/\s+/).map(id=>document.getElementById(id)?.innerText)].filter(Boolean).join(" ");
  const context=el.closest("fieldset")?.querySelector("legend")?.innerText??"";
  const names=[label,aria,el.getAttribute("name"),el.id,el.placeholder].filter(Boolean),caption=names[0]||"Unlabelled field";
  if(el.type==="file"){reviews.push({caption,reason:"Manual document upload",required:el.required});continue;}
  if(!["text","email","tel","url","number","date","select-one","textarea","search"].includes(el.type)){if(el.required&&!el.checked&&el.type!=="hidden")reviews.push({caption,reason:"Manual choice or declaration",required:true});continue;}
  if(blocked.test([...names,context].join(" "))){reviews.push({caption,reason:"Manual response",required:el.required});continue;}
  if(el.value&&!emptySelect(el)){existing++;continue;}
  const signature=JSON.stringify([norm(context),...names.map(norm),el.type]);
  const keys=new Set(names.flatMap(name=>[...(aliases.get(norm(name))??[])]));
  const ac=(el.getAttribute("autocomplete")??"").split(/\s+/).pop();if(auto[ac])keys.add(auto[ac]);
  const refContext=/referee|reference|recommender|ref[0-9]/i.test([...names,context].join(" "));
  const ordinal=refOrdinal(context)||refOrdinal(names.join(" "));
  if(refContext){
   for(const key of [...keys])if(!/^ref\d/.test(key)||(ordinal&&!key.startsWith("ref"+ordinal)))keys.delete(key);
   if(ordinal)for(const name of names){const suffix=refSuffix[norm(name)];const candidate="ref"+ordinal+suffix;if(suffix&&mappings.some(m=>m[0]===candidate))keys.add(candidate);}
  }
  const secondary=/secondary|high school|school leaving/i.test(context);
  if(secondary&&!refContext){keys.clear();for(const name of names){const n=norm(name);if(secondaryKeys[n])keys.add(secondaryKeys[n]);for(const k of aliases.get(n)??[])if(k.startsWith("secondary")||k.startsWith("wassce"))keys.add(k);}}
  const otherContext=/employment|employer|work history|emergency contact|next of kin|proposed (?:degree|programme|program)|intended (?:degree|programme|program)|programme applied|program applied|prospective|host institution|destination institution/i.test(context);
  let key=keys.size===1?[...keys][0]:"";const mapped=learned[signature];
  if(mapped&&mappings.some(m=>m[0]===mapped))key=mapped;
  if(otherContext&&!refContext)key="";
  if(refContext&&(!/^ref\d/.test(key)||(ordinal&&!key.startsWith("ref"+ordinal))))key="";
  if(secondary&&!refContext&&!/^(secondary|wassce)/.test(key))key="";
  if(!names.length)key="";
  if(approved===null){rows.push({index,signature,caption,context,key,required:el.required,kind:el.type,refContext,ordinal,secondary,otherContext});continue;}
  const decision=approved.find(a=>a.index===index&&a.signature===signature);if(!decision)continue;
  if((refContext&&(!/^ref\d/.test(decision.key)||(ordinal&&!decision.key.startsWith("ref"+ordinal))))||(secondary&&!refContext&&!/^(secondary|wassce)/.test(decision.key))){failed++;continue;}
  let target=decision.value;
  if(typeof target!=="string"||!target.trim()){failed++;continue;}
  if(el.type==="email"&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(target)){failed++;continue;}
  if(el.type==="date"&&!/^\d{4}-\d{2}-\d{2}$/.test(target)){failed++;continue;}
  if(el.tagName==="SELECT"){
   const variants=[target];if(decision.key==="nationality"||decision.key==="country"||decision.key==="birthCountry"||decision.key==="universityCountry"){if(target==="Nigerian")variants.push("Nigeria","NG");if(target==="Nigeria")variants.push("NG","Nigerian");}
   if(decision.key==="classification"&&/second class.*upper|upper second|^2:1$/i.test(target))variants.push("Second Class Upper","Second Class Honours Upper Division","Second Class Honours (Upper Division)","Second Class Upper Division","Upper Second Class Honours","Upper Second Class","2:1","2.1","Second Class (Upper Division)");
   if(decision.key==="degree"&&/^(b\.?\s*sc\.?|bachelor of science)\s*(\(?physics\)?)?$/i.test(target))variants.push("BSc","B.Sc.","Bachelor of Science","Bachelor of Science in Physics","BSc Physics","B.Sc. Physics","Bachelor of Science (Physics)");
   if(decision.key==="gender"&&/^male$/i.test(target))variants.push("M");
   if(decision.key==="gender"&&/^female$/i.test(target))variants.push("F");
   const options=[...el.options].filter(o=>!o.disabled&&String(o.value).trim()&&variants.some(v=>norm(o.text)===norm(v)||norm(o.value)===norm(v)));
   if(options.length!==1){failed++;continue;}target=options[0].value;
  }
  if(el.maxLength>=0&&target.length>el.maxLength){failed++;continue;}
  const proto=el.tagName==="SELECT"?HTMLSelectElement.prototype:el.tagName==="TEXTAREA"?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;
  const set=Object.getOwnPropertyDescriptor(proto,"value").set,old=el.value;set.call(el,target);
  if(!el.checkValidity()||el.value!==target){set.call(el,old);failed++;continue;}
  el.dispatchEvent(new Event("input",{bubbles:true}));el.dispatchEvent(new Event("change",{bubbles:true}));if(el.value===target)filled++;else failed++;
 }
 return {rows,reviews,existing,filled,failed};
}
