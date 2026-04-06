/* empty css              */(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const d of a.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&i(d)}).observe(document,{childList:!0,subtree:!0});function t(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(r){if(r.ep)return;r.ep=!0;const a=t(r);fetch(r.href,a)}})();function re(){if(!window.io)return;const e=(window.API_BASE_URL||"/api").replace(/\/api$/,"");window.io(e,{transports:["websocket","polling"]}).on("order_updated",i=>{window.dispatchEvent(new CustomEvent("orderUpdated",{detail:i}))})}function oe(n,e){let t=document.getElementById("message-container");t||(t=document.createElement("div"),t.id="message-container",t.className="fixed top-4 right-4 z-[9999] space-y-3 pointer-events-none w-full max-w-sm",document.body.appendChild(t));const i="msg-"+Date.now();let r="",a="";switch(n){case"success":r="check-circle",a="bg-green-600";break;case"error":r="x-octagon",a="bg-red-600";break;case"info":r="info",a="bg-blue-600";break;default:r="message-square",a="bg-gray-600"}const d=`
           <div id="${i}" class="flex items-center p-4 rounded-xl shadow-lg ${a} text-white transition-all duration-300 transform translate-x-full opacity-0 pointer-events-auto">
               <i data-lucide="${r}" class="w-5 h-5 mr-3 flex-shrink-0"></i>
               <span>${e}</span>
               <button onclick="document.getElementById('${i}').remove()" class="ml-auto text-white/70 hover:text-white">
                    <i data-lucide="x" class="w-4 h-4"></i>
               </button>
           </div>
       `;t.insertAdjacentHTML("beforeend",d);const l=document.getElementById(i);window.lucide&&lucide.createIcons(),setTimeout(()=>{l&&(l.classList.remove("translate-x-full","opacity-0"),l.classList.add("translate-x-0","opacity-100"))},50),setTimeout(()=>{l&&(l.classList.add("translate-x-full","opacity-0"),l.classList.remove("translate-x-0","opacity-100"),setTimeout(()=>l.remove(),300))},5e3)}function se(){try{const n=localStorage.getItem("tt_cart");return n?JSON.parse(n):[]}catch(n){return console.error("Error reading cart:",n),[]}}function F(){const n=se(),e=document.querySelectorAll(".cart-count"),t=n.reduce((i,r)=>i+(r.quantity||1),0);e.forEach(i=>{i.textContent=t>9?"9+":t.toString(),i.classList.toggle("hidden",t===0)})}function ae(){try{const n=localStorage.getItem("tt_wishlist");return n?JSON.parse(n):[]}catch(n){return console.error("Error reading wishlist:",n),[]}}function ce(){const n=ae(),e=document.querySelectorAll(".wishlist-count"),t=n.length;e.forEach(i=>{i.textContent=t>9?"9+":t.toString(),i.classList.toggle("hidden",t===0)})}function le(){return localStorage.getItem("tt_token")}function de(){return!!le()}function ue(){localStorage.removeItem("tt_token"),localStorage.removeItem("tt_cart"),oe("info","Logged out successfully."),F(),setTimeout(()=>window.location.href="/index.html",1e3)}function he(){const n=window.location.pathname.split("/").pop()||"index.html",e=[{name:"Tech Turf",href:"index.html"},{name:"Quinta",href:"pages/quinta.html"},{name:"Trend Hive",href:"pages/trend_hive.html"},{name:"Click Sphere",href:"pages/click_sphere.html"},{name:"Shop",href:"pages/shopping.html"}];me(de(),e,n)}function me(n,e,t){const i=n?`<a href="/pages/account.html" class="transition-link text-white/70 hover:text-white px-3 py-2 rounded-lg transition-colors font-medium text-sm">
                <i data-lucide="user" class="w-5 h-5 inline-block mr-1 align-sub"></i> Account
            </a>
            <button id="logout-btn" class="magnetic-btn px-4 py-2 bg-red-600/70 text-white font-semibold rounded-lg hover:bg-red-500 transition-all text-sm">
                Sign Out
            </button>`:`<a href="/pages/login.html" class="transition-link text-white/70 hover:text-white px-3 py-2 rounded-lg transition-colors font-medium text-sm">Sign In</a>
            <a href="/pages/register.html" class="magnetic-btn px-4 py-2 bg-orange-600/70 text-white font-semibold rounded-lg hover:bg-orange-500 transition-all text-sm">
                Register
            </a>`,r=`
       <nav class="fixed top-6 left-1/2 -translate-x-1/2 w-[95%] max-w-5xl z-50 transition-all duration-500 liquid-glass" id="site-header">
           <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div class="flex justify-between items-center h-16">
                   <a href="/index.html" class="flex-shrink-0 flex items-center transition-link">
                       <i data-lucide="rocket" class="w-7 h-7 text-orange-500 mr-2"></i>
                       <span class="text-xl font-bold tracking-wider text-white hidden sm:block">TECH TURF</span>
                       <span class="text-xl font-bold tracking-wider text-white sm:hidden">TT</span>
                   </a>
   
                   <div class="hidden md:flex md:items-center space-x-1">
                       ${e.map(d=>`
                           <a href="/${d.href}" class="transition-link text-white/70 hover:text-white px-3 py-2 rounded-lg transition-colors font-medium text-sm
                           ${t===d.href.split("/").pop()?"bg-orange-600/20 text-white":""}">
                               ${d.name}
                           </a>
                       `).join("")}
                   </div>
                   
                   <div class="hidden md:flex items-center space-x-3">
                        <a href="/pages/wishlist.html" class="relative text-white/80 hover:text-white p-2">
                             <i data-lucide="heart" class="w-5 h-5"></i>
                             <span class="wishlist-count absolute top-0 right-0 px-1.5 py-0.5 text-[9px] font-bold text-white bg-red-600 rounded-full hidden">0</span>
                        </a>
                        <a href="/pages/cart.html" class="relative text-white/80 hover:text-white p-2">
                             <i data-lucide="shopping-bag" class="w-5 h-5"></i>
                             <span class="cart-count absolute top-0 right-0 px-1.5 py-0.5 text-[9px] font-bold text-white bg-orange-600 rounded-full hidden">0</span>
                        </a>
                        <div class="flex items-center space-x-3 ml-2" id="desktop-auth-container">
                             ${i}
                        </div>
                   </div>
   
                   <div class="md:hidden flex items-center gap-4">
                       <button id="mobile-menu-btn" class="p-2 text-gray-400 hover:text-white">
                           <i data-lucide="menu" class="w-6 h-6"></i>
                       </button>
                   </div>
               </div>
           </div>
           
           <div class="md:hidden absolute w-full bg-[#05080f]/95 border-b border-white/5 shadow-2xl" id="mobile-menu" style="display: none;">
                <div class="px-2 pt-2 pb-3 space-y-1">
                    ${e.map(d=>`
                        <a href="/${d.href}" class="block text-white/70 hover:text-white px-3 py-2 rounded-md font-medium">
                            ${d.name}
                        </a>
                    `).join("")}
                    <div class="pt-4 border-t border-white/10 space-y-2" id="mobile-auth-container">
                        ${i}
                    </div>
                </div>
           </div>
       </nav>`,a=document.getElementById("header-container");if(a){a.innerHTML=r,window.lucide&&lucide.createIcons(),F(),ce();const d=document.getElementById("logout-btn");d&&(d.onclick=ue);const l=document.getElementById("mobile-menu-btn"),m=document.getElementById("mobile-menu");l&&m&&(l.onclick=()=>{const y=m.style.display==="block";m.style.display=y?"none":"block",l.querySelector("i").setAttribute("data-lucide",y?"menu":"x"),window.lucide&&lucide.createIcons()})}}function ge(){const n=`
       <footer class="relative z-10 border-t border-white/5 pt-12 pb-8 bg-[#05080f]/90">
           <div class="max-w-7xl mx-auto px-4 text-center">
               <div class="flex justify-center items-center mb-6">
                    <i data-lucide="rocket" class="w-6 h-6 text-orange-500 mr-2"></i>
                    <span class="text-xl font-bold tracking-wider text-white uppercase">Tech Turf</span>
               </div>
               <p class="text-gray-500 text-sm mb-8">Innovate • Inspire • Ignite. ${new Date().getFullYear()} Tech Turf.</p>
               <div class="flex justify-center gap-6 text-xs font-bold uppercase tracking-widest text-white/30">
                    <a href="/pages/terms_of_service.html" class="hover:text-white transition-colors">Terms</a>
                    <a href="/pages/privacy_policy.html" class="hover:text-white transition-colors">Privacy</a>
                    <a href="/pages/contact.html" class="hover:text-white transition-colors">Contact</a>
               </div>
           </div>
       </footer>`,e=document.getElementById("footer-container");e&&(e.innerHTML=n,window.lucide&&lucide.createIcons())}function pe(){if(document.getElementById("nexus-widget"))return;const n=document.createElement("div");n.id="nexus-widget",n.innerHTML=`
        <div id="nexus-panel" class="fixed bottom-24 right-6 w-[360px] h-[520px] bg-[#0b1537]/95 border border-white/10 rounded-3xl shadow-3xl overflow-hidden hidden z-50">
            <div class="flex items-center justify-between px-4 py-3 border-b border-white/10 text-white">
                <span class="text-xs font-black uppercase tracking-widest">Nexus AI</span>
                <button id="nexus-close"><i data-lucide="x" class="w-4 h-4"></i></button>
            </div>
            <iframe src="/pages/nexus_ai.html" class="w-full h-full border-0"></iframe>
        </div>
        <button id="nexus-toggle" class="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-orange-600 text-white shadow-2xl flex items-center justify-center hover:bg-orange-500 transition-all z-50">
            <i data-lucide="message-circle" class="w-6 h-6"></i>
        </button>`,document.body.appendChild(n),window.lucide&&lucide.createIcons();const e=document.getElementById("nexus-panel"),t=document.getElementById("nexus-toggle"),i=document.getElementById("nexus-close");t.onclick=()=>e.classList.toggle("hidden"),i.onclick=()=>e.classList.add("hidden")}function U(){const n=document.querySelectorAll(".reveal-hidden"),e=window.innerHeight;n.forEach(t=>{t.getBoundingClientRect().top<e-50&&t.classList.add("reveal-active")})}function fe(){const n=document.querySelectorAll(".tilt-3d");document.addEventListener("mousemove",e=>{n.forEach(t=>{const i=t.getBoundingClientRect(),r=(e.clientX-(i.left+i.width/2))/(i.width/2),a=(e.clientY-(i.top+i.height/2))/(i.height/2);t.style.transform=`perspective(1000px) rotateX(${-a*5}deg) rotateY(${r*5}deg)`})})}function we(){document.querySelectorAll(".magnetic-btn").forEach(n=>{n.addEventListener("mousemove",e=>{const t=n.getBoundingClientRect(),i=(e.clientX-t.left-t.width/2)*.2,r=(e.clientY-t.top-t.height/2)*.2;n.style.transform=`translate(${i}px, ${r}px)`}),n.addEventListener("mouseleave",()=>n.style.transform="")})}function ye(){document.querySelectorAll(".spotlight-group").forEach(n=>{n.addEventListener("mousemove",e=>{const t=n.getBoundingClientRect();n.style.setProperty("--mouse-x",`${e.clientX-t.left}px`),n.style.setProperty("--mouse-y",`${e.clientY-t.top}px`)})})}function ve(){he(),ge(),U(),window.addEventListener("scroll",U),fe(),ye(),we(),pe(),re(),window.lucide&&lucide.createIcons()}function xe(){const n=document.getElementById("three-container");if(!n||!window.THREE)return;n.innerHTML="";const e=new THREE.Scene,t=new THREE.PerspectiveCamera(45,window.innerWidth/window.innerHeight,.1,1e3);t.position.z=3.5;const i=new THREE.WebGLRenderer({antialias:!0,alpha:!0,powerPreference:"high-performance"});i.setSize(window.innerWidth,window.innerHeight),i.setPixelRatio(Math.min(window.devicePixelRatio,2)),n.appendChild(i.domElement);const r=new THREE.AmbientLight(16777215,.4);e.add(r);const a=new THREE.PointLight(736396,2,10);a.position.set(2,2,2),e.add(a);const d=new THREE.PointLight(15885602,1.5,10);d.position.set(-2,-1,2),e.add(d);const l=new THREE.Group;e.add(l);const m=new THREE.IcosahedronGeometry(1.2,5),y=new THREE.MeshPhongMaterial({color:334394,wireframe:!0,transparent:!0,opacity:.3,emissive:736396,emissiveIntensity:.5}),g=new THREE.Mesh(m,y);l.add(g);const p=800,k=new THREE.BufferGeometry,M=new Float32Array(p*3),E=new Float32Array(p*3),H=new THREE.Color(736396),I=new THREE.Color(15885602);for(let b=0;b<p*3;b+=3){const B=1.3+Math.random()*.1,q=Math.random()*Math.PI*2,j=Math.acos(2*Math.random()-1);M[b]=B*Math.sin(j)*Math.cos(q),M[b+1]=B*Math.sin(j)*Math.sin(q),M[b+2]=B*Math.cos(j);const o=H.clone().lerp(I,Math.random());E[b]=o.r,E[b+1]=o.g,E[b+2]=o.b}k.setAttribute("position",new THREE.BufferAttribute(M,3)),k.setAttribute("color",new THREE.BufferAttribute(E,3));const $=new THREE.PointsMaterial({size:.015,vertexColors:!0,transparent:!0,opacity:.8,blending:THREE.AdditiveBlending}),T=new THREE.Points(k,$);l.add(T);const L=new THREE.LineBasicMaterial({color:736396,transparent:!0,opacity:.1}),s=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.2,2)),L);l.add(s);const h=2e3,P=new THREE.BufferGeometry,A=new Float32Array(h*3);for(let b=0;b<h;b++){const B=10+Math.random()*50,q=2*Math.PI*Math.random(),j=Math.acos(2*Math.random()-1);A[b*3]=B*Math.sin(j)*Math.cos(q),A[b*3+1]=B*Math.sin(j)*Math.sin(q),A[b*3+2]=B*Math.cos(j)}P.setAttribute("position",new THREE.BufferAttribute(A,3));const f=new THREE.Points(P,new THREE.PointsMaterial({color:16777215,size:.02}));e.add(f);let v=0,x=0,C=0,z=0;window.addEventListener("mousemove",b=>{v=(b.clientX-window.innerWidth/2)/200,x=(b.clientY-window.innerHeight/2)/200});function R(){n.isConnected&&(requestAnimationFrame(R),l.rotation.y+=.002,l.rotation.x+=.001,s.rotation.y-=.001,C+=(v-C)*.05,z+=(x-z)*.05,l.position.x=C,l.position.y=-z,f.rotation.y-=1e-4,i.render(e,t))}window.addEventListener("resize",()=>{t.aspect=window.innerWidth/window.innerHeight,t.updateProjectionMatrix(),i.setSize(window.innerWidth,window.innerHeight)}),R()}function be(){const n=document.getElementById("three-container");if(!n||!window.THREE)return;const e=window.THREE,t=new e.Scene,i=new e.PerspectiveCamera(75,window.innerWidth/window.innerHeight,.1,1e3),r=new e.WebGLRenderer({antialias:!0,alpha:!0});r.setSize(window.innerWidth,window.innerHeight),r.setPixelRatio(Math.min(window.devicePixelRatio,2)),n.appendChild(r.domElement);const a=new e.AmbientLight(16777215,.5);t.add(a);const d=new e.PointLight(2282478,2);d.position.set(10,10,10),t.add(d);const l=new e.Group;t.add(l);const m=new e.IcosahedronGeometry(2,0),y=new e.MeshPhongMaterial({color:988970,wireframe:!0,transparent:!0,opacity:.1}),g=new e.Mesh(m,y);l.add(g);const p=[],k=12;for(let h=0;h<k;h++){const P=new e.BoxGeometry(.2,.2,.2),A=new e.MeshPhongMaterial({color:2282478}),f=new e.Mesh(P,A),v=5+Math.random()*5,x=h/k*Math.PI*2;f.position.x=Math.cos(x)*v,f.position.z=Math.sin(x)*v,f.position.y=(Math.random()-.5)*4,f.userData={distance:v,speed:.002+Math.random()*.005,angle:x},p.push(f),l.add(f)}const M=new e.BufferGeometry,E=[];for(let h=0;h<2e3;h++)E.push((Math.random()-.5)*100),E.push((Math.random()-.5)*100),E.push((Math.random()-.5)*100);M.setAttribute("position",new e.Float32BufferAttribute(E,3));const H=new e.PointsMaterial({color:16777215,size:.05,transparent:!0,opacity:.5}),I=new e.Points(M,H);t.add(I),i.position.z=15;let $=0,T=0;const L=h=>{$=(h.clientX-window.innerWidth/2)/100,T=(h.clientY-window.innerHeight/2)/100,document.documentElement.style.setProperty("--mouse-x",`${h.clientX}px`),document.documentElement.style.setProperty("--mouse-y",`${h.clientY}px`)};window.addEventListener("mousemove",L);const s=()=>{if(!n.isConnected){window.removeEventListener("mousemove",L);return}requestAnimationFrame(s),g.rotation.y+=.001,g.rotation.x+=5e-4,p.forEach(h=>{h.userData.angle+=h.userData.speed,h.position.x=Math.cos(h.userData.angle)*h.userData.distance,h.position.z=Math.sin(h.userData.angle)*h.userData.distance,h.rotation.x+=.01,h.rotation.y+=.01}),l.rotation.y+=($*.05-l.rotation.y)*.05,l.rotation.x+=(T*.05-l.rotation.x)*.05,r.render(t,i)};s(),window.addEventListener("resize",()=>{i.aspect=window.innerWidth/window.innerHeight,i.updateProjectionMatrix(),r.setSize(window.innerWidth,window.innerHeight)})}function Ee(){const n=document.getElementById("three-container");if(!n||!window.THREE)return;const e=window.THREE,t=new e.Scene,i=new e.PerspectiveCamera(45,window.innerWidth/window.innerHeight,.1,1e3);i.position.z=20;const r=new e.WebGLRenderer({antialias:!0,alpha:!0,powerPreference:"high-performance"});r.setSize(window.innerWidth,window.innerHeight),r.setPixelRatio(Math.min(window.devicePixelRatio,2)),n.appendChild(r.domElement);const a=new e.AmbientLight(16777215,.2);t.add(a);const d=new e.PointLight(5752909,2,50);d.position.set(20,10,10),t.add(d);const l=new e.PointLight(10741301,1.5,40);l.position.set(-15,-10,15),t.add(l);const m=new e.Group;t.add(m);const y=60,g=[],p=[],k=new e.SphereGeometry(.12,16,16),M=new e.MeshPhongMaterial({color:5752909,emissive:5752909,emissiveIntensity:.5,shininess:100});for(let f=0;f<y;f++){const v=new e.Mesh(k,M);v.position.x=(Math.random()-.5)*40,v.position.y=(Math.random()-.5)*40,v.position.z=(Math.random()-.5)*20,m.add(v),g.push(v),p.push({x:(Math.random()-.5)*.02,y:(Math.random()-.5)*.02,z:(Math.random()-.5)*.01})}const E=8,H=new e.LineBasicMaterial({color:4674921,transparent:!0,opacity:.15});let I;function $(){I&&m.remove(I);const f=[];for(let x=0;x<y;x++)for(let C=x+1;C<y;C++)g[x].position.distanceTo(g[C].position)<E&&(f.push(g[x].position.x,g[x].position.y,g[x].position.z),f.push(g[C].position.x,g[C].position.y,g[C].position.z));const v=new e.BufferGeometry;v.setAttribute("position",new e.Float32BufferAttribute(f,3)),I=new e.LineSegments(v,H),m.add(I)}let T=0,L=0,s=0,h=0;const P=f=>{s=(f.clientX-window.innerWidth/2)/250,h=(f.clientY-window.innerHeight/2)/250};window.addEventListener("mousemove",P);function A(){if(!n.isConnected){window.removeEventListener("mousemove",P);return}requestAnimationFrame(A);for(let f=0;f<y;f++){const v=g[f],x=p[f];v.position.x+=x.x,v.position.y+=x.y,v.position.z+=x.z,Math.abs(v.position.x)>22&&(x.x*=-1),Math.abs(v.position.y)>22&&(x.y*=-1),Math.abs(v.position.z)>12&&(x.z*=-1)}$(),T+=(s-T)*.05,L+=(h-L)*.05,m.position.x=T,m.position.y=-L,d.intensity=2+Math.sin(Date.now()*.001)*.5,r.render(t,i)}window.addEventListener("resize",()=>{i.aspect=window.innerWidth/window.innerHeight,i.updateProjectionMatrix(),r.setSize(window.innerWidth,window.innerHeight)}),A()}async function ke(n,e=3,t=1e3){let i=t;for(let r=0;r<e;r++)try{return await n()}catch(a){if(r===e-1)throw a;console.warn(`Attempt ${r+1} failed. Retrying in ${i}ms...`,a);const d=a.retryAfter?a.retryAfter*1e3:i;await new Promise(l=>setTimeout(l,d)),i*=2}}class Ie{constructor(){this.baseURL="/api",this.activeRequests=new Map,this.queue=[],this.isProcessingQueue=!1}async get(e,t={}){return this.request(e,{...t,method:"GET"})}async post(e,t,i={}){return this.request(e,{...i,method:"POST",body:JSON.stringify(t)})}async put(e,t,i={}){return this.request(e,{...i,method:"PUT",body:JSON.stringify(t)})}async request(e,t={}){const i=`${this.baseURL}${e}`,r=`${t.method||"GET"}:${i}:${JSON.stringify(t.body)}`;if(this.activeRequests.has(r))return this.activeRequests.get(r);const a=ke(async()=>{const d={...t,headers:{"Content-Type":"application/json",...t.headers}},l=await fetch(i,d);if(!l.ok){if(l.status===503){const g=l.headers.get("Retry-After"),p=new Error("Server is busy. Retrying...");throw p.status=503,p.retryAfter=g?parseInt(g,10):null,p}const m=await l.json().catch(()=>({})),y=new Error(m.message||`API Error: ${l.status}`);throw y.status=l.status,y}return await l.json()});this.activeRequests.set(r,a);try{return await a}finally{this.activeRequests.delete(r)}}}const S=new Ie,J={async getFeaturedProducts(n=4){try{const e=await S.get("/products");return Array.isArray(e)?e.slice(0,n):[]}catch(e){return console.error("Error fetching products:",e),[]}},async getProducts(){try{const n=await S.get("/products");return Array.isArray(n)?n:[]}catch(n){return console.error("Error fetching all products:",n),[]}}},Y={async getAnnouncements(n=3){try{const e=await S.get("/blog?category=Announcement");return Array.isArray(e)?e.filter(t=>t.category&&t.category.trim().toLowerCase()==="announcement").slice(0,n):[]}catch(e){return console.error("Error fetching announcements:",e),[]}}};async function Le(){console.log("Initializing Tech Turf Homepage...");const n=await Y.getAnnouncements(3);Me(n);const e=await J.getFeaturedProducts(4);Te(e)}function Me(n){const e=document.getElementById("dynamic-projects-grid");if(e){if(n.length===0){e.innerHTML='<p class="text-gray-500 col-span-full text-center py-12">New innovations coming soon...</p>';return}e.innerHTML=n.map((t,i)=>{var d;const r=i===0,a=t.imageUrl||`https://placehold.co/800x600/1e293b/e5e7eb?text=${encodeURIComponent(t.title)}`;return r?`
                <div onclick="window.location.href='post-details.html?id=${t._id}'" class="liquid-card spotlight-group p-1 md:col-span-2 h-[500px] relative group overflow-hidden reveal-hidden cursor-pointer">
                    <div class="spotlight-overlay"></div>
                    <div class="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10 transition-opacity group-hover:opacity-80"></div>
                    <img src="${a}" class="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                    <div class="absolute bottom-0 left-0 p-10 z-20 w-full">
                        <div class="flex justify-between items-end">
                            <div>
                                <span class="text-[10px] font-black text-white/50 mb-4 block tracking-[0.3em] uppercase">${((d=t.tags)==null?void 0:d[0])||"FEATURED"}</span>
                                <h3 class="text-4xl font-black text-white mb-2 uppercase tracking-tighter">${t.title}</h3>
                                <p class="text-gray-400 font-medium max-w-md line-clamp-2 opacity-70">${t.content}</p>
                            </div>
                            <div class="hidden md:flex w-14 h-14 rounded-2xl iphone-glass border border-white/20 items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                                <i data-lucide="arrow-up-right" class="w-6 h-6"></i>
                            </div>
                        </div>
                    </div>
                </div>
            `:`
                <div onclick="window.location.href='post-details.html?id=${t._id}'" class="liquid-card spotlight-group p-12 min-h-[350px] relative overflow-hidden reveal-hidden cursor-pointer group">
                    <div class="spotlight-overlay"></div>
                    <div class="absolute inset-0 bg-black/60 z-10"></div>
                    <img src="${a}" class="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                    <div class="relative z-20 h-full flex flex-col justify-end">
                        <div class="icon-container mb-auto">
                            <div class="w-14 h-14 rounded-2xl iphone-glass flex items-center justify-center border border-white/20">
                                <i data-lucide="zap" class="w-6 h-6 text-white"></i>
                            </div>
                        </div>
                        <h3 class="text-2xl font-black text-white mb-2 uppercase tracking-tighter">${t.title}</h3>
                        <p class="text-gray-400 text-sm font-medium line-clamp-2 opacity-70">${t.content}</p>
                    </div>
                </div>
            `}).join(""),window.lucide&&window.lucide.createIcons(),window.handleScrollReveal&&window.handleScrollReveal()}}function Te(n){const e=document.getElementById("homepage-products");if(e){if(n.length===0){e.innerHTML='<p class="text-gray-500 col-span-full text-center">No products available at the moment.</p>';return}e.innerHTML=n.map((t,i)=>{const r=t.imageUrl||`https://placehold.co/600x400/1e293b/e5e7eb?text=${encodeURIComponent(t.name)}`;return`
            <div class="liquid-card flex flex-col reveal-hidden group overflow-hidden" style="transition-delay: ${i*.1}s">
                <div class="relative h-56 overflow-hidden">
                    <img src="${r}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="${t.name}">
                    <div class="absolute top-4 right-4 px-3 py-1.5 iphone-glass rounded-lg text-[10px] font-black text-white uppercase tracking-widest border border-white/10">
                        ${t.category||"New"}
                    </div>
                </div>
                <div class="p-8 flex flex-col flex-grow">
                    <h3 class="text-xl font-black text-white mb-2 line-clamp-1 uppercase tracking-tight">${t.name}</h3>
                    <p class="text-gray-400 text-xs font-medium mb-6 line-clamp-2 leading-relaxed opacity-70">${t.description}</p>
                    <div class="mt-auto flex items-center justify-between pt-6 border-t border-white/5">
                        <span class="text-2xl font-black text-white">₹${t.price}</span>
                        <button onclick="window.addToCart(${JSON.stringify(t).replace(/"/g,"&quot;")})" class="w-12 h-12 iphone-glass rounded-2xl flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-500 border border-white/10 shadow-lg">
                            <i data-lucide="shopping-cart" class="w-5 h-5"></i>
                        </button>
                    </div>
                </div>
            </div>
        `}).join(""),window.lucide&&window.lucide.createIcons(),window.handleScrollReveal&&window.handleScrollReveal()}}async function Se(){console.log("Initializing Quinta Division node...");const n=await Y.getAnnouncements(3);He(n);const e=await $e();Ae(e);const t=await Ce();Be(t)}async function $e(){try{const n=await S.get("/blog?category=Quinta Gallery");return Array.isArray(n)?n.filter(e=>e.title.toLowerCase().includes("rockbreaker")||e.tags&&e.tags.some(t=>t.toLowerCase().includes("rockbreaker"))).slice(0,4):[]}catch(n){return console.error("Error loading Rockbreaker photos:",n),[]}}async function Ce(){try{const n=await S.get("/blog?category=Quinta Gallery");return Array.isArray(n)?n.filter(e=>e.category==="Quinta Gallery"):[]}catch(n){return console.error("Error loading gallery:",n),[]}}function He(n){const e=document.getElementById("quinta-news-container");if(e){if(n.length===0){e.innerHTML='<p class="text-gray-500 col-span-full text-center py-12">No recent flight logs available.</p>';return}e.innerHTML=n.map((t,i)=>{const r=t.imageUrl||`https://placehold.co/600x400/1e293b/e5e7eb?text=${encodeURIComponent(t.title)}`;return`
            <div onclick="window.location.href='post-details.html?id=${t._id}'" class="iphone-glass flex flex-col group cursor-pointer reveal-hidden rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl" style="transition-delay: ${i*.1}s">
                <div class="relative h-56 overflow-hidden">
                    <img src="${r}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt="${t.title}">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div class="absolute top-6 right-6 px-3 py-1.5 iphone-glass rounded-xl text-[8px] font-black text-white uppercase tracking-widest border border-white/10">
                        Log ${i+1}
                    </div>
                </div>
                <div class="p-8">
                    <h3 class="text-xl font-black text-white mb-3 line-clamp-1 uppercase tracking-tighter leading-tight">${t.title}</h3>
                    <p class="text-gray-400 text-xs font-medium line-clamp-2 leading-relaxed opacity-70">${t.content}</p>
                    <div class="mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
                        <span class="text-[8px] font-black text-white/30 uppercase tracking-[0.2em]">${new Date(t.createdAt).toLocaleDateString()}</span>
                        <i data-lucide="arrow-up-right" class="w-4 h-4 text-white/30 group-hover:text-white transition-colors"></i>
                    </div>
                </div>
            </div>
        `}).join(""),window.lucide&&window.lucide.createIcons(),window.handleScrollReveal&&window.handleScrollReveal()}}function Ae(n){const e=document.getElementById("rockbreaker-gallery-grid");e&&n.length>0&&(e.innerHTML=n.map((t,i)=>`
            <div onclick="window.location.href='post-details.html?id=${t._id}'" class="relative group cursor-pointer overflow-hidden rounded-xl border border-white/5 reveal-hidden" style="transition-delay: ${i*.1}s">
                <img src="${t.imageUrl}" class="w-full h-full object-cover group-hover:scale-120 transition-transform duration-700">
                <div class="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
        `).join(""),n.length===1?e.querySelector("div").classList.add("col-span-2","row-span-2"):n.length===2?e.querySelectorAll("div").forEach(t=>t.classList.add("row-span-2")):n.length===3&&e.querySelector("div").classList.add("col-span-2"))}function Be(n){const e=document.getElementById("quinta-gallery-container");if(e){if(n.length===0){e.innerHTML='<p class="text-gray-500 col-span-full text-center py-12">New mission photos coming soon.</p>';return}e.innerHTML=n.map((t,i)=>{const r=i===0||i===5,a=t.imageUrl||`https://placehold.co/800x600/1e293b/e5e7eb?text=${encodeURIComponent(t.title)}`;return`
            <div onclick="window.location.href='post-details.html?id=${t._id}'" 
                 class="iphone-glass rounded-[1.5rem] overflow-hidden relative group cursor-pointer reveal-hidden ${r?"md:col-span-2 md:row-span-2":""}" 
                 style="transition-delay: ${i*.05}s">
                <img src="${a}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="${t.title}">
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                    <h4 class="text-white font-bold text-sm translate-y-2 group-hover:translate-y-0 transition-transform">${t.title}</h4>
                </div>
            </div>
        `}).join(""),window.handleScrollReveal&&window.handleScrollReveal()}}async function Pe(){console.log("Initializing Trend Hive node...");const n=await Re();Ne(n);const e=await qe();je(e)}async function Re(){try{const n=await S.get("/blog?category=Trend Hive");return Array.isArray(n)?n.filter(e=>e.category==="Trend Hive").slice(0,3):[]}catch(n){return console.error("Error loading news:",n),[]}}async function qe(){try{const n=await S.get("/blog?category=Trend Hive Gallery");return Array.isArray(n)?n.filter(e=>e.category==="Trend Hive Gallery"):[]}catch(n){return console.error("Error loading gallery:",n),[]}}function Ne(n){const e=document.getElementById("trendhive-news-container");if(e){if(n.length===0){e.innerHTML='<p class="text-gray-500 col-span-full text-center py-12">No recent marketing updates.</p>';return}e.innerHTML=n.map((t,i)=>{const r=t.imageUrl||`https://placehold.co/600x400/1e293b/e5e7eb?text=${encodeURIComponent(t.title)}`;return`
            <div onclick="window.location.href='post-details.html?id=${t._id}'" class="liquid-card flex flex-col group cursor-pointer reveal-hidden overflow-hidden" style="transition-delay: ${i*.1}s">
                <div class="relative h-56 overflow-hidden">
                    <img src="${r}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt="${t.title}">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div class="absolute top-6 right-6 px-3 py-1.5 iphone-glass rounded-xl text-[8px] font-black text-white uppercase tracking-widest border border-white/10">
                        Release ${i+1}
                    </div>
                </div>
                <div class="p-8">
                    <h3 class="text-xl font-black text-white mb-3 line-clamp-1 uppercase tracking-tighter leading-tight">${t.title}</h3>
                    <p class="text-gray-400 text-xs font-medium line-clamp-2 leading-relaxed opacity-70">${t.content}</p>
                    <div class="mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
                        <span class="text-[8px] font-black text-white/30 uppercase tracking-[0.2em]">${new Date(t.createdAt).toLocaleDateString()}</span>
                        <i data-lucide="arrow-up-right" class="w-4 h-4 text-white/30 group-hover:text-white transition-colors"></i>
                    </div>
                </div>
            </div>
        `}).join(""),window.lucide&&window.lucide.createIcons(),window.handleScrollReveal&&window.handleScrollReveal()}}function je(n){const e=document.getElementById("trendhive-gallery-container");if(e){if(n.length===0){e.innerHTML='<p class="text-gray-500 col-span-full text-center py-12">New inspirations coming soon.</p>';return}e.innerHTML=n.map((t,i)=>{const r=i===0||i===5,a=t.imageUrl||`https://placehold.co/800x600/1e293b/e5e7eb?text=${encodeURIComponent(t.title)}`;return`
            <div onclick="window.location.href='post-details.html?id=${t._id}'" 
                 class="glass-card rounded-xl overflow-hidden border border-white/5 relative group cursor-pointer reveal-hidden ${r?"md:col-span-2 md:row-span-2":""}" 
                 style="transition-delay: ${i*.05}s">
                <img src="${a}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="${t.title}">
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                    <h4 class="text-white font-bold text-sm translate-y-2 group-hover:translate-y-0 transition-transform">${t.title}</h4>
                </div>
            </div>
        `}).join(""),window.handleScrollReveal&&window.handleScrollReveal()}}async function ze(){console.log("Initializing Click Sphere innovation node...");const n=await _e();Oe(n);const e=await Ge();De(e)}async function _e(){try{const n=await S.get("/blog?category=Click Sphere");return Array.isArray(n)?n.filter(e=>e.category==="Click Sphere").slice(0,3):[]}catch(n){return console.error("Error loading news:",n),[]}}async function Ge(){try{const n=await S.get("/blog?category=Click Sphere Gallery");return Array.isArray(n)?n.filter(e=>e.category==="Click Sphere Gallery"):[]}catch(n){return console.error("Error loading gallery:",n),[]}}function Oe(n){const e=document.getElementById("clicksphere-news-container");if(e){if(n.length===0){e.innerHTML='<p class="text-gray-500 col-span-full text-center py-12">No recent innovations to show.</p>';return}e.innerHTML=n.map((t,i)=>{const r=t.imageUrl||`https://placehold.co/600x400/1e293b/e5e7eb?text=${encodeURIComponent(t.title)}`;return`
            <div onclick="window.location.href='post-details.html?id=${t._id}'" class="liquid-card spotlight-group flex flex-col group cursor-pointer reveal-hidden overflow-hidden" style="transition-delay: ${i*.1}s">
                <div class="spotlight-overlay"></div>
                <div class="relative z-10 w-full h-full">
                    <div class="relative h-56 overflow-hidden">
                        <img src="${r}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt="${t.title}">
                        <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        <div class="absolute top-6 right-6 px-3 py-1.5 liquid-card rounded-xl text-[8px] font-black text-white uppercase tracking-widest border border-white/10">
                            Release ${i+1}
                        </div>
                    </div>
                    <div class="p-8">
                        <h3 class="text-xl font-black text-white mb-3 line-clamp-1 uppercase tracking-tighter leading-tight">${t.title}</h3>
                        <p class="text-white/40 text-xs font-medium line-clamp-2 leading-relaxed">${t.content}</p>
                        <div class="mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
                            <span class="text-[8px] font-black text-white/30 uppercase tracking-[0.2em]">${new Date(t.createdAt).toLocaleDateString()}</span>
                            <i data-lucide="arrow-up-right" class="w-4 h-4 text-white/30 group-hover:text-white transition-colors"></i>
                        </div>
                    </div>
                </div>
            </div>
        `}).join(""),window.lucide&&window.lucide.createIcons(),window.handleScrollReveal&&window.handleScrollReveal()}}function De(n){const e=document.getElementById("clicksphere-gallery-container");if(e){if(n.length===0){e.innerHTML='<p class="text-gray-500 col-span-full text-center py-12">New innovations coming soon.</p>';return}e.innerHTML=n.map((t,i)=>{const r=i===0||i===5,a=t.imageUrl||`https://placehold.co/800x600/1e293b/e5e7eb?text=${encodeURIComponent(t.title)}`;return`
            <div onclick="window.location.href='post-details.html?id=${t._id}'" 
                 class="liquid-card spotlight-group rounded-xl overflow-hidden border border-white/5 relative group cursor-pointer reveal-hidden ${r?"md:col-span-2 md:row-span-2":""}" 
                 style="transition-delay: ${i*.05}s">
                <div class="spotlight-overlay"></div>
                <img src="${a}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="${t.title}">
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6 z-10">
                    <h4 class="text-white font-bold text-sm translate-y-2 group-hover:translate-y-0 transition-transform uppercase tracking-tighter">${t.title}</h4>
                </div>
            </div>
        `}).join(""),window.handleScrollReveal&&window.handleScrollReveal()}}class Ue{constructor(){!localStorage.getItem("tt_cart")&&localStorage.getItem("techTurfCart")&&(localStorage.setItem("tt_cart",localStorage.getItem("techTurfCart")),localStorage.removeItem("techTurfCart")),this.cart=JSON.parse(localStorage.getItem("tt_cart"))||[],this.listeners=[]}getCart(){return this.cart}getCartTotal(){return this.cart.reduce((e,t)=>e+(t.price||0)*(t.qty||t.quantity||1),0)}getCount(){return this.cart.reduce((e,t)=>e+(t.qty||t.quantity||0),0)}addToCart(e){const t=e._id||e.id,i=this.cart.find(r=>(r._id||r.id)===t);i?(i.qty=(i.qty||i.quantity||0)+1,i.quantity=i.qty):this.cart.push({...e,_id:t,id:t,qty:1,quantity:1,image:e.image||e.imageUrl||e.images&&e.images[0]}),this.saveCart(),window.showMessage&&window.showMessage("success",`${e.name} added to cart!`)}removeFromCart(e){this.cart=this.cart.filter(t=>(t._id||t.id)!==e),this.saveCart()}updateQuantity(e,t){const i=this.cart.find(r=>(r._id||r.id)===e);if(i){const r=parseInt(t,10);i.qty=r,i.quantity=r,r<=0?this.removeFromCart(e):this.saveCart()}}clearCart(){this.cart=[],this.saveCart()}saveCart(){localStorage.setItem("tt_cart",JSON.stringify(this.cart)),this.notify(),this.syncWithServer()}async syncWithServer(){if(this.isLoggedIn())try{await S.put("/users/cart",{cart:this.cart})}catch(e){console.error("Cart sync failure:",e)}}async pullFromServer(){if(this.isLoggedIn())try{const e=await S.get("/users/cart");e&&Array.isArray(e.cart)&&e.cart.length>0&&(this.cart=e.cart,localStorage.setItem("tt_cart",JSON.stringify(this.cart)),this.notify())}catch(e){console.error("Failed to pull cart from server:",e)}}subscribe(e){this.listeners.push(e)}notify(){this.listeners.forEach(e=>e(this.cart)),window.dispatchEvent(new Event("cartUpdated"))}isLoggedIn(){return!!localStorage.getItem("tt_token")}formatPrice(e){return new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR"}).format(e)}}const We=new Ue;async function Fe(){console.log("Initializing Tech Turf Marketplace...");const n=document.getElementById("products-grid"),e=document.getElementById("featured-grid"),t=document.getElementById("product-count"),i=document.getElementById("search-input"),r=document.getElementById("sort-select"),a=document.getElementById("price-min"),d=document.getElementById("price-max"),l=document.getElementById("brand-select"),m=document.getElementById("rating-min"),y=document.getElementById("delivery-max"),g=document.getElementById("in-stock-only"),p=document.getElementById("wishlist-only"),k=document.getElementById("clear-filters"),M=document.getElementById("pagination"),E=document.getElementById("compare-bar"),H=document.getElementById("compare-count"),I=document.getElementById("compare-go"),$=document.getElementById("recent-section"),T=document.getElementById("recent-grid");t&&(t.textContent="Loading Inventory...");const L=await J.getProducts();if(!L||L.length===0){n&&(n.innerHTML='<p class="text-white text-center col-span-full">No products found.</p>');return}t&&(t.textContent=`${L.length} Units Available`);const s={products:L,filtered:L,currentPage:1,itemsPerPage:12,search:"",sort:"featured",priceMin:null,priceMax:null,category:"all",brand:"all",ratingMin:0,deliveryMax:0,inStockOnly:!1,wishlistOnly:!1,wishlist:new Set(JSON.parse(localStorage.getItem("tt_wishlist")||"[]")),compare:new Set(JSON.parse(localStorage.getItem("tt_compare")||"[]"))},h=new Map;L.forEach(o=>{const c=o._id||o.id;c&&h.set(String(c),o)});const P=o=>Number(o.stock||o.countInStock||0),A=o=>{const c=Math.round(Number(o||0)),u=[];for(let w=1;w<=5;w+=1)u.push(`<span class="${w<=c?"text-yellow-400":"text-white/20"}">★</span>`);return u.join("")},f=o=>{const c=P(o),u=o._id||o.id,w=u?s.wishlist.has(String(u)):!1,N=u?s.compare.has(String(u)):!1,_=w?"text-red-400 border-red-400/40":"text-white/50 border-white/10",G=N?"text-blue-400 border-blue-400/40":"text-white/50 border-white/10";return`
        <div class="product-card group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-[#d2670e]/50 transition-all duration-300" data-category="${o.branch||o.category||"Tech Turf"}" data-product-id="${u||""}">
            <div class="absolute top-3 right-3 flex gap-2">
                <button class="compare-btn w-10 h-10 rounded-full border ${G} bg-black/40 backdrop-blur flex items-center justify-center transition-all" data-product-id="${u||""}" aria-label="Toggle compare">
                    <i data-lucide="columns" class="w-4 h-4"></i>
                </button>
                <button class="wishlist-btn w-10 h-10 rounded-full border ${_} bg-black/40 backdrop-blur flex items-center justify-center transition-all" data-product-id="${u||""}" aria-label="Toggle wishlist">
                    <i data-lucide="heart" class="w-4 h-4"></i>
                </button>
            </div>
            <div class="aspect-square bg-black/20 relative overflow-hidden">
                <img src="${o.imageUrl||o.images&&o.images[0]||"https://via.placeholder.com/300"}" alt="${o.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-6">
                    <button
                        ${c>0?"":"disabled"}
                        class="add-to-cart-btn ${c>0?"bg-[#d2670e] hover:bg-[#b0550b] cursor-pointer":"bg-white/10 text-white/40 cursor-not-allowed"} text-white px-6 py-3 rounded-full font-bold uppercase text-xs tracking-widest transition-colors w-full"
                        data-product-id="${u||""}">
                        ${c>0?"Add To Cart":"Out Of Stock"}
                    </button>
                </div>
            </div>
            <div class="p-6">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="text-white font-bold text-lg leading-tight group-hover:text-[#d2670e] transition-colors">${o.name}</h3>
                    <span class="text-[#d2670e] font-mono font-bold">₹${o.price}</span>
                </div>
                <p class="text-gray-400 text-sm line-clamp-2 mb-4">${o.description}</p>
                <div class="flex items-center gap-2 text-xs text-gray-500 font-mono mb-2">
                    <span class="w-2 h-2 rounded-full ${c>0?"bg-green-500":"bg-red-500"}"></span>
                    ${c>0?`In Stock (${c})`:"Out of Stock"}
                </div>
                <div class="flex items-center justify-between text-xs text-white/50 uppercase tracking-widest mb-3">
                    <span>ETA ${Number(o.deliveryEtaDays||3)}d</span>
                    <span>${o.brand||"Tech Turf"}</span>
                </div>
                <div class="flex items-center justify-between text-xs mb-4">
                    <span class="text-yellow-400">${A(o.ratingAvg||0)}</span>
                    <span class="text-white/40">${Number(o.ratingCount||0)} reviews</span>
                </div>
                <div class="flex items-center gap-3">
                    <input type="number" min="1" value="1" ${c>0?"":"disabled"}
                        class="qty-input w-20 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-xs focus:bg-white/10 outline-none"
                        data-product-id="${u||""}">
                    <button class="quick-add-btn flex-1 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest ${c>0?"bg-white/10 hover:bg-white/20 text-white":"bg-white/5 text-white/30 cursor-not-allowed"}"
                        ${c>0?"":"disabled"} data-product-id="${u||""}">
                        Quick Add
                    </button>
                </div>
            </div>
        </div>
        `},v=()=>{if(!M)return;const o=Math.max(1,Math.ceil(s.filtered.length/s.itemsPerPage));s.currentPage>o&&(s.currentPage=o);const c=`Page ${s.currentPage} of ${o}`,u=s.currentPage>1,w=s.currentPage<o;M.innerHTML=`
            <button id="page-prev" class="px-4 py-2 rounded-xl border border-white/10 ${u?"text-white hover:bg-white/10":"text-white/30 cursor-not-allowed"}" ${u?"":"disabled"}>
                Previous
            </button>
            <span>${c}</span>
            <button id="page-next" class="px-4 py-2 rounded-xl border border-white/10 ${w?"text-white hover:bg-white/10":"text-white/30 cursor-not-allowed"}" ${w?"":"disabled"}>
                Next
            </button>
        `;const N=document.getElementById("page-prev"),_=document.getElementById("page-next");N&&N.addEventListener("click",()=>{s.currentPage-=1,R()}),_&&_.addEventListener("click",()=>{s.currentPage+=1,R()})},x=()=>{if(!E)return;const o=s.compare.size;o===0?E.classList.add("hidden"):E.classList.remove("hidden"),H&&(H.textContent=`Compare (${o})`),I&&(I.disabled=o<2,I.classList.toggle("cursor-not-allowed",o<2))},C=()=>{const o=s.search.trim().toLowerCase();s.filtered=s.products.filter(c=>{const u=(c.name||"").toLowerCase(),w=(c.description||"").toLowerCase(),N=!o||u.includes(o)||w.includes(o),_=c.branch||c.category||"Tech Turf",G=s.category==="all"||_===s.category,O=Number(c.price||0),Q=s.priceMin===null||O>=s.priceMin,X=s.priceMax===null||O<=s.priceMax,D=String(c._id||c.id),K=!s.wishlistOnly||D&&s.wishlist.has(D),V=c.brand||"Tech Turf",Z=s.brand==="all"||V===s.brand,ee=Number(c.ratingAvg||0)>=s.ratingMin,te=Number(c.deliveryEtaDays||3),ne=s.deliveryMax===0||te<=s.deliveryMax,ie=!s.inStockOnly||P(c)>0;return N&&G&&Q&&X&&K&&Z&&ee&&ne&&ie}),s.sort==="price-asc"?s.filtered.sort((c,u)=>Number(c.price||0)-Number(u.price||0)):s.sort==="price-desc"?s.filtered.sort((c,u)=>Number(u.price||0)-Number(c.price||0)):s.sort==="newest"?s.filtered.sort((c,u)=>new Date(u.createdAt||0)-new Date(c.createdAt||0)):s.sort==="name-asc"&&s.filtered.sort((c,u)=>String(c.name||"").localeCompare(String(u.name||"")))},z=()=>{if(!$||!T)return;const c=JSON.parse(localStorage.getItem("tt_recent")||"[]").map(u=>h.get(String(u))).filter(Boolean).slice(0,6);if(c.length===0){$.classList.add("hidden");return}$.classList.remove("hidden"),T.innerHTML=c.map(f).join("")},R=()=>{C();const o=s.filtered.length;if(t&&(t.textContent=`${o} Units Available`),n){const c=(s.currentPage-1)*s.itemsPerPage,u=c+s.itemsPerPage,w=s.filtered.slice(c,u);n.innerHTML=w.length?w.map(f).join(""):'<p class="text-white text-center col-span-full py-20 bg-white/5 rounded-3xl border border-white/10 uppercase tracking-widest text-xs">No assets found matching deployment criteria.</p>'}e&&(e.innerHTML=s.products.slice(0,3).map(f).join("")),v(),z(),x(),window.lucide&&window.lucide.createIcons()},b=(o,c)=>{const u=h.get(String(o));if(!u)return;const w=Math.max(1,Number(c||1));for(let N=0;N<w;N+=1)We.addToCart(u)},B=document.getElementById("products-grid");B&&B.addEventListener("click",o=>{const c=o.target.closest("button");if(!c)return;const u=c.dataset.productId;if(u){if(c.classList.contains("add-to-cart-btn")&&b(u,1),c.classList.contains("quick-add-btn")){const w=B.querySelector(`.qty-input[data-product-id="${u}"]`);b(u,w?w.value:1)}if(c.classList.contains("wishlist-btn")){const w=String(u);s.wishlist.has(w)?s.wishlist.delete(w):s.wishlist.add(w),localStorage.setItem("tt_wishlist",JSON.stringify(Array.from(s.wishlist))),R()}if(c.classList.contains("compare-btn")){const w=String(u);s.compare.has(w)?s.compare.delete(w):s.compare.add(w),localStorage.setItem("tt_compare",JSON.stringify(Array.from(s.compare))),R()}}});const q=()=>{s.search=(i==null?void 0:i.value)||"",s.sort=(r==null?void 0:r.value)||"featured",s.priceMin=a!=null&&a.value?Number(a.value):null,s.priceMax=d!=null&&d.value?Number(d.value):null,s.brand=(l==null?void 0:l.value)||"all",s.ratingMin=Number((m==null?void 0:m.value)||0),s.deliveryMax=Number((y==null?void 0:y.value)||0),s.inStockOnly=(g==null?void 0:g.checked)||!1,s.wishlistOnly=(p==null?void 0:p.checked)||!1,s.currentPage=1,R()};[i,r,a,d,l,m,y,g,p].forEach(o=>{o==null||o.addEventListener("change",q),(o===i||o===a||o===d)&&(o==null||o.addEventListener("input",q))}),k==null||k.addEventListener("click",()=>{var o;i&&(i.value=""),r&&(r.value="featured"),a&&(a.value=""),d&&(d.value=""),l&&(l.value="all"),m&&(m.value="0"),y&&(y.value="0"),g&&(g.checked=!1),p&&(p.checked=!1),s.category="all",document.querySelectorAll(".category-btn").forEach(c=>c.classList.remove("active")),(o=document.querySelector('.category-btn[data-category="all"]'))==null||o.classList.add("active"),q()}),document.querySelectorAll(".category-btn").forEach(o=>{o.addEventListener("click",()=>{document.querySelectorAll(".category-btn").forEach(c=>c.classList.remove("active")),o.classList.add("active"),s.category=o.dataset.category,s.currentPage=1,R()})}),I==null||I.addEventListener("click",()=>{const o=Array.from(s.compare);if(o.length<2){window.showMessage&&window.showMessage("info","Select at least two products to compare.");return}window.location.href=`/pages/compare.html?ids=${o.join(",")}`}),Array.from(new Set(L.map(o=>o.brand||"Tech Turf"))).sort().forEach(o=>{const c=document.createElement("option");c.value=o,c.textContent=o,l==null||l.appendChild(c)}),R()}function Je(){const n=document.getElementById("contact-form"),e=document.getElementById("submit-button"),t=document.getElementById("confirmation-modal"),i=t==null?void 0:t.querySelector(".iphone-glass"),r=document.getElementById("close-modal");if(!n)return;n.addEventListener("submit",async function(d){d.preventDefault();const l=e.innerHTML;e.disabled=!0,e.innerHTML='<i data-lucide="loader" class="animate-spin w-5 h-5 mx-auto"></i>',window.lucide&&window.lucide.createIcons();const m={formType:"contact",firstName:document.getElementById("first-name").value,lastName:document.getElementById("last-name").value,email:document.getElementById("email").value,subject:document.getElementById("subject").value,message:document.getElementById("message").value};try{const y=await S.post("/forms/submit",m);t&&(t.classList.remove("hidden"),setTimeout(()=>{i&&(i.style.transform="scale(1)",i.style.opacity="1")},10)),n.reset()}catch(y){console.error("Form submission failure:",y)}finally{e.disabled=!1,e.innerHTML=l,window.lucide&&window.lucide.createIcons()}});function a(){t&&(i&&(i.style.transform="scale(0.95)",i.style.opacity="0"),setTimeout(()=>{t.classList.add("hidden")},300))}r==null||r.addEventListener("click",a),t==null||t.addEventListener("click",function(d){d.target===t&&a()})}function Ye(){const n=document.getElementById("estimator-form"),e=document.getElementById("submit-button"),t=document.getElementById("total-price"),i=document.getElementById("email-group"),r=document.getElementById("email");if(!n)return;const a=n.querySelectorAll('input[type="radio"], input[type="checkbox"]');let d=0;const l=JSON.parse(localStorage.getItem("tt_user")||"null"),m=(l==null?void 0:l.email)||"";m&&r&&(r.value=m),(!!!localStorage.getItem("tt_token")||!m)&&i&&i.classList.remove("hidden");function g(){let p=0;const k=n.querySelector('input[name="projectSize"]:checked');k&&(p+=Number(k.dataset.price||0)),n.querySelectorAll('input[name="feature"]:checked').forEach(E=>{p+=Number(E.dataset.price||0)}),d=p,t&&(t.textContent=`₹${p.toLocaleString()}`)}a.forEach(p=>{p.addEventListener("change",g)}),n.addEventListener("submit",async function(p){var $;p.preventDefault();const k=e.innerHTML;e.disabled=!0,e.innerHTML='<i data-lucide="loader" class="animate-spin w-5 h-5 mx-auto"></i>',window.lucide&&window.lucide.createIcons();const M=($=n.querySelector('input[name="projectSize"]:checked'))==null?void 0:$.value,E=Array.from(n.querySelectorAll('input[name="feature"]:checked')).map(T=>T.value),H=r==null?void 0:r.value.trim();if(!H){window.showMessage&&window.showMessage("error","Please provide your email address."),e.disabled=!1,e.innerHTML=k;return}const I={formType:"estimator",email:H,projectSize:M,features:E,estimatedTotal:d};try{await S.post("/forms/submit",I),window.showMessage&&window.showMessage("success","Estimate submitted! We will contact you shortly.")}catch(T){console.error("Estimator submission error:",T)}finally{e.disabled=!1,e.innerHTML=k,window.lucide&&window.lucide.createIcons()}}),g()}class Qe{constructor(){this.fallbackResponses={hello:"Hello! I'm Nexus AI, your Tech Turf assistant. I'm currently experiencing connectivity issues, but I'm here to help you navigate our services. How can I assist you today?",hi:"Hi there! I'm Nexus AI. I'm currently operating in a limited capacity due to network issues, but I'm still available to answer your questions. What's on your mind?","who are you":"I'm Nexus AI, the advanced assistant for Tech Turf. I specialize in providing information about our Aerospace, Space, and Digital Marketing divisions. How can I help you?"}}async getAIResponse(e,t={}){try{const i=await S.post("/ai",{message:e,context:t});if(i.success&&i.reply)return i.reply;throw new Error("AI service returned an unexpected response format.")}catch(i){return console.error("AI Service Error:",i),i.status===503?this.getFallbackResponse(e,!0):this.getFallbackResponse(e)}}getFallbackResponse(e,t=!1){const i=e.toLowerCase();for(const[r,a]of Object.entries(this.fallbackResponses))if(i.includes(r))return t?`(System Recovering...) ${a}`:a;return t?"I'm currently recovering from a server issue. Please bear with me while I re-establish connection. How can I help you in the meantime?":"I'm currently unable to connect to the brain. Please try again in a few moments, or ask me something else."}}const Xe=new Qe;class Ke{constructor(e="nexus-chat-container"){this.containerId=e,this.isOpen=!1,this.isThinking=!1,this.isRetrying=!1,this.messages=[],this.init()}init(){this.renderBase(),this.attachEventListeners()}renderBase(){document.getElementById(this.containerId)||document.body;const e=`
            <div id="nexus-chat-widget" class="fixed bottom-6 right-6 z-50">
                <button id="nexus-toggle" class="w-14 h-14 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full shadow-lg flex items-center justify-center text-white hover:scale-110 transition-transform">
                    <i data-lucide="message-square"></i>
                </button>
                
                <div id="nexus-window" class="fixed bottom-24 right-6 w-96 h-[600px] bg-gray-900 rounded-2xl shadow-2xl border border-gray-700 flex flex-col hidden transition-all duration-300 transform translate-y-4 opacity-0">
                    <!-- Header -->
                    <div class="bg-gradient-to-r from-purple-600 to-blue-600 p-4 rounded-t-2xl flex items-center justify-between">
                        <div class="flex items-center gap-3">
                            <div class="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                                <i data-lucide="bot"></i>
                            </div>
                            <div>
                                <h3 class="font-bold text-white">Nexus AI</h3>
                                <p id="nexus-status" class="text-[10px] text-white/70 uppercase tracking-widest font-mono">Systems Online</p>
                            </div>
                        </div>
                        <button id="nexus-close" class="text-white/60 hover:text-white transition-colors">
                            <i data-lucide="x"></i>
                        </button>
                    </div>
                    
                    <!-- Content -->
                    <div id="nexus-messages" class="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
                        <div class="flex gap-3">
                            <div class="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                                <i data-lucide="bot" class="w-4 h-4 text-white"></i>
                            </div>
                            <div class="bg-gray-800 rounded-2xl rounded-tl-none p-3 max-w-[80%]">
                                <p class="text-sm text-gray-200">Hi! I'm Nexus AI. How can I help you today?</p>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Input -->
                    <div class="p-4 border-t border-gray-800 bg-gray-900/50 backdrop-blur-md">
                        <form id="nexus-form" class="flex gap-2">
                            <input 
                                id="nexus-input" 
                                type="text" 
                                placeholder="Ask me anything..." 
                                class="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                                autocomplete="off"
                            />
                            <button type="submit" class="w-10 h-10 bg-purple-600 hover:bg-purple-700 text-white rounded-lg flex items-center justify-center transition-colors">
                                <i data-lucide="send" class="w-4 h-4"></i>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        `;if(document.getElementById("nexus-chat-widget"))return;const t=document.createElement("div");t.innerHTML=e,document.body.appendChild(t),window.lucide&&window.lucide.createIcons()}attachEventListeners(){const e=document.getElementById("nexus-toggle"),t=document.getElementById("nexus-close"),i=document.getElementById("nexus-form"),r=document.getElementById("nexus-input");e.onclick=()=>this.toggleWindow(),t.onclick=()=>this.toggleWindow(),i.onsubmit=async a=>{a.preventDefault();const d=r.value.trim();!d||this.isThinking||(r.value="",await this.sendMessage(d))}}toggleWindow(){const e=document.getElementById("nexus-window");this.isOpen=!this.isOpen,this.isOpen?(e.classList.remove("hidden"),setTimeout(()=>{e.classList.remove("translate-y-4","opacity-0")},10),document.getElementById("nexus-input").focus()):(e.classList.add("translate-y-4","opacity-0"),setTimeout(()=>{e.classList.add("hidden")},300))}async sendMessage(e){this.addMessage(e,"user"),this.setThinking(!0);try{const t=await Xe.getAIResponse(e);this.setThinking(!1),this.addMessage(t,"ai")}catch{this.setThinking(!1),this.addMessage("I'm sorry, I'm having trouble connecting. Let me try that again.","ai")}}addMessage(e,t){const i=document.getElementById("nexus-messages"),r=document.createElement("div");t==="user"?(r.className="flex gap-3 justify-end",r.innerHTML=`
                <div class="bg-purple-600 rounded-2xl rounded-tr-none p-3 max-w-[80%]">
                    <p class="text-sm text-white">${this.escapeHtml(e)}</p>
                </div>
            `):(r.className="flex gap-3",r.innerHTML=`
                <div class="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <i data-lucide="bot" class="w-4 h-4 text-white"></i>
                </div>
                <div class="bg-gray-800 rounded-2xl rounded-tl-none p-3 max-w-[80%]">
                    <p class="text-sm text-gray-200">${this.formatMessage(e)}</p>
                </div>
            `),i.appendChild(r),window.lucide&&window.lucide.createIcons(),i.scrollTop=i.scrollHeight}setThinking(e){this.isThinking=e;const t=document.getElementById("nexus-status");e?(t.textContent="Thinking...",t.classList.add("animate-pulse","text-purple-400")):(t.textContent="Systems Online",t.classList.remove("animate-pulse","text-purple-400"))}escapeHtml(e){const t=document.createElement("div");return t.textContent=e,t.innerHTML}formatMessage(e){return e.replace(/\n/g,"<br>")}}function Ve(n){new Ke(n)}async function W(){console.log("🚀 Initializing Anti-Gravity Systems...");try{ve(),Ve();const n=document.body,e=n.dataset.page;console.log(`📡 Current Node: ${e||"Unknown"}`),(e==="Home"||n.classList.contains("homepage-branding"))&&(Le(),xe()),(e==="quinta.html"||n.classList.contains("quinta-branding"))&&(Se(),be()),(e==="trend_hive.html"||n.classList.contains("trend-hive-branding"))&&Pe(),(e==="click_sphere.html"||n.classList.contains("click-sphere-branding"))&&(ze(),Ee()),(e==="Shop"||n.classList.contains("shop-branding"))&&Fe(),(e==="Contact"||n.id==="contact-page")&&Je(),(e==="Estimator"||n.id==="estimator-page")&&Ye(),console.log("✅ Systems Fully Operational.")}catch(n){console.error("⚠️ System Failure detected during initialization:",n);const e=document.getElementById("header-container");e&&!e.innerHTML&&(e.innerHTML='<div class="p-4 text-center text-red-500 bg-black/80 font-mono text-[10px] uppercase tracking-widest border-b border-red-500/20">Systems Recovering... Please refresh.</div>')}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",W):W();
