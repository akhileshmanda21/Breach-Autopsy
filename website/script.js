const menuToggle=document.getElementById("menuToggle");
const nav=document.getElementById("nav");
menuToggle?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));});
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuToggle?.setAttribute("aria-expanded","false");}));

const filters=document.querySelectorAll(".filter");
const cards=document.querySelectorAll(".case-card");
filters.forEach(button=>button.addEventListener("click",()=>{
  filters.forEach(f=>f.classList.remove("active"));button.classList.add("active");
  const selected=button.dataset.filter;
  cards.forEach(card=>card.classList.toggle("hidden",selected!=="all"&&card.dataset.category!==selected));
}));

const stages=[
 ["Reconnaissance","Understand the target environment, exposed services and publicly available information before an intrusion attempt."],
 ["Initial Access","Examine the possible entry point, such as an exploited application vulnerability or compromised credentials."],
 ["Execution","Review how attacker-controlled code, tools or malicious payloads may have been run in the environment."],
 ["Persistence","Look for methods that could allow an attacker to maintain access after the initial compromise."],
 ["Privilege Escalation / Credential Access","Investigate attempts to gain higher permissions or obtain credentials that enable broader access."],
 ["Discovery / Lateral Movement","Trace how an intruder may have explored systems, accounts and network paths to reach additional assets."],
 ["Collection","Identify how sensitive information or operationally valuable data may have been gathered before impact."],
 ["Exfiltration / Impact","Assess data theft, disruption, ransomware effects and the business consequences of the incident."]
];
const stageButtons=document.querySelectorAll(".stage");
stageButtons.forEach(button=>button.addEventListener("click",()=>{
  stageButtons.forEach(b=>b.classList.remove("active"));button.classList.add("active");
  const index=Number(button.dataset.stage);
  document.getElementById("stageNumber").textContent=String(index+1).padStart(2,"0");
  document.getElementById("stageTitle").textContent=stages[index][0];
  document.getElementById("stageDescription").textContent=stages[index][1];
}));

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}});
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
