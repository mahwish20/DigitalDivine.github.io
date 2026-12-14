(()=>{"use strict";
const BOOK="https://calendly.com/digital-divine2000/30min",PHONE="+923165176695";
const $=s=>document.querySelector(s);
$("#yr").textContent=new Date().getFullYear();

/* ---------- Reviews (from client file) ---------- */
const R=[["Michael Anderson","Real Estate Agency · United States","Digital Divine Agency completely transformed our online presence. From website improvements to digital marketing, their team understood our business goals and delivered outstanding results. Their professionalism, creativity, and attention to detail made the entire experience seamless."],
["Sophie Schneider","E-commerce Store Owner · Germany","Working with Digital Divine was an excellent experience. They helped us create a more engaging online shopping experience with a professional website and thoughtful design. Their communication was clear, deadlines were respected, and the quality of work exceeded our expectations."],
["Khalid Al Mansoori","Restaurant Owner · Dubai, UAE","The team at Digital Divine Agency did a marvelous job bringing our restaurant brand to life online. Our website looks modern, attractive, and easy to navigate. They understood the importance of presenting our food and atmosphere in the right way. Highly professional and creative team!"],
["Dr. Ayesha Rahman","Medical Practitioner · Pakistan","I am extremely pleased with the services provided by Digital Divine Agency. They created a professional digital presence that reflects the credibility and trust essential in healthcare. The team was patient, responsive, and genuinely interested in understanding my requirements. Excellent work!"],
["Antoine Laurent","Dental Clinic Owner · France","Digital Divine Agency delivered exactly what we needed: a polished, professional, and user-friendly digital presence for our dental practice. They paid attention to every detail and made the process straightforward. I particularly appreciated their ability to turn our ideas into a beautiful final product."],
["Faisal Al Harbi","Gym & Fitness Studio Owner · Saudi Arabia","Our experience with Digital Divine has been fantastic. They brought fresh ideas to our digital marketing and helped us present our fitness brand in a much more engaging way. Their creative approach, professionalism, and commitment to quality really stand out."],
["Olivia Bennett","Spa & Beauty Salon Owner · United Kingdom","Digital Divine Agency understood the luxury and elegance we wanted our salon brand to communicate. They delivered a beautiful online experience and helped us present our services professionally. The team was incredibly supportive, creative, and easy to work with. I would happily recommend their services."],
["Lukas Weber","Law Firm Partner · Germany","We wanted a digital presence that communicated professionalism, reliability, and trust. Digital Divine Agency understood these priorities from the beginning. Their work was structured, their communication was excellent, and the final outcome was impressive. A dependable digital partner."],
["Hamza Siddiqui","Digital Retail Business Owner · Pakistan","What impressed me most was their ability to understand our business rather than simply offering generic digital services. From website development to social media presentation, everything was handled professionally. They were responsive, creative, and committed to delivering quality. Great experience overall!"],
["Camille Moreau","Consulting Business Owner · France","I highly appreciate the professionalism and dedication of the Digital Divine team. They brought our vision to life with a thoughtful design and a strong digital strategy. The entire process was well-managed, transparent, and collaborative. Their work truly exceeded my expectations."]];
$("#revs").innerHTML=R.map((r,i)=>`<div class="carousel-item${i?"":" active"}"><div class="glass rev mx-auto" style="max-width:760px"><div class="d-flex gap-3 align-items-center mb-3"><div class="av">${r[0].replace("Dr. ","").split(" ").map(w=>w[0]).join("")}</div><div><b>${r[0]}</b><br><small class="lead-m">${r[1]}</small></div></div><div class="text-warning mb-2" aria-label="5 stars"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></div><p class="mb-0">“${r[2]}”</p></div></div>`).join("");

/* ---------- Sparkles / bokeh canvas ---------- */
const cv=$("#sparkles"),cx=cv.getContext("2d");let W,H,P=[];
const rs=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};rs();addEventListener("resize",rs);
const cols=["106,92,255","0,194,255","255,95,162"];
for(let i=0;i<(innerWidth<768?28:60);i++)P.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*5+1,v:Math.random()*.4+.1,c:cols[i%3],t:Math.random()*6});
(function loop(){cx.clearRect(0,0,W,H);P.forEach(p=>{p.y-=p.v;p.t+=.02;if(p.y<-10){p.y=H+10;p.x=Math.random()*W}
 const a=.25+.25*Math.sin(p.t);cx.beginPath();cx.arc(p.x+Math.sin(p.t)*8,p.y,p.r,0,7);cx.fillStyle=`rgba(${p.c},${a})`;cx.shadowBlur=14;cx.shadowColor=`rgba(${p.c},.6)`;cx.fill()});requestAnimationFrame(loop)})();

/* ---------- GSAP animations ---------- */
gsap.registerPlugin(ScrollTrigger);
gsap.from(".navbar",{y:-80,opacity:0,duration:.9,ease:"power3.out"});
gsap.utils.toArray(".reveal").forEach(el=>gsap.from(el,{y:50,opacity:0,duration:.9,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 88%"}}));
gsap.to(".float-card",{y:-12,repeat:-1,yoyo:true,duration:2.2,ease:"sine.inOut",stagger:.6});
document.querySelectorAll("[data-n]").forEach(el=>{const o={v:0};gsap.to(o,{v:+el.dataset.n,duration:2,ease:"power2.out",scrollTrigger:{trigger:el,start:"top 95%"},onUpdate:()=>el.textContent=Math.round(o.v)})});
Fancybox.bind("[data-fancybox]",{});

/* ---------- Countdown (rolling 48h offer, saved per visitor) ---------- */
let end;try{end=+localStorage.getItem("ddEnd")}catch(e){}
if(!end||end<Date.now()){end=Date.now()+48*36e5;try{localStorage.setItem("ddEnd",end)}catch(e){}}
const pad=n=>String(n).padStart(2,"0");
setInterval(()=>{let d=Math.max(0,end-Date.now());$("#h").textContent=pad(Math.floor(d/36e5));$("#m").textContent=pad(Math.floor(d/6e4)%60);$("#s").textContent=pad(Math.floor(d/1e3)%60)},1e3);

/* ---------- Booking links: always safe new-tab ---------- */
document.querySelectorAll("a.book").forEach(a=>{a.target="_blank";a.rel="noopener"});

/* ---------- Toastify social proof (bottom centre, closable) ---------- */
const names=["Ahmed Raza","Ayesha Khan","Bilal Chaudhry","Fatima Noor","Usman Tariq","Hira Malik","Zain Abbas","Sana Iqbal","Hassan Sheikh","Maryam Siddiqui"],
cities=["Lahore","Karachi","Islamabad","Faisalabad","Multan","Rawalpindi"],
items=["SEO Services","Website Design and Development","Social Media Marketing","AI Search Optimization (GEO/AEO)","a Free Strategy Call"];
function toast(){const n=names[Math.random()*names.length|0],c=cities[Math.random()*cities.length|0],it=items[Math.random()*items.length|0];
 const t=Toastify({text:`<span style="font-size:1.4rem">🇵🇰</span><span><b>${n}</b> from ${c}<br><small>${it==="a Free Strategy Call"?"booked":"ordered"} ${it} · ${1+(Math.random()*50|0)} min ago</small></span><i class="fa-solid fa-xmark x" role="button" aria-label="Dismiss"></i>`,
 escapeMarkup:false,duration:5000,gravity:"bottom",position:"center",className:"dd",stopOnFocus:true,offset:{y:10}}).showToast();
 t.toastElement.querySelector(".x").onclick=()=>t.hideToast()}
setTimeout(function loop(){toast();setTimeout(loop,9000+Math.random()*9000)},6000);

/* ---------- Chatbot: adaptive suggestions + marketing logic ---------- */
const chat=$("#chat"),msgs=$("#msgs"),sg=$("#sugg");let seen=new Set(),turns=0,over=false;
const KB={
"SEO Services":["Our SEO services cover technical fixes, content and link building, so you rank for searches that bring buyers, not just clicks.",["How to rank on ChatGPT","Pricing","Web Design"]],
"Web Design":["We design fast, mobile-first sites with schema built in. Affordable web design for entrepreneurs starts with a free call.",["SEO Services","Pricing","Social Media"]],
"Social Media":["We run social media marketing for coaches, clinics, shops and creators: content, ads and community.",["Pricing","SEO Services","Book a Call"]],
"How to rank on ChatGPT":["AI search optimization (GEO/AEO) makes your brand quotable: answer-first content, entity schema and trust signals. Few agencies offer it yet, so early movers win.",["SEO Services","Pricing","Book a Call"]],
"Pricing":["Plans are Launch, Growth and Authority, tailored after a free 30-minute strategy call. Right now the free audit offer is live.",["Book a Call","Not sure yet","SEO Services"]],
"Not sure yet":["No problem. Most clients start with a free audit so there's nothing to risk. Want the quickest first step?",["Book a Call","WhatsApp us","End chat"]],
"WhatsApp us":["Opening WhatsApp for you.",["Book a Call","End chat"]]};
const def=["SEO Services","Web Design","Social Media","How to rank on ChatGPT"];
function say(t,c){const d=document.createElement("div");d.className="m "+c;d.innerHTML=t;msgs.appendChild(d);msgs.scrollTop=1e9}
function btns(a){sg.innerHTML="";a.filter(x=>!seen.has(x)||["Book a Call","End chat"].includes(x)).concat(turns>1&&!a.includes("End chat")?["End chat"]:[]).slice(0,4).forEach(x=>{const b=document.createElement("button");b.textContent=x;b.onclick=()=>pick(x);sg.appendChild(b)})}
function finish(){over=true;say("This conversation has been ended. Please contact our customer support for more details",'bot');sg.innerHTML=`<a class="btn btn-divine w-100" href="tel:${PHONE}"><i class="fa-solid fa-phone me-2"></i>Call Customer Support</a>`}
function pick(x){if(over)return;say(x,"me");turns++;
 if(x==="End chat")return finish();
 if(x==="Book a Call"){say(`Great choice. Pick a time here: <a href="${BOOK}" target="_blank" rel="noopener"><b>Book a Free Strategy Call</b></a>`,"bot");seen.add(x);return btns(["End chat","Pricing"])}
 if(x==="WhatsApp us")window.open("https://wa.me/923165176695?text=Hello%20Digital%20Divine%20Agency","_blank","noopener");
 const k=KB[x];seen.add(x);say(k[0],"bot");
 if(turns>=3)say(`Since you're exploring, a <a href="${BOOK}" target="_blank" rel="noopener">free strategy call</a> gets you a personal plan at zero cost.`,"bot");
 btns(k[1])}
$("#chatBtn").onclick=()=>{chat.style.display=chat.style.display==="flex"?"none":"flex";if(!msgs.children.length){say("Hi! 👋 I'm the Divine Assistant. What would you like to grow today?","bot");btns(def)}};
$("#chatX").onclick=()=>chat.style.display="none";
})();
