"use strict";
(function(){
  var CONFIG={
    email:"afifahalia62@gmail.com",
    linkedin: "https://www.linkedin.com/in/alia-afifah-02b136307/",
    availability:"Internship, 15 March to 18 June 2027"
  };
  var INTERESTS=["AI development","data analytics","software engineering"];

  var ICONS={
    face:'<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="11" r="3"/><path d="M7.5 17c1-2 2.8-3 4.5-3s3.5 1 4.5 3"/>',
    chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.5A8 8 0 1 1 21 12z"/><path d="M9 11h.01M12 11h.01M15 11h.01"/>',
    sprout:'<path d="M12 21v-8"/><path d="M12 13c0-4-3-6-7-6 0 4 3 6 7 6z"/><path d="M12 15c0-3 2.5-5 6-5 0 3.5-2.5 5-6 5z"/>',
    web:'<path d="M3 4h18v14H3z"/><path d="M3 9h18M8 22h8M12 18v4"/><path d="M7 6.5h.01M10 6.5h.01"/>',
    pin:'<path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/>'
  };
  function icon(k){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+ICONS[k]+"</svg>"}

  var PROJECTS=[
  {
    id:"deepfake",
    title:"Deepfake Facial Image Detection",
    cat:["ai"],
    status:"Final Year Project, live demo",
    icon:"face",
    tone:"p3",
    demo:"https://alia-deepfake-detection.streamlit.app/",
    summary:"Developing a deep learning-based system to classify facial images as real or fake, focusing on face-swapped content and the misuse of non-consensual media.",
    note:"Live prototype deployed on Streamlit Community Cloud using a fine-tuned ResNet50 model.",
    question:"AI-generated and manipulated facial images can be misused to create misleading or non-consensual media. This project investigates how deep learning can help distinguish authentic facial images from face-swapped images, with consideration for Malaysian facial media and image compression.",
    how:[
      "Develops a binary image classification approach to distinguish real facial images from fake or face-swapped images.",
      "Prepares facial image datasets through preprocessing, quality filtering and suitable data preparation techniques.",
      "Explores transfer learning models for facial image classification.",
      "Evaluates model performance using accuracy, precision, recall, F1-score and a confusion matrix.",
      "Considers image compression similar to images shared through messaging platforms when assessing model robustness."
    ],
    tags:[
      "Python",
      "Deep Learning",
      "Transfer Learning",
      "Image Classification",
      "Face-swap Detection",
      "Streamlit",
      "Google Colab"
    ]
  },
  {
    id:"shopee",
    title:"Shopee Mobile Application Sentiment Analysis",
    cat:["data","ai"],
    status:"Machine learning project",
    icon:"chat",
    tone:"p4",
    summary:"Analysed approximately 2,400 Malay and English Shopee mobile application reviews using text preprocessing and four machine learning classifiers.",
    question:"Online application reviews contain useful feedback about user experiences, but analysing them manually can be time-consuming. This project applies sentiment analysis to identify patterns in user reviews and compare different classification approaches.",
    how:[
      "Collected approximately 2,400 Malay and English user reviews using Python's google-play-scraper.",
      "Performed text preprocessing to prepare review data for sentiment classification.",
      "Applied TF-IDF to represent textual reviews as numerical features.",
      "Compared Naive Bayes, Support Vector Machine (SVM), Decision Tree and Random Forest classifiers.",
      "Used stratified 10-fold cross-validation to evaluate model performance.",
      "Applied SMOTE to address class imbalance during model development.",
      "Developed the machine learning workflow using Altair AI Studio (RapidMiner)."
    ],
    tags:[
      "Python",
      "Altair AI Studio (RapidMiner)",
      "TF-IDF",
      "Sentiment Analysis",
      "Machine Learning",
      "SMOTE",
      "Naive Bayes",
      "SVM",
      "Decision Tree",
      "Random Forest"
    ]
  },

  {
    id:"terralux",
    title:"TerraLux: Smart Plant Monitoring System",
    cat:["iot"],
    status:"IoT project",
    icon:"sprout",
    tone:"p1",
    demo:"https://youtu.be/BI-DDqB1HSY?si=pXmbStu83psBo2Yo",
    summary:"Developed an IoT-based plant monitoring and irrigation system that monitors environmental conditions and soil moisture while supporting automated watering.",
    question:"Maintaining healthy plants requires consistent monitoring of environmental conditions and soil moisture. TerraLux explores how IoT technology can support plant care through real-time monitoring, notifications and automated irrigation.",
    how:[
      "Used an ESP8266 NodeMCU microcontroller as the main system controller.",
      "Integrated environmental and soil moisture sensors to monitor plant conditions.",
      "Displayed live sensor readings through the Blynk IoT application.",
      "Implemented mobile notifications to inform users about monitored conditions.",
      "Integrated an actuator to support automatic watering based on the system's conditions.",
      "Provided manual control to allow users to override automatic watering when needed."
    ],
    tags:[
      "ESP8266 NodeMCU",
      "C++",
      "Arduino IDE",
      "Blynk IoT",
      "Sensors",
      "Actuators",
      "IoT"
    ]
  },

  {
    id:"kidtrace",
    title:"KidTrace AI: Lost Child Intelligent Assistance System",
    cat:["ai"],
    status:"Sime Darby Property Universities Hackathon",
    icon:"pin",
    tone:"p2",
    demo:"https://kidtrace-ai.onrender.com/",
    summary:"Developed a prototype dashboard demonstrating how AI-assisted identification and monitoring could support responses to missing-child cases.",
    question:"When a child goes missing, relevant information needs to be reviewed and communicated efficiently. KidTrace explores the potential of AI-assisted technology to support identification and monitoring while keeping human review and response involved.",
    how:[
      "Developed a prototype dashboard using Python and Streamlit.",
      "Presented an AI-assisted approach to lost-child identification and monitoring.",
      "Designed the prototype to support the review of relevant information.",
      "Demonstrated how a dashboard could assist human monitoring and response.",
      "Participated in the Sime Darby Property Universities Hackathon as part of a team."
    ],
    tags:[
      "Python",
      "Streamlit",
      "Artificial Intelligence",
      "AI Prototyping",
      "Dashboard Development",
      "Hackathon"
    ]
  },
  {
    id: "camprush",
    title: "CampRush: Campus Event & Opportunity Platform",
    cat: ["web"],
    status: "ENT600 Group Project, interactive prototype",
    icon: "web",
    tone: "p1",
    summary: "Designed and built a mobile-friendly web prototype that centralises campus events, recommendations, RSVP, and code-based attendance tracking for UiTM students, clubs, and administrators.",
    note: "Interactive frontend prototype using browser localStorage and demo data; validated through a survey of 38 UiTM students.",
    question: "Campus event announcements are scattered across WhatsApp, Telegram, and social media, causing 65.8% of surveyed students to miss events due to late information.",
    how: [
      "Surveyed 38 UiTM students to identify pain points including chat overload (63.2%) and class clashes (55.3%).",
      "Created a Customer Trend Canvas, idea screening matrix, and NABC analysis to prioritise core features.",
      "Built an interactive HTML, CSS, and JavaScript prototype covering student, organiser, and administrator roles.",
      "Implemented rule-based event recommendations, one-click RSVP with live seat counts, calendar view, and check-in code verification."
    ],
    tags: [
      "HTML/CSS",
      "JavaScript",
      "UI/UX Prototyping",
      "User Research"
    ]
  },
  {
    id: "panic-buying-abm",
    title: "Agent-Based Simulation of Panic Buying Cascades",
    cat: ["ai"],
    status: "ISP623 Group Project, completed",
    icon: "sprout",
    tone: "p2",
    summary: "Simulated how rumour-driven fear spreads across a supermarket and triggers stock-outs using NetLogo, comparing purchase limits, restock announcements, and staff reassurance across 2,550 BehaviorSpace runs.",
    note: "Model parameters are assumed rather than calibrated to real retail sales data; results show a possible tipping region between contagion rates of 0.4 and 0.6.",
    question: "How does fear spreading among shoppers trigger panic buying cascades, and how well do purchase limits, restock announcements, and staffing levels prevent empty shelves?",
    how: [
      "Developed gossip.nls to trigger the shortage rumour at tick 20 and update shopper fear based on nearby empty shelves and neighbouring shoppers.",
      "Collaborated on a modular NetLogo 7.0.4 model with shoppers, staff, policy, and metrics modules version-controlled on GitHub.",
      "Ran edge-case verification tests and analysed 2,550 BehaviorSpace simulation runs across Experiments A to D with 95% confidence intervals.",
      "Found that a two-item purchase limit cut mean empty shelves from 12.98% to 0.81% at a 0.7 contagion rate, while balancing rationed trips."
    ],
    tags: [
      "NetLogo",
      "Agent-Based Modelling",
      "BehaviorSpace",
      "Data Analysis"
    ]
  },
  {
    id: "urban-disaster-mas",
    title: "Autonomous Urban Disaster Relief & Triage MAS",
    cat: ["ai"],
    status: "ISP623 Individual Design Report",
    icon: "pin",
    tone: "p3",
    summary: "Designed a decentralised Belief-Desire-Intention (BDI) Multi-Agent System coordinating a UAV drone, ground medic rover, and supply dispatch agent for urban earthquake response without a central controller.",
    note: "Architectural design and formal specification only; physical deployment and simulation tuning are outside the scope of this report.",
    question: "How can specialised autonomous agents coordinate survivor detection, route assessment, and emergency supply delivery under partial observability and unreliable communication?",
    how: [
      "Classified the earthquake environment and formulated percept sets, action sets, and confidence-based belief updates for all three agents.",
      "Selected a BDI architecture with a single-minded commitment strategy and event-based reconsideration gates (G0 to G4).",
      "Specified agent roles, permissions, liveness/safety invariants, and FIPA-ACL peer-to-peer protocols using the Gaia methodology.",
      "Defined autonomy boundaries requiring human supervisor approval for safety-critical actions, plus failure-handling and timeout rules."
    ],
    tags: [
      "Multi-Agent Systems",
      "BDI Architecture",
      "Gaia Methodology",
      "FIPA-ACL"
    ]
  },
  {
    id: "cross-border-logistics",
    title: "Semantic Protocol for Cross-Border Logistics & Customs",
    cat: ["ai"],
    status: "ISP623 Individual Specification Report",
    icon: "chat",
    tone: "p4",
    summary: "Specified a semantic communication and coordination protocol for Freight Forwarder, Terminal Crane, and Customs Inspection agents using an OWL DL ontology, FIPA-ACL speech acts, and the Contract Net Protocol.",
    note: "Formal specification with worked calculations and deadlock-freedom proofs; not yet simulated on a FIPA-compliant platform.",
    question: "How can autonomous agents from separate authorities share a common vocabulary, negotiate perishable cargo transfers, and execute a joint plan without deadlock?",
    how: [
      "Built the CBLC OWL DL ontology (TBox, ABox, DL axioms, and RDF Turtle) to map heterogeneous forwarder, terminal, and customs vocabularies.",
      "Formalised FIPA-ACL speech acts (cfp, propose, accept-proposal, request, inform) with feasibility preconditions, rational effects, and exception states.",
      "Modelled decentralised task allocation with Contract Net and a normalised multi-criteria utility function balancing cold-chain exposure, cost, and ETA.",
      "Proved schedulability via a precedence DAG (43 min critical path vs 90 min deadline) and deadlock freedom using strict resource ordering, leases, and ageing priority."
    ],
    tags: [
      "OWL DL / RDF",
      "FIPA-ACL",
      "Contract Net Protocol",
      "Multi-Agent Systems"
    ]
  },
  {
    id:"jpn-dashboard",
    title:"JPN Kelantan Department Information Dashboard",
    cat:["web"],
    status:"Internship project",
    icon:"web",
    tone:"p3",
    summary:"Developed a web-based dashboard to organise and present departmental information, organisational structure and details of schools offering the Integrated Special Education Programme (PPKI).",
    question:"Departmental information can be difficult to access when details are stored across different documents and records. This project aimed to organise important information about the Special Education Sector at JPN Kelantan into a centralised web dashboard for easier reference.",
    how:[
      "Developed a web-based dashboard during an internship at the Special Education Sector, JPN Kelantan.",
      "Used PHP and SQL to support the system's functionality and data management.",
      "Implemented the interface using HTML and CSS.",
      "Organised departmental information, including the organisational structure and department-related details.",
      "Included information about schools offering the Integrated Special Education Programme (PPKI).",
      "Presented relevant departmental information such as vision, mission and basic SKPK information."
    ],
    tags:[
      "PHP",
      "SQL",
      "HTML",
      "CSS",
      "Web Development",
      "Database Management",
      "XAMPP"
    ]
  }
];
  var FILTERS=[
    ["all","All"],
    ["ai","AI & ML"],
    ["data","Data"],
    ["iot","IoT"],
    ["web","Web Development"]
  ];
  var GROUPS=[
    ["Programming","p1",["Python","SQL","PHP","HTML","CSS","Java","JavaScript","C++"]],
    ["AI and data analytics","p3",["Deep Learning","Image Classification","Sentiment Analysis","Machine Learning","TF-IDF","SMOTE"]],
    ["Tools and platforms","p4",["Google Colab","Altair AI Studio (RapidMiner)","Streamlit","MySQL","MongoDB","XAMPP","Arduino IDE","Blynk IoT"]],
    ["Professional skills","p2",["Analytical thinking","Problem-solving","Technical troubleshooting","Teamwork","Communication"]],
    ["Multimedia and community","p1",["Event publicity","Photography","Multimedia documentation","MakerTech facilitation"]]
  ];

  var root=document.documentElement;
  var $=function(s,c){return (c||document).querySelector(s)};
  var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Theme ---------- */
  var themeBtn=$("#themeBtn"),mq=window.matchMedia("(prefers-color-scheme: dark)");
  try{var saved=localStorage.getItem("alia-theme");if(saved==="dark"||saved==="light")root.setAttribute("data-theme",saved)}catch(e){}
  var SUN='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var MOON='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  function currentTheme(){return root.getAttribute("data-theme")||(mq.matches?"dark":"light")}
  function paintTheme(){
    var dark=currentTheme()==="dark";
    themeBtn.innerHTML=dark?SUN:MOON;
    themeBtn.setAttribute("aria-label","Switch to "+(dark?"light":"dark")+" mode");
    themeBtn.title="Switch to "+(dark?"light":"dark")+" mode";
  }
  themeBtn.addEventListener("click",function(){
    var next=currentTheme()==="dark"?"light":"dark";
    root.setAttribute("data-theme",next);
    try{localStorage.setItem("alia-theme",next)}catch(e){}
    paintTheme();
  });
  if(mq.addEventListener)mq.addEventListener("change",paintTheme);
  paintTheme();

  /* ---------- Toast ---------- */
  var toastEl=$("#toast"),toastT;
  function toast(msg){toastEl.textContent=msg;toastEl.classList.add("show");clearTimeout(toastT);toastT=setTimeout(function(){toastEl.classList.remove("show")},2000)}

  /* ---------- Typed interests line ---------- */
  var typed=$("#typed"),caret=$(".caret");
  if(reduce){typed.textContent=INTERESTS.join(", ");caret.hidden=true}
  else{
    var pi=0,ci=0,del=false;
    (function tick(){
      var w=INTERESTS[pi],d=del?35:70;
      typed.textContent=w.slice(0,ci);
      if(!del&&ci===w.length){del=true;d=1500}
      else if(del&&ci===0){del=false;pi=(pi+1)%INTERESTS.length;d=350}
      else ci+=del?-1:1;
      setTimeout(tick,d);
    })();
  }

  /* ---------- Pointer parallax on the photo ---------- */
  var hero=$("#hero"),hp=$("#heroPhoto");
  if(!reduce&&window.matchMedia("(hover: hover)").matches){
    hero.addEventListener("pointermove",function(e){
      var r=hero.getBoundingClientRect();
      hp.style.setProperty("--mx",(((e.clientX-r.left)/r.width)*2-1).toFixed(3));
      hp.style.setProperty("--my",(((e.clientY-r.top)/r.height)*2-1).toFixed(3));
    });
    hero.addEventListener("pointerleave",function(){hp.style.setProperty("--mx",0);hp.style.setProperty("--my",0)});
  }

  /* ---------- Optional images ---------- */
  function projImg(p){return '<img src="images/projects/'+p.id+'.jpg" alt="'+p.title+' preview" loading="lazy" decoding="async" data-optional>'}
  function dropBroken(scope){(scope||document).querySelectorAll("img[data-optional]").forEach(function(i){if(i.complete&&i.naturalWidth===0)i.remove()})}
  document.addEventListener("error",function(e){var t=e.target;if(t&&t.tagName==="IMG"&&t.hasAttribute("data-optional"))t.remove()},true);

  /* ---------- Projects ---------- */
  var activeFilter="all",activeSkill=null;
  var filtersEl=$("#filters"),gridEl=$("#grid"),emptyEl=$("#empty");
  function count(c){return c==="all"?PROJECTS.length:PROJECTS.filter(function(p){return p.cat.indexOf(c)>-1}).length}
  function renderFilters(){
    filtersEl.innerHTML="";
    FILTERS.forEach(function(f){
      var b=document.createElement("button");b.type="button";b.className="chip-btn";b.setAttribute("aria-pressed",String(activeFilter===f[0]));
      b.innerHTML=f[1]+'<span class="n">'+count(f[0])+"</span>";
      b.addEventListener("click",function(){activeFilter=f[0];renderFilters();renderGrid()});
      filtersEl.appendChild(b);
    });
  }
  function renderGrid(){
    var list=PROJECTS.filter(function(p){return activeFilter==="all"||p.cat.indexOf(activeFilter)>-1});
    gridEl.innerHTML="";emptyEl.hidden=list.length>0;
    list.forEach(function(p){
      var a=document.createElement("article");a.className="card reveal";a.setAttribute("data-id",p.id);
      if(activeSkill){a.classList.add(p.tags.indexOf(activeSkill)>-1?"is-match":"is-dim")}
      a.innerHTML='<div class="media" style="--tone:var(--'+p.tone+')">'+icon(p.icon)+projImg(p)+'<span class="stat">'+p.status+'</span></div><div class="card-body"><h3><button type="button" aria-haspopup="dialog">'+p.title+'</button></h3><p>'+p.summary+'</p><div class="tags">'+p.tags.slice(0,4).map(function(t){return '<span class="tag">'+t+"</span>"}).join("")+(p.tags.length>4?'<span class="tag">+'+(p.tags.length-4)+"</span>":"")+'</div><span class="more" aria-hidden="true">Open case file →</span></div>';
      $("button",a).addEventListener("click",function(){openProject(p)});
      gridEl.appendChild(a);dropBroken(a);
    });
  }

  /* ---------- Case-File Modal ---------- */
  var dlg=$("#dlg");
  function buildDemoWidget(p){
    if(p.id==="terralux"){
      return '<div class="demo-card">'+
        '<div class="demo-head"><b>TerraLux Live Preview</b><small>Sample readings</small></div>'+
        '<div class="demo-row"><span>Soil moisture</span><strong id="tl-moist">42%</strong></div>'+
        '<div class="demo-row"><span>Temperature</span><strong>28°C</strong></div>'+
        '<div class="demo-row"><span>Humidity</span><strong>70%</strong></div>'+
        '<button type="button" class="demo-btn" id="tl-water">Water now</button>'+
        '<p class="demo-note" id="tl-note">Tap to simulate automatic irrigation.</p>'+
      '</div>';
    }
    if(p.id==="shopee"){
      return '<div class="demo-card" style="background:var(--p4)">'+
        '<div class="demo-head"><b>Dataset Snapshot</b><small>Altair AI Studio</small></div>'+
        '<div class="demo-row"><span>Reviews analysed</span><strong>~2,400</strong></div>'+
        '<div class="demo-row"><span>Validation</span><strong>10-fold CV</strong></div>'+
        '<div class="demo-row"><span>Class balance</span><strong>SMOTE</strong></div>'+
        '<p class="demo-note">Compared Naive Bayes, SVM, Decision Tree &amp; Random Forest.</p>'+
      '</div>';
    }
    if(p.id==="panic-buying-abm"){
      return '<div class="demo-card" style="background:var(--p2)">'+
        '<div class="demo-head"><b>Simulation Snapshot</b><small>NetLogo 7.0.4</small></div>'+
        '<div class="demo-row"><span>Official runs</span><strong>2,550</strong></div>'+
        '<div class="demo-row"><span>No limit</span><strong>12.98%</strong></div>'+
        '<div class="demo-row"><span>Limit = 2 items</span><strong>0.81%</strong></div>'+
        '<p class="demo-note">Mean empty shelves at contagion rate 0.7.</p>'+
      '</div>';
    }
    return '<div class="demo-card" style="padding:12px;background:var(--surface-2)">'+projImg(p)+'</div>';
  }

  function openProject(p){
    var idx=PROJECTS.indexOf(p)+1;
    var num=(idx<10?"0":"")+idx;
    var stepsHtml=p.how.slice(0,3).map(function(h,i){
      return '<li><span class="step-num">0'+(i+1)+'</span><p>'+h+'</p></li>';
    }).join("");
    var demoHtml=p.demo?'<a class="btn btn-primary" href="'+p.demo+'" target="_blank" rel="noopener" style="margin-top:14px;width:100%">Open live demo ↗</a>':"";
    var videoHtml=p.video?'<h4>Project demo</h4><div class="vid-wrap"><iframe src="'+p.video+'" title="'+p.title+' demo" allowfullscreen loading="lazy"></iframe></div>':"";
    dlg.className="case-dlg";
    dlg.innerHTML=
      '<div class="case-top" style="--tone:var(--'+p.tone+')">'+
        '<span class="case-badge">Case File / '+num+'</span>'+
        '<button class="close" type="button" data-close>Close</button>'+
      '</div>'+
      '<div class="case-head">'+
        '<h3 id="dlgTitle">'+p.title+'</h3>'+
        '<span class="case-sub">'+p.status+'</span>'+
      '</div>'+
      '<div class="case-grid">'+
        '<ul class="steps">'+stepsHtml+'</ul>'+
        '<div>'+buildDemoWidget(p)+demoHtml+'</div>'+
      '</div>'+
      '<div class="case-details">'+
        videoHtml+
        '<details><summary>Read full technical details</summary>'+
          '<p style="margin-top:10px">'+p.question+'</p>'+
          (p.note?'<p class="dlg-note">'+p.note+'</p>':'')+
          '<h4 style="margin:16px 0 8px;color:var(--accent)">Tools and methods</h4>'+
          '<div class="dlg-tags">'+p.tags.map(function(t){return '<span class="tag">'+t+'</span>'}).join("")+'</div>'+
        '</details>'+
      '</div>';
    dlg.showModal();dropBroken(dlg);
  }
  dlg.addEventListener("click",function(e){if(e.target===dlg||e.target.closest("[data-close]"))dlg.close()});

  document.addEventListener("click",function(e){
    if(e.target&&e.target.id==="tl-water"){
      var m=document.getElementById("tl-moist"),n=document.getElementById("tl-note");
      if(m&&n){
        var v=parseInt(m.textContent,10)||42,next=v<65?v+16:42;
        m.textContent=next+"%";
        n.textContent=next>v?"Soil moisture rose from "+v+"% to "+next+"%.":"Reset to dry soil (42%). Tap again.";
      }
    }
  });

  /* ---------- Skills ---------- */
  var groupsEl=$("#groups"),statusEl=$("#skillStatus"),clearBtn=$("#skillClear");
  function usedIn(skill){return PROJECTS.filter(function(p){return p.tags.indexOf(skill)>-1})}
  GROUPS.forEach(function(g){
    var box=document.createElement("div");box.className="group reveal";box.style.setProperty("--tone","var(--"+g[1]+")");
    box.innerHTML="<h3>"+g[0]+'</h3><div class="chips"></div>';
    var chips=$(".chips",box);
    g[2].forEach(function(s){
      var u=usedIn(s);
      if(u.length){
        var b=document.createElement("button");b.type="button";b.className="chip";b.setAttribute("aria-pressed","false");b.setAttribute("data-skill",s);
        b.innerHTML=s+'<span class="n" aria-label="used in '+u.length+(u.length>1?" projects":" project")+'">'+u.length+"</span>";
        b.addEventListener("click",function(){selectSkill(activeSkill===s?null:s)});
        chips.appendChild(b);
      }else{
        var sp=document.createElement("span");sp.className="chip plain";sp.textContent=s;chips.appendChild(sp);
      }
    });
    groupsEl.appendChild(box);
  });
  function selectSkill(s){
    activeSkill=s;
    document.querySelectorAll("[data-skill]").forEach(function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-skill")===s))});
    clearBtn.hidden=!s;
    if(s){
      var u=usedIn(s);
      statusEl.innerHTML="<b>"+s+"</b> is used in "+u.length+(u.length>1?" projects: ":" project: ")+u.map(function(p){return p.title}).join(", ")+".";
      if(activeFilter!=="all"){activeFilter="all";renderFilters()}
    }else{statusEl.textContent="Select a skill to see where I used it."}
    renderGrid();
  }
  clearBtn.addEventListener("click",function(){selectSkill(null)});

  /* ---------- Contact ---------- */
  var rows=$("#rows");
  function row(dt,dd){var r=document.createElement("div");r.className="row";r.innerHTML="<dt>"+dt+"</dt><dd>"+dd+"</dd>";rows.appendChild(r);return r}
  var er=row("Email",'<span id="emailText">'+CONFIG.email+"</span>");
  var cb=document.createElement("button");cb.type="button";cb.className="chip-btn";cb.textContent="Copy";
  cb.setAttribute("aria-label","Copy email address");
  cb.addEventListener("click",function(){
    var txt=CONFIG.email,node=$("#emailText");
    var done=function(){toast("Email copied")};
    var fb=function(){var r=document.createRange();r.selectNodeContents(node);var s=window.getSelection();s.removeAllRanges();s.addRange(r);toast("Selected. Press Ctrl+C to copy")};
    try{navigator.clipboard.writeText(txt).then(done,fb)}catch(e){fb()}
  });
  er.appendChild(cb);
  row("LinkedIn",'<a href="'+CONFIG.linkedin+'" target="_blank" rel="noopener">View profile</a>');
  row("Availability",CONFIG.availability);

  /* ---------- Scroll state: header, active nav, back to top ---------- */
  var header=$("#header"),toTop=$("#toTop");
  var links=[].slice.call(document.querySelectorAll(".nav a")),secs=links.map(function(a){return $(a.getAttribute("href"))}),ticking=false;
  function onScroll(){
    var h=document.documentElement.scrollHeight-window.innerHeight;
    header.classList.toggle("scrolled",window.scrollY>8);
    toTop.classList.toggle("show",window.scrollY>700);
    var cur=-1,off=160;
    secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<=off)cur=i});
    if(h>0&&window.scrollY>=h-4)cur=secs.length-1;
    links.forEach(function(a,i){if(i===cur)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current")});
    ticking=false;
  }
  window.addEventListener("scroll",function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
  window.addEventListener("resize",onScroll);
  toTop.addEventListener("click",function(){window.scrollTo({top:0,behavior:reduce?"auto":"smooth"})});
  document.querySelectorAll("section[id]").forEach(function(s){s.style.scrollMarginTop="84px"});

  renderFilters();renderGrid();onScroll();dropBroken();
})();