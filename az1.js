(function(){"use strict";
var D=document,G=window,PT=G.AZP||[],
CSS=`#az.azp{position:fixed!important;top:0;left:0;display:none;width:100%;height:100vh;height:100svh;margin:0;background:none;z-index:2147483000;pointer-events:none}#az.azp.ex:after{content:"";position:absolute;left:0;top:100%;width:100%;height:120px;background:#f3c63f}.azp *,.azp *:before,.azp *:after{box-sizing:border-box}.azp h2,.azp p{margin:0;padding:0;font:inherit;color:inherit}.azp i,.azp em{font-style:normal}.azp img{display:block;max-width:none;margin:0;border:0;float:none}.azp a{color:inherit;text-decoration:none;pointer-events:auto}.azp .st{position:absolute;inset:0;overflow:hidden;isolation:isolate;background:#f3c63f}.azp .st>.c{display:none}.azp .la,.azp .lb{position:absolute;inset:0}.azp .la{z-index:1}.azp .g3,.azp .cv{position:absolute;left:0;top:0;width:100%;height:100%}.azp .cv{z-index:2}.azp .lb{z-index:3}.azp .dg{position:absolute;z-index:4;right:12px;top:10px;font-size:11.5px;line-height:1.4;color:rgba(255,255,255,.92);text-shadow:0 0 5px rgba(0,0,0,.6)}.azp .ga,.azp .gb{position:absolute;left:0;top:0;width:100%;visibility:hidden}.azp:not(.nc) .ga{display:none}.azp.nc .g3{display:none}.azp .full{height:calc(var(--u)*100)}
.azp .t1{position:absolute;left:0;right:0;top:calc(var(--u)*6.5);text-align:center}.azp .t1 small{display:block;margin:0 0 calc(var(--u)*.8);font-size:clamp(14px,calc(var(--w)*1.15),18px);font-weight:700;line-height:1.5}.azp .t1 h2{font-family:var(--d);font-weight:900;font-synthesis:none;font-size:clamp(32px,calc(var(--w)*3.8),64px);line-height:1.2;letter-spacing:-.02em}.azp:not(.nc) .t1 h2 b{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.azp .t2{position:absolute;left:50%;bottom:calc(var(--u)*5.5);width:min(calc(var(--w)*86),620px);transform:translate(-50%,0);text-align:center;font-size:clamp(15.5px,calc(var(--w)*1.22),19.5px);font-weight:500;line-height:1.75}.azp .dn{color:#fff}.azp .dn:before{content:"";position:absolute;left:0;right:0;bottom:0;height:56%;background:linear-gradient(rgba(8,9,12,0),rgba(8,9,12,.78));opacity:0;transition:opacity .7s}.azp .dn.on:before{opacity:1}.azp .dt{position:absolute;left:calc(var(--w)*6);right:calc(var(--w)*6);bottom:calc(var(--u)*9);opacity:0;transform:translate(0,22px);transition:opacity .7s,transform .7s}.azp .dn.on .dt{opacity:1;transform:none}.azp .dt p{font-size:clamp(15px,calc(var(--w)*1.3),21px);font-weight:700;line-height:1.5;color:#f3c63f}.azp .dt h2{margin:6px 0 0;font-family:var(--d);font-weight:900;font-synthesis:none;font-size:clamp(36px,calc(var(--w)*5.2),90px);line-height:1.2;letter-spacing:-.02em;text-wrap:balance}
.azp .sc{padding:calc(var(--u)*52) 0 0}.azp .p0{width:calc(var(--w)*58);margin:0 0 0 calc(var(--w)*6)}.azp .v .p0{margin:0 calc(var(--w)*6) 0 auto}.azp .cd{position:relative;width:clamp(400px,calc(var(--w)*38),600px);padding:clamp(28px,calc(var(--w)*2.7),46px);background:#fffdf9;color:#1b1a18;box-shadow:0 14px 44px rgba(10,10,16,.2)}.azp .c1{margin:calc(var(--u)*-13) calc(var(--w)*6) 0 auto}.azp .v .c1{margin:calc(var(--u)*-13) 0 0 calc(var(--w)*6)}.azp .g2{display:grid;grid-template-columns:minmax(0,1fr) calc(var(--w)*37);gap:0 calc(var(--w)*4);align-items:center;margin:calc(var(--u)*44) 0 0;padding:0 calc(var(--w)*6)}.azp .v .g2{grid-template-columns:calc(var(--w)*37) minmax(0,1fr)}.azp .g2.one,.azp .v .g2.one{display:block}.azp .v .g2 .cd{order:2;justify-self:end}.azp .pc{display:grid;gap:calc(var(--u)*3)}.azp .gl{margin:calc(var(--u)*40) 0 0;padding:0 calc(var(--w)*6)}.azp .gl .ph{width:calc(var(--w)*60)}.azp .v .gl .ph{margin:0 0 0 auto}.azp .gl.two{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:0 calc(var(--w)*2.4);align-items:end}.azp .v .gl.two{grid-template-columns:minmax(0,1fr) minmax(0,1.25fr)}.azp .gl.two .ph,.azp .v .gl.two .ph{width:auto;margin:0}.azp .c3{margin:calc(var(--u)*44) calc(var(--w)*6) 0 auto}.azp .v .c3{margin:calc(var(--u)*44) 0 0 calc(var(--w)*6)}
.azp .vl{margin:0 0 calc(var(--u)*3);padding:0 0 calc(var(--u)*2.6);border-bottom:1px solid #d9d4c9}.azp .vl small{display:block;font-size:clamp(14px,calc(var(--w)*1.02),16.5px);font-weight:500;line-height:1.5;color:#6a655c}.azp .vl b{display:block;margin:2px 0 0;font-size:clamp(27px,calc(var(--w)*2.5),42px);font-weight:800;line-height:1.3;letter-spacing:-.045em}.azp .cd>p:not(.vl):not(.af){font-size:clamp(16.5px,calc(var(--w)*1.2),19px);font-weight:400;line-height:1.9}.azp .cd>p+p:not(.af){margin:calc(var(--u)*2.4) 0 0}.azp .cd>.vl+p{margin:0}.azp .af{font-size:clamp(18px,calc(var(--w)*1.45),23px);font-weight:700;line-height:1.62;letter-spacing:-.035em}.azp .af small{display:block;margin:0 0 6px;font-size:14px;font-weight:700;line-height:1.5;letter-spacing:-.01em;color:#c2261b}.azp .rs{margin:calc(var(--u)*3.6) 0 0}.azp .rc{display:flex;align-items:center;gap:14px;padding:13px 0;border-top:1px solid #d9d4c9}.azp .rc:last-child{padding-bottom:0}.azp .rc:hover b{text-decoration:underline;text-underline-offset:3px}.azp .rc:focus-visible{outline:3px solid #1b1a18;outline-offset:3px}.azp .th{flex:none;position:relative;display:block;width:96px;height:64px;overflow:hidden;background:#dcd7cc}.azp .th.no{display:none}.azp .th img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}.azp .tt{flex:1;min-width:0}.azp .rc small{display:block;font-size:12.5px;font-weight:500;line-height:1.5;color:#6a655c}.azp .rc b{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden;font-size:15px;font-weight:600;line-height:1.48}.azp .rc em{flex:none;font-size:18px;color:#1b1a18}
.azp .ph{opacity:0;transform:translate(0,26px);transition:opacity .8s,transform .8s}.azp .ph.on{opacity:1;transform:none}.azp .pi{position:relative;overflow:hidden;aspect-ratio:3/2;background:#dcd7cc;box-shadow:0 14px 44px rgba(10,10,16,.22)}.azp .pi img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}.azp .pi.ct{background:#f3f0e9}.azp .pi.ct img{object-fit:contain}.azp .ph.pt .pi{aspect-ratio:4/5}.azp .p0 .ph.pt{width:66%}.azp .v .p0 .ph.pt{margin:0 0 0 auto}.azp .pc .ph.pt{width:74%;justify-self:center}.azp .gl:not(.two) .ph.pt{width:calc(var(--w)*38)}.azp .sr{position:absolute;right:0;bottom:0;max-width:100%;padding:3px 9px 4px;font-size:11.5px;line-height:1.45;letter-spacing:-.01em;text-align:right;color:#fff;background:rgba(14,14,16,.6)}
.azp .k2{position:relative;height:calc(var(--u)*112)}.azp .so{position:absolute;left:50%;top:calc(var(--u)*36);width:min(350px,calc(var(--w)*66));padding:26px 20px 28px;background:#fffdf9;color:#1b1a18;text-align:center;opacity:0;transform:translate(-50%,0) scale(1.22);box-shadow:0 18px 60px rgba(10,10,16,.34);transition:transform .4s cubic-bezier(.3,1.25,.5,1),opacity .16s}.azp .so.on{opacity:1;transform:translate(-50%,0)}.azp .so small{display:block;font-size:15.5px;font-weight:700;line-height:1.5}.azp .so b{display:block;margin:4px 0;font-family:var(--d);font-weight:900;font-synthesis:none;font-size:78px;line-height:1.2;letter-spacing:-.02em;color:#c9301f}.azp .so.lg b{font-size:56px;line-height:1.4}.azp .so i{font-size:14.5px;font-weight:500;line-height:1.5;color:#6a655c}
.azp .rv{padding:calc(var(--u)*34) 0 calc(var(--u)*40)}.azp .rw{width:min(540px,calc(var(--w)*86));margin:0 auto}.azp .rp{position:relative;padding:46px 42px 50px;background:#fffefb;color:#1b1a18;font-size:17px;line-height:2.05;font-variant-numeric:tabular-nums}.azp .rp p{display:flex;justify-content:space-between;gap:16px}.azp .rp i{flex:none;font-weight:700}.azp .rp .rh{justify-content:center;font-size:29px;font-weight:800;line-height:1.5;letter-spacing:.28em;text-indent:.28em}.azp .rp .rd{justify-content:center;margin:0 0 16px;padding:0 0 16px;border-bottom:1px dashed #948d80;font-size:15px;color:#6a655c}.azp .rp .r2t{margin:16px 0 4px;padding:16px 0 0;border-top:1px dashed #948d80;font-size:15px;color:#6a655c}.azp .rp .rt{margin:16px 0 0;padding:16px 0 0;border-top:2px solid #1b1a18;font-size:30px;font-weight:800;line-height:1.5}
.azp .fin{position:absolute;left:0;right:0;top:calc(var(--u)*20);padding:0 20px;text-align:center;font-family:var(--d);font-weight:900;font-synthesis:none;font-size:clamp(23px,calc(var(--w)*3),50px);line-height:1.6;letter-spacing:-.02em}.azp .fin span,.azp .fin b{display:block;font-weight:900;opacity:0;transform:translate(0,12px);transition:opacity 1.1s,transform 1.1s}.azp .fin .on{opacity:1;transform:none}
.azp.m .t1{top:calc(var(--u)*6)}.azp.m .t2{bottom:calc(var(--u)*4)}.azp.m .dt{left:20px;right:20px}.azp.m .dt h2{font-size:calc(var(--w)*10.4)}.azp.m .sc{padding:calc(var(--u)*44) 0 0}.azp.m .p0,.azp.m .v .p0{width:auto;margin:0 16px}.azp.m .cd{width:auto;padding:24px 22px 26px}.azp.m .c1,.azp.m .v .c1{margin:-22px 28px 0 16px}.azp.m .g2,.azp.m .v .g2{display:block;margin:calc(var(--u)*34) 0 0;padding:0 16px}.azp.m .pc{margin:18px 0 0;gap:18px}.azp.m .gl,.azp.m .gl.two,.azp.m .v .gl.two{display:grid;grid-template-columns:minmax(0,1fr);gap:18px;margin:calc(var(--u)*28) 0 0;padding:0 16px}.azp.m .gl .ph,.azp.m .v .gl .ph{width:auto;margin:0}.azp.m .c3,.azp.m .v .c3{margin:calc(var(--u)*34) 16px 0}.azp.m .vl{margin:0 0 16px;padding:0 0 14px}.azp.m .cd>p+p:not(.af){margin:14px 0 0}.azp.m .cd>.vl+p{margin:0}.azp.m .p0 .ph.pt,.azp.m .pc .ph.pt{width:82%}.azp.m .sr{padding:2px 6px 3px;font-size:10px;line-height:1.35}.azp.m .rs{margin:22px 0 0}.azp.m .th{width:78px;height:54px}.azp.m .so b{font-size:64px}.azp.m .so.lg b{font-size:44px}.azp.m .rp{padding:32px 22px 36px;font-size:14.5px}.azp.m .rp .rh{font-size:24px}.azp.m .rp .rd,.azp.m .rp .r2t{font-size:13px}.azp.m .rp .rt{font-size:25px}
@media(prefers-reduced-motion:reduce){.azp *,.azp *:before,.azp *:after{transition:none!important}}`,
BG=["#f3c63f","#d8d2c6","#383b40","#cdd0ce","#24222e","#d3cdc1","#2e353e","#dcd6ca","#3a3331","#d4d6d7","#33393b","#4b5661"],
WC=["","1월 아침","","","3월 21일, 서울 광화문광장","5월 1일, 서울 성수동","5월 22일 아침","6월 24일 오전, 서울 코엑스 앞","","","","12월 10일 새벽"];
function cl(x){return x<0?0:x>1?1:x}
function es(x){x=cl(x);return x*x*(3-2*x)}
function mix(a,b,t){return a+(b-a)*t}
function rn(a,b){var s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)}
function cvs(w,h){var c=D.createElement("canvas");c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h));return c}
function rr(x,a,b,w,h,r,f){x.fillStyle=f;x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath();x.fill()}
function el(x,a,b,p,q,f){x.fillStyle=f;x.beginPath();x.ellipse(a,b,p,q,0,0,7);x.fill()}
function ed(r){var w=G,n=r,q;try{for(;;){q=w.document;if(q.designMode==="on"||n.closest("[contenteditable]:not([contenteditable=false])"))return true;if(/^(www|view|m|cm)\./.test(w.location.hostname)||/preview/i.test(w.location.href)||n.closest("[class*=preview i],[id*=preview i],[class*=modal i]:not(body),[id*=modal i],[role=dialog]"))return false;if([].filter.call(q.querySelectorAll("input,textarea,select,[contenteditable=true]"),function(x){return x.getClientRects().length}).length>5)return true;n=w.frameElement;if(!n)return false;w=w.parent}}catch(x){return false}}

function boot(R){R.__v=1;R.__s="1 준비";
var lf;
if(!D.getElementById("azcss")){lf=D.createElement("style");lf.id="azcss";lf.textContent=CSS;D.head.appendChild(lf)}
if(!D.getElementById("azf3")){lf=D.createElement("link");lf.id="azf3";lf.rel="stylesheet";lf.href="https://fonts.googleapis.com/css2?family=Gasoek+One&family=Noto+Sans+KR:wght@400;500;700;800;900&display=swap";D.head.appendChild(lf)}
var film=R.querySelector(".film"),st=R.querySelector(".st"),C=[].slice.call(st.children),B=D.createElement("div"),er=0,U="https://cphoto.asiae.co.kr/listimglink/1/",calm=!!(G.matchMedia&&G.matchMedia("(prefers-reduced-motion:reduce)").matches);
B.id="az";B.className="azp rdy";R.__b=B;D.body.appendChild(B);B.appendChild(st);
function at(e,n){return e.getAttribute("data-"+n)||""}
function mk(t,c,x,p){var e=D.createElement(t);if(c)e.className=c;if(x)e.textContent=x;if(p)p.appendChild(e);return e}
function pic(p,n,x,q){var e=mk("img","","",p),g=n.split("@");e.alt=x||"";if(g[1])e.style.objectPosition=g[1];n=g[0];n=n.indexOf("http")?U+n+(/\.\w+$/.test(n)?"":".jpg"):n;e.onerror=function(){e.style.display="none";p.classList.add("no")};q.push([e,n]);return e}
var EN=C.length-1,TI=C.map(function(c){var h=c.querySelector("h2");return h?h.textContent:""}),SE=[],IT=[],W=0,H=0,M=false,DP=1,S=null,Y0=0,Y1=0,pt=-1,py="",vis=null,run=false,last=0,Ts=-1,rq=0,fc=0,dr=1,LT=null,LM=null,KY=[],GX=null,IO,RV,FI,i,o,e,r2,w3,dg,la=mk("div","la","",st),g3=mk("canvas","g3","",la),cv=mk("canvas","cv","",st),cx=cv.getContext("2d"),lb=mk("div","lb","",st);
cv.setAttribute("aria-hidden","true");la.setAttribute("aria-hidden","true");mk("div","dg","재현 그래픽",st);
function sec(c,l,f,bg){var s={a:mk("div","ga","",la),b:mk("div","gb "+c,"",lb),L0:l,f:f,q:[],ph:[],v:null,h:0,T:0,B:0,P:0,L:0,r:0,y:0,n:0,p:0};s.a.style.backgroundColor=bg;SE.push(s);return s}

R.__s="2 물건";
var GD=(function(){var GN=[],DF={1:{w:150,h:150,r:0,v:8,bg:"#e4dccb"},2:{w:336,h:86,r:.012,v:3,bg:"#40444a"},3:{w:262,h:176,r:.07,v:3,bg:"#8f9392"},8:{w:172,h:172,r:.09,v:4,bg:"#322c2c"},9:{w:260,h:200,r:.016,v:4,bg:"#cbc0ad"},10:{w:208,h:168,r:.08,v:3,bg:"#41474a"}};
function stop(g,q){q.forEach(function(v,i){g.addColorStop(i/(q.length-1),v)});return g}
function lg(x,a,b,c,d,q){return stop(x.createLinearGradient(a,b,c,d),q)}
function rg(x,a,b,r0,r1,q){return stop(x.createRadialGradient(a,b,r0,0,0,r1),q)}
function ln(x,a,b,c,d,w,f){x.strokeStyle=f;x.lineWidth=w;x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()}
function edge(x,w,f){x.strokeStyle=f;x.lineWidth=w;x.stroke()}
function quad(x,p,f){x.fillStyle=f;x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(p[2],p[3]);x.lineTo(p[4],p[5]);x.lineTo(p[6],p[7]);x.closePath();x.fill()}
function blob(x,r,k){x.beginPath();for(var i=0;i<60;i++){var a=i/60*6.2832,q=r*(1+.022*Math.sin(a*3+k)+.016*Math.sin(a*5+k*2));if(i)x.lineTo(Math.cos(a)*q,Math.sin(a)*q);else x.moveTo(Math.cos(a)*q,Math.sin(a)*q)}x.closePath()}
function cookie(x,k,cut){var i,a,r,p;blob(x,57,k);x.fillStyle=rg(x,-20,-24,6,60,["#8f6142","#5b3722","#28150b"]);x.fill();x.save();x.clip();for(i=0;i<2600;i++){a=rn(i,k+20)*6.283;r=Math.sqrt(rn(i,k+33))*58;x.fillStyle=i%3?"rgba(176,122,84,"+(.12+rn(i,9)*.3).toFixed(2)+")":"rgba(30,14,6,.28)";p=.5+rn(i,7)*1.4;x.fillRect(Math.cos(a)*r,Math.sin(a)*r,p,p)}x.restore();if(!cut)return;blob(x,46,k+1);x.fillStyle=rg(x,-8,-10,4,47,["#a9b04c","#86913a","#59641f"]);x.fill();x.save();x.clip();x.lineCap="round";for(i=0;i<250;i++){a=rn(i,k+41)*6.283;r=Math.sqrt(rn(i,k+42))*45;p=rn(i,k+43)*6.283;x.strokeStyle=["#d9c069","#b7b04a","#8d9738","#ecd58a","#6d7a2a"][i%5];x.lineWidth=1.3+rn(i,44)*1.8;x.beginPath();x.moveTo(Math.cos(a)*r,Math.sin(a)*r);x.quadraticCurveTo(Math.cos(a)*r+Math.cos(p)*8,Math.sin(a)*r+Math.sin(p)*8,Math.cos(a)*r+Math.cos(p+.7)*16,Math.sin(a)*r+Math.sin(p+.7)*16);x.stroke()}x.restore();blob(x,47,k+1);edge(x,3,"rgba(240,222,196,.5)")}
function ram(x,k){var i;x.scale(2.05,2.05);rr(x,-74,-15,148,30,2.5,lg(x,0,-16,0,16,["#2f8a5e","#17553a"]));edge(x,.8,"rgba(190,240,210,.35)");x.beginPath();for(i=0;i<22;i++){x.moveTo(-70+i*6.6,8);x.lineTo(-70+i*6.6,4);x.lineTo(-67+i*6.6,1)}edge(x,.6,"rgba(150,220,180,.28)");for(i=0;i<46;i++)if(i!==25&&i!==26){x.fillStyle=i%2?"#e2bd5c":"#c99d3c";x.fillRect(-70+i*3.05,10,2.1,5)}for(i=0;i<8;i++){rr(x,-69+i*17.4,-11,14,17,1,lg(x,0,-11,0,7,["#3a3d42","#15171a"]));x.fillStyle="rgba(220,225,230,.4)";x.fillRect(-66+i*17.4,-7,8,1);x.fillRect(-66+i*17.4,-4.6,5.5,.8)}if(k===0){x.fillStyle="#f1efe8";x.fillRect(-18,-12,36,19);x.fillStyle="#2a2d30";for(i=0;i<13;i++)x.fillRect(-15+i*2.3,-3,.7+rn(i,5),7);x.fillRect(-15,-9,20,1.6);x.fillRect(-15,-6.4,13,1.2)}}
function pack(x,k){var i,a,b,c=k?"#2b5fa8":"#2c6e49",f="px 'Noto Sans KR','Malgun Gothic',sans-serif";rr(x,-118,-70,236,140,8,lg(x,-118,-70,118,70,["#fdfcf6","#e8e7db","#f8f7ee","#dddccf"]));x.save();x.clip();x.fillStyle=c;x.textAlign="center";x.textBaseline="alphabetic";x.font="900 35"+f;x.fillText("종량제봉투",0,-12);x.font="900 42"+f;x.fillText(k?"10L":"20L",0,36);x.fillRect(-92,-56,184,3);x.fillRect(-92,50,184,3);[-40,41].forEach(function(v){ln(x,v,-70,v,70,2.4,"rgba(70,70,55,.2)");ln(x,v+2.4,-70,v+2.4,70,2,"rgba(255,255,255,.8)")});ln(x,-118,4,118,4,2.4,"rgba(70,70,55,.16)");for(i=0;i<34;i++){a=(rn(i,k+70)-.5)*236;b=(rn(i,k+74)-.5)*140;ln(x,a,b,a+(rn(i,72)-.5)*56,b+(rn(i,73)-.5)*38,1.2,i%2?"rgba(255,255,255,.6)":"rgba(80,80,64,.13)")}quad(x,[-70,-70,-34,-70,-92,70,-128,70],"rgba(255,255,255,.34)");quad(x,[52,-70,66,-70,8,70,-6,70],"rgba(255,255,255,.26)");x.restore()}
function syr(x){rr(x,-118,-70,236,140,9,lg(x,0,-70,0,70,["#f7fafb","#dfe7eb"]));edge(x,1.4,"rgba(110,135,150,.45)");ln(x,-112,0,112,0,1.2,"rgba(110,135,150,.35)");[-34,34].forEach(function(y){var i;rr(x,-112,y-25,224,50,22,"rgba(255,255,255,.55)");edge(x,1.4,"rgba(120,150,170,.4)");x.save();x.translate(4,y);rr(x,-104,-4,32,8,3.5,"rgba(232,126,62,.5)");rr(x,-74,-5.5,15,11,2,"#e67a3c");rr(x,-60,-12,108,24,4,"rgba(250,253,255,.95)");edge(x,1.3,"rgba(90,120,140,.6)");rr(x,26,-4,62,8,1.5,"#e6edf1");rr(x,14,-10,12,20,2,"#343c44");x.fillStyle="rgba(40,60,75,.7)";for(i=0;i<11;i++)x.fillRect(-50+i*6,-11,1.1,i%5?5:9);rr(x,45,-18,6,36,2,"#d5dfe5");rr(x,86,-15,7,30,2.5,"#d5dfe5");rr(x,-57,5,102,3,1.5,"rgba(255,255,255,.95)");x.restore()})}
function seal(x,k){var c=k?["#f6f7f8","#b4bac1","#6d747d"]:["#fbe6a0","#cf9c3e","#8a5c1d"],d=k?"rgba(50,56,64,.55)":"rgba(96,58,10,.55)",i,a;x.scale(1.25,1.25);x.beginPath();x.arc(-47,-47,12,0,7);edge(x,3.4,c[1]);ln(x,-39,-39,-34,-34,4,c[2]);rr(x,-42,-42,84,84,9,lg(x,-42,-42,42,42,c));edge(x,1,d);rr(x,-34,-34,68,68,7,lg(x,-34,-34,34,34,[c[1],c[0],c[1]]));edge(x,1,"rgba(255,255,255,.5)");[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){x.save();x.translate(q[0]*19,q[1]*17);x.rotate(q[0]*q[1]*.75);el(x,0,0,9.5,6,c[2]);el(x,-1,-1,8,4.6,c[1]);x.restore()});el(x,0,27,3.2,6,c[2]);el(x,0,-25,7.6,8.6,c[2]);el(x,-.8,-26,6.4,7.2,c[1]);el(x,-3,-29,1.1,1.1,"#2a1a08");el(x,3,-29,1.1,1.1,"#2a1a08");el(x,1.4,2,22.5,24,"rgba(0,0,0,.28)");el(x,0,0,21.5,23,rg(x,-7,-9,2,25,c));x.beginPath();for(i=0;i<7;i++){a=i*1.0472;if(i)x.lineTo(Math.cos(a)*9.5,Math.sin(a)*10.5);else x.moveTo(Math.cos(a)*9.5,Math.sin(a)*10.5)}for(i=0;i<6;i++){a=i*1.0472;x.moveTo(Math.cos(a)*9.5,Math.sin(a)*10.5);x.lineTo(Math.cos(a)*20.5,Math.sin(a)*22)}edge(x,1.3,d);el(x,-7,-10,6,3.6,"rgba(255,255,255,.42)")}
function mok(x,k){var i,c=k?["#b9743d","#7c421d","#44200c"]:["#d79a5c","#9a5a2b","#5a2f14"];x.beginPath();x.arc(0,-66,11,0,7);edge(x,4,"#c9a24a");x.lineCap="round";x.beginPath();x.arc(0,-36,20,3.3,6.12);edge(x,15,c[2]);x.beginPath();x.arc(0,-37,20,3.3,6.12);edge(x,11,c[1]);el(x,0,10,58,54,rg(x,-18,-14,6,66,c));x.save();x.clip();for(i=0;i<9;i++){x.beginPath();x.ellipse(-8,4,10+i*7,8+i*6.4,.2,0,7);edge(x,1.4,"rgba(60,28,8,.17)")}x.restore();x.beginPath();x.moveTo(-40,28);x.quadraticCurveTo(0,52,40,28);edge(x,8,"#241007");el(x,-41,27,7,7,"#241007");el(x,41,27,7,7,"#241007");el(x,0,-1,19.5,19.5,"rgba(40,18,6,.42)");el(x,0,-4,18,18,rg(x,-5,-10,2,24,["#fff6e2","#ead5ac","#c7a973"]));el(x,-26,-18,12,7,"rgba(255,255,255,.22)")}
function scr(x,a,b,w,h,r,q){rr(x,a,b,w,h,r,lg(x,a,b,a+w,b+h,q));x.save();x.clip();quad(x,[a+w*.12,b,a+w*.42,b,a+w*.12,b+h,a-w*.18,b+h],"rgba(255,255,255,.12)");x.restore()}
function fold(x,k){var c=k%2?["#f3f1ec","#c9c6bf"]:["#3f424a","#17181c"],q=k%2?["#5f77b8","#d7a6b3","#f3d2a4"]:["#1f2f66","#a24e79","#ee9f62"];if(k<2){rr(x,-112,-80,224,160,15,lg(x,0,-80,0,80,c));rr(x,-107,-75,214,150,11,"#08090b");scr(x,-104,-72,208,144,9,q);x.fillStyle=lg(x,-9,0,9,0,["rgba(0,0,0,0)","rgba(0,0,0,.22)","rgba(255,255,255,.16)","rgba(0,0,0,0)"]);x.fillRect(-9,-72,18,144);el(x,94,-62,3.4,3.4,"#050608")}else{rr(x,-118,-80,112,160,14,lg(x,0,-80,0,80,c));edge(x,1.2,"rgba(255,255,255,.2)");[-94,-62].forEach(function(a){el(x,a,-56,14,14,"#0c0d10");el(x,a,-56,11.5,11.5,"#2a2d35");el(x,a,-56,7,7,"#0a1a33");el(x,a-2.5,-59,2.4,2.4,"rgba(190,215,255,.8)")});el(x,-36,-56,4,4,"#f4ead0");rr(x,6,-80,112,160,14,lg(x,0,-80,0,80,c));rr(x,10,-76,104,152,11,"#08090b");scr(x,13,-73,98,146,9,q);el(x,62,-64,3.2,3.2,"#050608")}}
function gel(x,k){var i,a,b,r;for(i=0;i<4;i++){x.save();x.translate((rn(i,k+80)-.5)*9,6-i*4);x.rotate((rn(i,k+86)-.5)*.1);rr(x,-88,-68,176,136,13,lg(x,-88,-68,88,68,["rgba(250,253,244,.62)","rgba(212,226,190,.52)","rgba(246,250,238,.62)"]));edge(x,1.8,"rgba(255,255,255,.85)");x.restore()}quad(x,[-40,-72,6,-72,-34,60,-80,60],"rgba(255,255,255,.2)");for(i=0;i<46;i++){a=(rn(i,k+92)-.5)*158;b=(rn(i,k+97)-.5)*118-6;r=1.4+Math.pow(rn(i,k+103),3)*9;el(x,a+r*.2,b+r*.25,r,r,"rgba(110,130,90,.18)");el(x,a,b,r,r,"rgba(255,255,255,.34)");el(x,a-r*.32,b-r*.36,r*.34,r*.3,"rgba(255,255,255,.95)")}}
function art(n,x,v){if(n===1)cookie(x,v+1,v>5);else if(n===2)ram(x,v);else if(n===3){if(v===2)syr(x);else pack(x,v)}else if(n===8){if(v>1)mok(x,v-2);else seal(x,v)}else if(n===9)fold(x,v);else gel(x,v)}
function mark(n,x,m){var j,a,r;if(n===1){x.fillStyle=rg(x,0,0,24,60,["rgba(110,70,40,.05)","rgba(110,70,40,.24)","rgba(110,70,40,0)"]);x.fillRect(-60,-60,120,120);for(j=0;j<110;j++){a=rn(j,m+50)*6.283;r=30+Math.pow(rn(j,m+151),.6)*30;x.fillStyle="rgba(84,50,28,"+(.2+rn(j,52)*.4).toFixed(2)+")";x.fillRect(Math.cos(a)*r,Math.sin(a)*r,.9+rn(j,53)*1.6,.9+rn(j,54)*1.6)}}else if(n===2){rr(x,-157,-35,314,70,6,"#1f2329");ln(x,-150,36,150,36,1.6,"rgba(185,200,220,.25)")}else if(n===3){rr(x,-116,-68,232,136,8,"rgba(255,255,255,.13)");edge(x,1.6,"rgba(25,35,35,.2)")}else if(n===8){rr(x,-56,-56,112,112,14,lg(x,-56,-56,56,56,["rgba(0,0,0,.46)","rgba(0,0,0,.16)"]));edge(x,1.4,"rgba(255,240,228,.13)")}else if(n===9){rr(x,-112,-80,224,160,15,"rgba(255,250,238,.26)");edge(x,1.4,"rgba(70,58,42,.18)")}else{rr(x,-86,-66,172,132,14,"rgba(255,255,255,.08)");edge(x,1.2,"rgba(255,255,255,.1)");for(j=0;j<16;j++){a=(rn(j,m+60)-.5)*160;r=(rn(j,m+161)-.5)*124;el(x,a,r,1.5+rn(j,62)*4,1.2+rn(j,62)*3.4,"rgba(255,255,255,.34)")}}}
function gnd(s){var n=s.k0,z=cvs(W*DP,H*DP),x=z.getContext("2d"),u=s.u,i,a,b,r,q;x.scale(DP,DP);x.fillStyle=DF[n].bg;x.fillRect(0,0,W,H);
if(n===1){for(i=0;i<26;i++){a=rn(i,31)*W;b=rn(i,32)*H;q=(rn(i,33)-.5)*360*u;r=(rn(i,34)-.5)*300*u;ln(x,a,b,a+q,b+r,1.6,"rgba(130,102,66,.16)");ln(x,a+1.6,b+1.6,a+q+1.6,b+r+1.6,1.4,"rgba(255,255,250,.42)")}}
else if(n===3){for(i=0;i<700;i++){b=rn(i,31)*H;a=rn(i,32)*W;ln(x,a-200,b,a+200+rn(i,33)*300,b,.8,i%2?"rgba(255,255,255,.08)":"rgba(20,30,30,.07)")}}
else if(n===8){x.fillStyle="rgba(255,255,255,.04)";for(a=0;a<W;a+=4)x.fillRect(a,0,1.4,H);x.fillStyle="rgba(0,0,0,.1)";for(b=0;b<H;b+=4)x.fillRect(0,b,W,1.4)}
else if(n===9){for(b=-20,i=0;b<H;b+=170*u,i++){x.fillStyle="rgba(84,70,52,"+(.03+rn(i,3)*.1).toFixed(3)+")";x.fillRect(0,b,W,170*u);ln(x,0,b,W,b,2.2,"rgba(74,62,46,.36)");ln(x,0,b+2.2,W,b+2.2,1.2,"rgba(255,248,232,.34)")}for(i=0;i<320;i++){a=rn(i,31)*W-160;b=rn(i,32)*H;x.beginPath();x.moveTo(a,b);x.bezierCurveTo(a+120,b+(rn(i,34)-.5)*8,a+260,b+(rn(i,35)-.5)*8,a+300+rn(i,36)*320,b+(rn(i,37)-.5)*6);edge(x,.7+rn(i,33)*1.6,i%2?"rgba(96,80,58,.14)":"rgba(255,248,232,.14)")}}
else if(n===10){for(i=0;i<9;i++){a=rn(i,31)*W;b=rn(i,32)*H;x.beginPath();x.moveTo(a-400,b-120);x.bezierCurveTo(a-160,b+70*rn(i,33),a+120,b-90*rn(i,34),a+460,b+160);edge(x,1.2+rn(i,35)*3,i%2?"rgba(255,255,255,.09)":"rgba(0,0,0,.13)")}}
for(i=0;i<5200;i++){x.fillStyle=i%2?"rgba(255,255,255,.07)":"rgba(10,8,6,.06)";r=.6+rn(i,23)*1.3;x.fillRect(rn(i,21)*W,rn(i,22)*H,r,r)}
s.C.forEach(function(c,m){x.save();x.translate(c[0],c[1]);x.rotate(c[2]);x.scale(u,u);mark(n,x,m);x.restore()});return z}
function build(s){var n=s.k0,d=DF[n],u=M?.62:Math.max(.8,Math.min(1.35,W/1440)),cw=d.w*u,ch=d.h*u,nc=Math.ceil(W/cw)+1,nr=Math.ceil(H/ch)+1,x0=W/2-(nc-1)*cw/2,y0=H/2-(nr-1)*ch/2,z=DP*u*1.12,P=24*z,best=1e9,bi=0,i,j,m,v,a,b,g;s.u=u;s.z=z;s.C=[];s.V=[];s.S=[];
for(j=0;j<nr;j++)for(i=0;i<nc;i++){m=s.C.length;v=(i+j)%2?2:0;v=n===1?Math.floor(rn(m,64)*7.99):n===2?m%3:n===3?v||Math.floor(rn(m,64)*1.99):n===10?Math.floor(rn(m,64)*2.99):v+Math.floor(rn(m,64)*1.99);a=[x0+i*cw,y0+j*ch,(rn(m,65)-.5)*d.r,v,.05+.6*rn(m,66),.085];b=Math.hypot(a[0]-W*.5,a[1]-H*.4);if(b<best){best=b;bi=m}s.C.push(a)}
s.C[bi][4]=.88;s.C[bi][5]=.1;
for(i=0;i<d.v;i++){a=cvs(d.w*z,d.h*z);g=a.getContext("2d");g.scale(z,z);g.translate(d.w/2,d.h/2);art(n,g,i);s.V.push(a);b=cvs(a.width+P*2,a.height+P*2);g=b.getContext("2d");g.shadowColor="#140e12";g.shadowBlur=7*z;g.shadowOffsetX=6000;g.drawImage(a,P-6000,P);s.S.push(b)}
s.G=gnd(s);s.key=W+"_"+H+"_"+DP}
function draw(s,now){var yo=s.y,u=s.u,U=[],g;if(calm)g=cl(s.p*1.6);else{if(yo>H*.92)s.ck=s.g=0;else if(yo<H*.3&&!s.ck)s.ck=now;g=s.g=cl(Math.max(s.g,s.ck?(now-s.ck)/5200:0,s.p))}
function one(c,e,al,sh){var a=sh?s.S[c[3]]:s.V[c[3]],q=u/s.z*(1+(sh?.16:.3)*e),w=a.width*q,h=a.height*q;cx.save();cx.globalAlpha=al;cx.translate(c[0]+(sh?(8+44*e)*u:0),c[1]+(sh?(6+32*e)*u:-16*e*u));cx.rotate(c[2]+e*.05);cx.drawImage(a,-w/2,-h/2,w,h);cx.restore()}
cx.save();cx.beginPath();cx.rect(0,yo,W,H);cx.clip();cx.translate(0,yo);cx.drawImage(s.G,0,0,W,H);
s.C.forEach(function(c){var t=(g-c[4])/c[5];if(t>=1)return;if(t>0)U.push([c,t,es(t)]);else one(c,0,.46,1)});
s.C.forEach(function(c){if(c[4]>=g)one(c,0,1,0)});
U.forEach(function(q){one(q[0],q[2],.46*(1-q[2]),1)});
U.forEach(function(q){one(q[0],q[2],1-cl((q[1]-.5)/.5),0)});
g=cx.createRadialGradient(W/2,H/2,Math.min(W,H)*.4,W/2,H/2,Math.max(W,H)*.66);g.addColorStop(0,"rgba(12,8,6,0)");g.addColorStop(1,"rgba(12,8,6,.44)");cx.fillStyle=g;cx.fillRect(0,0,W,H);cx.restore()}
return{has:function(n){return!!DF[n]&&!!cx},
wing:function(n,ttl){var s=sec(ttl?"full dn":"full",1,function(s,y,p){s.p=p;var o=y<H*.4;if(s.on!==o){s.on=o;s.b.classList.toggle("on",o)}},DF[n].bg);s.gd=1;s.k0=n;s.g=s.ck=0;s.dt=mk("div","dt","",s.b);if(ttl)mk("p","",at(C[n],"m"),s.dt);GN.push(s);return s},
all:function(now){GN.forEach(function(s){var j;if(s.y<H*2&&s.y+s.h>-H*1.4){if(!s.bad&&(!s.G||s.key!==W+"_"+H+"_"+DP)){try{build(s)}catch(er){s.G=null;s.bad=1;if(G.console)console.warn("az goods",s.k0,er)}}}else if(s.G&&(s.y>H*5||s.y+s.h<-H*5)){s.G.width=s.G.height=1;s.G=s.V=s.S=null}if(s.v&&s.G){try{draw(s,now)}catch(er){for(j=0;j<9;j++)cx.restore();cx.setTransform(DP,0,0,DP,0,0);cx.globalAlpha=1;if(G.console)console.warn("az goods",s.k0,er)}}})}}})();

R.__s="3 품목";
IO=sec("full",1.2,null,BG[0]);o=mk("div","t1","",IO.b);mk("small","",C[0].querySelector(".sk").textContent,o);o.appendChild(C[0].querySelector("h2"));o=mk("div","t2","",IO.b);o.appendChild(C[0].querySelector(".x"));
function wing(n){var s=sec("full dn",1.25,function(s,y,p){var o=p>.4;if(s.on!==o){s.on=o;s.b.classList.toggle("on",o)}},BG[n]);s.dt=mk("div","dt","",s.b);mk("p","",WC[n]||at(C[n],"m"),s.dt);return s}
function photo(s,p,g){if(!g)return;var b=mk("div","ph","",p),c=mk("div",g[3]?"pi ct":"pi","",b),m=pic(c,g[0],g[1],s.q);m.onerror=function(){b.style.display="none";later()};m.onload=function(){if(m.naturalHeight>m.naturalWidth*1.05&&!b.pt){b.pt=1;b.classList.add("pt");later()}};if(g[1]||g[2])mk("span","sr",g[1]+(g[1]&&g[2]?". ":"")+g[2],c);s.ph.push(b)}
function item(n,w){var c=C[n],s=sec("sc"+(n%2?"":" v"),n===11?1.15:.9,null,BG[n]),t=at(c,"t").split("|"),ph=(PT[n]||[]).filter(function(g){return g[0]}),ps=[].slice.call(c.querySelectorAll(".xs p")),k,a,x,q,v;s.n=n;s.wg=w;IT[n]=s;w.dt.appendChild(c.querySelector("h2"));
photo(s,mk("div","p0","",s.b),ph[0]);k=mk("div","cd c1","",s.b);v=mk("p","vl","",k);mk("small","",t[0],v);mk("b","",t[1],v);k.appendChild(ps[0]);
q=mk("div",ph.length>1?"g2":"g2 one","",s.b);k=mk("div","cd","",q);ps.slice(1).forEach(function(p){k.appendChild(p)});if(ph.length>1){a=mk("div","pc","",q);ph.slice(1,3).forEach(function(g){photo(s,a,g)})}
if(ph.length>3){a=mk("div",ph.length>4?"gl two":"gl","",s.b);ph.slice(3,5).forEach(function(g){photo(s,a,g)})}
k=mk("div","cd c3","",s.b);a=c.querySelector(".af");x=mk("span","",a.textContent);a.textContent="";mk("small","","그 뒤",a);a.appendChild(x);k.appendChild(a);
[].slice.call(c.querySelectorAll("p.ra")).forEach(function(p){var id=at(p,"l"),u=at(p,"f"),l=mk("a","rc"),w;l.href="https://view.asiae.co.kr/"+(id.indexOf("/")>0?"":"article/")+id;l.target="_blank";l.rel="noopener";if(u)pic(mk("span","th","",l),u,"",s.q);w=mk("span","tt","",l);mk("small","","관련기사",w);mk("b","",p.textContent.replace(/ (\S+)$/,"\u00a0$1"),w);mk("em","","→",l);p.parentNode.replaceChild(l,p)});
k.appendChild(c.querySelector(".rs"));a=mk("div","k2","",s.b);x=at(c,"s");s.nt=mk("div",x.length>3?"so lg":"so","",a);mk("small","",TI[n],s.nt);mk("b","",x,s.nt);mk("i","","죄송합니다",s.nt)}
for(i=1;i<12;i++){w3=!GD.has(i)||i===1?wing(i):null;dg=GD.has(i)?GD.wing(i,!w3):null;item(i,w3||dg)}

R.__s="4 영수증";
RV=sec("rv",0,function(s,y){s.rp.style.clipPath="inset(-4px -20px "+Math.max(-14,s.rt+s.rh-(H*.88-y)).toFixed(1)+"px -20px)"},"#d6d1c6");o=mk("div","rw","",RV.b);e=C[EN].querySelector(".rp");o.appendChild(e);RV.rp=e;r2=e.querySelector(".r2t");
for(i=1;i<12;i++){o=mk("p","",TI[i]+" ");mk("i","",at(C[i],"s"),o);e.insertBefore(o,r2)}
FI=sec("full",1.1,function(s,y,p){s.p=p;var o=y<H*.18;f1.classList.toggle("on",o);f2.classList.toggle("on",p>.16);if(o){if(!s.tq)s.tq=G.performance.now()}else if(y>H*.6)s.tq=0},BG[0]);FI.b.appendChild(C[EN].querySelector(".fin"));
var f1=FI.b.querySelector(".fin span"),f2=FI.b.querySelector(".fin b");

R.__s="5 입체";
var DZ=120,FV=.66,PR=[[.6,.66,.42,3.1,2.6,2,.42,.48,.58,.3,.26,.18,.8,.6,.2,0,0,0,.1,.12,.08,.8,0,0,0,0,.00003,0],[.74,.46,.5,3.1,2.3,1.55,.36,.48,.7,.25,.22,.2,.6,.64,.7,.6,.36,.16,.1,.11,.08,.92,0,1,0,.12,.00007,0],[-.7,.4,.42,.55,.4,.44,.21,.27,.43,.1,.1,.13,.13,.16,.25,2,1.15,.52,.06,.07,.07,1.2,0,.35,0,.8,.0001,0],[.3,1,.4,1.1,1.08,1.05,.82,.87,.95,.4,.4,.4,.68,.71,.74,.3,.2,.1,.1,.13,.07,.8,0,0,0,.1,.00007,0],[-.4,1,.5,.16,.17,.3,.1,.1,.2,.05,.05,.08,.03,.03,.07,2.4,1.95,3,.03,.05,.04,1.35,0,0,0,1,.00012,0],[.55,.85,.35,3.5,3.1,2.55,.46,.58,.8,.33,.3,.25,.68,.74,.8,.1,.07,.03,.1,.19,.045,.6,0,0,0,0,.00005,0],[-.7,.6,.45,3.2,2.9,2.45,.44,.56,.78,.31,.29,.25,.66,.74,.82,.2,.2,.2,.09,.18,.05,.68,0,0,0,.05,.00005,0],[.38,1,.3,3.5,3.25,2.85,.46,.6,.86,.33,.31,.26,.62,.72,.84,.08,.05,.02,.07,.15,.035,.56,0,0,0,0,.00005,0],[-.8,.42,.36,3.8,2.45,1.2,.42,.46,.66,.32,.25,.18,.8,.6,.42,.5,.3,.12,.1,.16,.03,.78,0,0,0,.1,.00007,0],[.4,1,.3,.14,.16,.24,.11,.13,.2,.05,.05,.06,.035,.045,.07,3.3,3,2.5,.14,.07,.02,1.4,0,0,0,1,.00013,0],[.3,1,.5,.9,.9,.95,.78,.86,.98,.5,.52,.56,.76,.8,.85,.5,.35,.16,.2,.22,.22,.76,0,1.6,0,.15,.00009,1],[-.35,1,.45,.1,.13,.2,.1,.14,.22,.04,.05,.07,.04,.055,.085,3.3,1.75,.72,.03,.06,.04,1.4,1,0,1,1,.00017,0],[.8,.24,.5,1.2,.72,.42,.25,.29,.42,.1,.1,.12,.3,.27,.32,1.2,.7,.3,.05,.06,.05,1.1,.6,0,.5,.5,.0001,0],[.82,.36,.3,3.9,2.6,1.4,.4,.42,.5,.3,.24,.16,.9,.6,.22,0,0,0,.1,.12,.06,.84,0,0,0,0,.00003,0]];

function GL3(){var lw=G.innerWidth>820?0:1,gl=g3.getContext("webgl2",{antialias:true,alpha:false,powerPreference:"high-performance"}),V,SN=lw?1024:2048,qs=1,aq=.6,sn=0,sl=0,st0=0,mi=-1,NX=2400,n=0,gn=0,IN=new Float32Array(NX*8),GN=new Float32Array(1400*8);
if(!gl)return null;
function sub(a,b){return[a[0]-b[0],a[1]-b[1],a[2]-b[2]]}
function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}
function crs(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function nrm(a){var l=Math.sqrt(dot(a,a))||1;return[a[0]/l,a[1]/l,a[2]/l]}
function lin(h){var n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255].map(function(v){return Math.pow(v/255,2.2)})}
function mul(a,b){var o=new Float32Array(16),c,r,k,s;for(c=0;c<4;c++)for(r=0;r<4;r++){s=0;for(k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s}return o}
function persp(f,a,n,z){f=1/Math.tan(f/2);return[f/a,0,0,0,0,f,0,0,0,0,(z+n)/(n-z),-1,0,0,2*z*n/(n-z),0]}
function ortho(w,n,f){return[1/w,0,0,0,0,1/w,0,0,0,0,-2/(f-n),0,0,0,-(f+n)/(f-n),1]}
function look(e,t){var z=nrm(sub(e,t)),x=nrm(crs([0,0,-1],z)),y=crs(z,x);return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1]}

var H0="#version 300 es\nprecision highp float;precision highp int;\n#define SHN "+(lw?6:12)+"\n",H3=H0+"precision highp sampler2DShadow;\n",
FC=H3+`uniform vec3 SUN,SC,SKY,GND,FOG,EYE,WARM;uniform sampler2DShadow SM;uniform float FD,EX,UT,T,WET,FR,NI,TA,ZT,PP,SO;uniform vec2 RS;out vec4 o;const float DZ=120.;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+vec2(1.,1.)),f.x),f.y);}
float fb(vec2 p){return ns(p)*.5+ns(p*2.1+7.)*.25+ns(p*4.3+3.)*.125+ns(p*9.1)*.0625;}
float zn(float z){return -floor(.5-z/DZ)*DZ;}
float shf(vec4 s){vec3 q=s.xyz/s.w*.5+.5;float ins=step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.)*step(q.z,1.);float r=0.,a=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));for(int i=0;i<SHN;i++){float t=a+float(i)*2.39996,d=sqrt((float(i)+.5)/float(SHN))*2.3;r+=texture(SM,vec3(q.xy+vec2(cos(t),sin(t))*d*UT,q.z-.0009));}return mix(1.,r/float(SHN),ins);}
vec3 lit(vec3 P,vec3 N,vec3 C,vec4 S,float w){float d=max((dot(N,SUN)+w)/(1.+w),0.);float h=shf(S);vec3 a=mix(GND,SKY,N.y*.5+.5);float zc=zn(P.z);vec3 v=vec3(clamp(P.x,-7.,7.),2.2,zc-15.5)-P;float r=dot(v,v);vec3 A=SC*d*h+a+WARM*max(dot(N,v/sqrt(r+.001))*.75+.25,0.)*9./(6.+r);
if(NI>.15){float lx=(floor(P.x/18.6)+.5)*18.6;vec3 u=vec3(lx,5.75,zc+4.75)-P;float q=dot(u,u);A+=vec3(1.,.7,.4)*(NI-.15)*3.8*max(dot(N,u/sqrt(q+.001))*.85+.15,0.)*6./(6.+q)*(1.-smoothstep(6.5,9.3,abs(P.x-lx)))*(1.-smoothstep(14.,30.,abs(P.z-zc)));}
return C*A;}
vec3 fin(vec3 c,vec3 P){float d=distance(P,EYE);c=mix(FOG,c,exp(-d*d*FD))*EX;c=mix(vec3(0.),min(c,vec3(30.)),greaterThanEqual(c,vec3(0.)));if(PP>.5)return c;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);c=pow(c,vec3(.4545));vec2 u=gl_FragCoord.xy/RS-.5;c*=1.-dot(u,u)*.5;c+=(h2(gl_FragCoord.xy+fract(T)*61.)-.5)*.012;return c;}
`,
VP_=H0+`layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in float k;layout(location=3) in vec4 a;layout(location=4) in vec4 b;uniform mat4 VP,LP;uniform float T,U,FR;out vec3 N,P,C,E;out vec4 S;
float h(float x){return fract(sin(x*91.7)*4375.85);}
void main(){vec3 q=p;float s=fract(b.w),fl=step(1.,b.w),mv=step(5.,a.w),sc=a.w-10.*mv,wn=smoothstep(.1,.3,FR);
if(k<.5&&p.y<.62)q.y-=.26*step(.6,h(s+.45));
if(k>4.5&&k<5.5)q=mix(vec3(-.1,1.,0.),q,step(.55,h(s+.3)));
if(k>5.5&&k<6.5)q=mix(q,vec3(.2,1.1,0.),fl);
if(k>6.5&&k<7.5)q=mix(vec3(0.,1.66,0.),q,U*step(.14,h(s+.7)));
if(k>9.5&&k<10.5)q=mix(vec3(.2,1.1,0.),q,fl);
if(k>10.5&&k<11.5)q=mix(vec3(0.,1.62,0.),q,step(.52,h(s+.95)));
if(k>11.5)q=mix(vec3(0.,1.46,0.),q,wn*step(.4,h(s+.15)));
if(k>2.5&&k<3.5)q.x+=sin(T*9.+s*50.+step(0.,q.z)*3.14)*(.84-q.y)*.42*mv;
if(k<7.6||k>9.5){q.x+=sin(T*1.1+s*43.)*.018*q.y;q.z+=cos(T*.9+s*29.)*.014*q.y;}
if(k>7.6&&k<8.5)q.xz*=.9+.24*h(s+.5);
q*=sc;float c=cos(a.z),d=sin(a.z);P=vec3(c*q.x-d*q.z+a.x,q.y,d*q.x+c*q.z+a.y);N=vec3(c*n.x-d*n.z,n.y,d*n.x+c*n.z);C=b.rgb;E=vec3(0.);
if(k>.5&&k<1.5)C=mix(vec3(.78,.5,.34),vec3(.52,.31,.2),h(s+.1)*.7);
else if((k>1.5&&k<2.5)||(k>10.5&&k<11.5))C=h(s+.2)>.87?b.gbr*.8:mix(vec3(.014,.011,.01),vec3(.1,.055,.03),h(s+.4)*h(s+.5));
else if(k>2.5&&k<3.5){C=h(s+.61)>.7?vec3(.045,.07,.13):mix(vec3(.02,.025,.035),vec3(.13,.13,.14),h(s+.6));if(k>3.2)C=h(s+.66)>.55?vec3(.5,.49,.46):vec3(.03);}
else if(k>4.5&&k<5.5)C=mix(vec3(.03),vec3(.3,.19,.1),h(s+.8));
else if(k>5.5&&k<6.5){C=vec3(.02);E=vec3(.12,.18,.25);}
else if(k>6.5&&k<7.5){float u=h(s+.9);C=u>.84?vec3(.86,.55,.05):u>.5?vec3(.025,.03,.036):u>.22?vec3(.5,.54,.58):vec3(.26,.05,.04);}
else if(k>7.5&&k<8.5){C=mix(vec3(.13,.108,.088),vec3(.07,.057,.048),h(floor(p.y*6.+p.x*4.)+s));C=mix(C,vec3(.62,.66,.72),clamp((FR-1.)*1.8,0.,1.)*smoothstep(.15,.75,n.y)*.9);}
else if(k>9.5&&k<10.5){C=vec3(.4);E=mix(vec3(1.2,.6,2.),vec3(1.6,1.3,1.9),h(s+.33));}
else if(k>11.5){float u=h(s+.77);C=u>.75?vec3(.42,.06,.05):u>.5?vec3(.55,.5,.42):u>.25?vec3(.09,.16,.24):vec3(.2,.2,.21);}
S=LP*vec4(P,1.);gl_Position=VP*vec4(P,1.);}`,
FP=FC+`in vec3 N,P,C,E;in vec4 S;void main(){vec3 n=normalize(N),V=normalize(EYE-P);vec3 c=lit(P,n,C,S,.28);c*=mix(.55,1.,smoothstep(0.,1.15,P.y));c+=(SKY+SC*.06)*pow(max(1.-max(dot(n,V),0.),0.),4.)*.16;c+=E*(.3+NI);o=vec4(fin(c,P),1.);}`,
F0=H0+`out vec4 o;void main(){o=vec4(1.);}`,
VB=H0+`layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=3) in vec4 a;layout(location=4) in vec4 b;layout(location=5) in vec3 c;uniform mat4 VP,LP;out vec3 N,P,C,L,Z;out vec4 S;flat out float F,HB;void main(){P=a.xyz+p*b.xyz;L=p*b.xyz;Z=b.xyz;N=n;C=c;F=a.w;HB=b.w;S=LP*vec4(P,1.);gl_Position=VP*vec4(P,1.);}`,
FBX=FC+`in vec3 N,P,C,L,Z;in vec4 S;flat in float F,HB;uniform sampler2D TX;
vec3 room(vec3 P,vec3 d,vec3 hu,float zc){float tb=4./max(-d.z,.06),tf=d.y<-.002?(P.y-.1)/(-d.y):99.,tc=d.y>.002?(3.6-P.y)/d.y:99.,t=min(tb,min(tf,tc));vec3 H=P+d*t,c;
if(tb<=t){vec2 s=vec2(H.x/.42,(H.y-.1)/.58),i=floor(s),f=fract(s);float pr=step(.13,f.x)*step(f.x,.87)*step(.1,f.y)*step(f.y,.6+.28*h2(i+2.))*step(i.y,4.5)*step(SO,h2(i*1.7+9.)*.97+.01);vec3 g=max(.34+.34*cos(6.2832*(h2(i+4.)*.4+h2(vec2(zc,7.))+vec3(0.,.22,.47))),vec3(.03));c=mix(vec3(.2,.18,.155),g,pr);c=mix(c,vec3(.5,.44,.36),1.-smoothstep(.08,.1,f.y));}
else if(tf<=t)c=vec3(.3,.28,.25)*(.85+.3*h2(floor(H.xz/.6)));
else c=vec3(.5)+1.6*step(.8,fract(H.x/2.4));
c*=.55+.45*smoothstep(0.,.7,min(H.y-.05,3.7-H.y));return c*hu;}
void main(){vec3 n=normalize(N),c=C,e=vec3(0.),V=normalize(EYE-P);float zc=zn(P.z),lz=P.z-zc,fy=fwidth(P.y),fre=pow(max(1.-max(dot(n,V),0.),0.),4.),tx=texture(TX,clamp(vec2(.5+L.x*80./1024.,(576.-L.y*80.)/1024.),0.,1.)).r;
c*=.86+.28*fb(vec2(P.x,lz)*.9+P.y*.7);
if(F<1.5&&abs(n.y)<.5){float sd=step(.5,abs(n.x)),u=mix(L.x,L.z,sd),W=mix(Z.x,Z.z,sd),bs=F>.5?5.2:4.3,fh=F>.5?2.4:mix(2.9,3.4,fract(HB*7.));
if(F<.5&&HB<.34){vec2 b=vec2(u/.24,P.y/.085);float fd=clamp(1.2-fy/.085*1.3,0.,1.);b.x+=.5*mod(floor(b.y),2.);vec2 m=abs(fract(b)-.5);c=mix(vec3(.27,.105,.07),vec3(.34,.17,.11),fract(HB*29.))*(.85+.3*fb(vec2(u,P.y)*1.4));c*=1.+fd*(.3*(h2(floor(b))-.5)-.3*max(step(.465,m.x),step(.4,m.y)));}
else{c*=1.-.14*(1.-smoothstep(0.,.02,abs(fract((P.y-bs)/fh+.5)-.5)));c*=1.-.2*smoothstep(.42,.75,fb(vec2(u*1.7,P.y*.16)+HB*40.));}
float nx=max(floor((W-.6)/mix(2.,3.3,fract(HB*3.))),1.);vec2 g=vec2((u+W*.5)/W*nx,(P.y-bs)/fh),f=fract(g),id=floor(g);
float hw=mix(.27,.41,fract(HB*13.)),x=abs(f.x-.5),y=abs(f.y-.52),rm=step(0.,id.y)*step((id.y+1.)*fh+bs,Z.y-.1);
float w=(1.-smoothstep(hw-.015,hw+.015,x))*(1.-smoothstep(.285,.305,y))*rm,sl=(1.-smoothstep(hw+.03,hw+.05,x))*step(abs(f.y-.2),.016)*rm;
float r=h2(id+HB*31.);vec3 gs=vec3(.016,.022,.028)+SKY*(.1+.75*fre)*(.75+.5*r)+SC*.012;
gs*=mix(.3,1.,smoothstep(0.,.1,.82-f.y))*mix(.6,1.,smoothstep(0.,.04,hw-x));
gs=mix(gs,SKY*.42+SC*.06,step(.62,fract(r*7.))*smoothstep(.5,.52,f.y)*.55);
float fm=max(max(1.-smoothstep(.008,.02,x),1.-smoothstep(.012,.02,abs(f.y-.6))),smoothstep(hw-.035,hw-.02,x));
c=mix(c,c*1.35+.02,sl);c=mix(c,mix(vec3(.42,.42,.4),vec3(.05,.052,.055),step(.5,fract(HB*17.))),w*fm);
float gm=w*(1.-fm);c=mix(c,vec3(.02),gm);e+=gm*gs;
e+=gm*step(1.-.42*NI,r)*NI*mix(vec3(.68,.44,.2),vec3(.44,.5,.56),step(.65,fract(r*17.)))*(.45+.8*f.y);
if(n.z>.5&&P.y<3.7){
if(F>.5){float ed=Z.x*.5-2.6-abs(L.x);if(ed>0.){float fr=step(.035,fract(P.x/2.05))*step(.22,P.y)*step(P.y,3.5);vec3 hu=WARM/max(max(WARM.r,WARM.g),max(WARM.b,.02));hu=mix(vec3(1.,.93,.84),hu,.55);c=mix(vec3(.05),vec3(.02),fr);e+=fr*(room(P,-V,hu,zc)*(.55+NI*1.9)*(1.-.6*fre)+SKY*fre*.8);}}
else{float q=(u+W*.5)/W*max(floor(W/3.6),1.),a=abs(fract(q)-.5),hq=h2(vec2(floor(q),HB*91.)),m=(1.-smoothstep(.42,.43,a))*step(.12,P.y)*step(P.y,2.9),rb=sin(P.y*62.8)*clamp(1.-fy*14.,0.,1.),bn=(1.-smoothstep(.46,.47,a))*step(3.,P.y)*step(P.y,3.65);
if(hq>.45)c=mix(c,vec3(.24,.25,.26)*(.86+.14*rb)*(.8+.4*hq),m);
else{c=mix(c,vec3(.03),m);e+=m*(SKY*(.08+.7*fre)+NI*vec3(.7,.5,.28)*(.35+.4*ns(vec2(u*1.5,P.y*2.)))*step(hq,.25));}
c=mix(c,mix(vec3(.46,.44,.4),vec3(.09,.14,.2),step(.5,fract(hq*9.))),bn*.75);}}}
if(F<1.5&&n.y>.5){float d=min(Z.x*.5-abs(L.x),Z.z*.5-abs(L.z));vec3 rf=HB>.58?vec3(.055,.17,.105):HB>.3?vec3(.25,.25,.24):vec3(.3,.27,.235);rf*=.72+.6*fb(L.xz*.5+HB*20.);rf*=1.-.25*smoothstep(.5,.7,fb(L.xz*.23+HB*9.));vec2 j=abs(fract(L.xz/3.)-.5);rf*=1.-.16*step(.492,max(j.x,j.y));rf*=mix(.6,1.,smoothstep(.4,1.,d));c=mix(C*1.15,rf,smoothstep(.38,.42,d));}
if(F>3.5&&F<4.5){c=vec3(.03);e+=step(.5,n.z)*mix(vec3(.5,.3,1.1),vec3(1.3,1.05,1.5),ns(vec2(P.x*.45+T*.5,P.y*.5-T*.2)))*1.25;}
if(F>4.5&&F<5.5){tx*=step(.5,n.z)*step(abs(zc-ZT),1.)*step(abs(L.y),.5);c=mix(C,vec3(.8,.79,.75),tx);e+=C*NI*.35+tx*vec3(1.,.95,.85)*(.06+NI*1.5);}
if(F>5.5){c=vec3(.3);e+=NI*vec3(5.,3.4,1.8)*(n.y<-.5?1.:.35);}
if(F<3.5)c=mix(c,vec3(.62,.66,.72),clamp(FR*.55,0.,.85)*step(.5,n.y));
vec3 r=lit(P,n,c,S,0.)*mix(.62,1.,smoothstep(0.,2.6,P.y))+e;o=vec4(fin(r,P),1.);}`,
VG=H0+`layout(location=0) in vec2 p;uniform mat4 VP,LP;uniform vec3 EYE;out vec3 P;out vec4 S;void main(){P=vec3(EYE.x+p.x*260.,0.,EYE.z+p.y*260.);S=LP*vec4(P,1.);gl_Position=VP*vec4(P,1.);}`,
FG=FC+`uniform sampler2D TX;in vec3 P;in vec4 S;void main(){float zc=zn(P.z);vec2 g=vec2(P.x,P.z-zc);
float yl=(step(abs(zc),1.)+step(abs(zc+1440.),1.))*(1.-smoothstep(44.,44.2,abs(g.y)));
float rd=smoothstep(6.45,6.5,g.y)*(1.-smoothstep(15.5,15.55,g.y))*(1.-yl);
vec2 c=g/1.25,id=floor(c),w=fwidth(c);vec2 ed=.5-abs(fract(c)-.5);float ln=1.-min(smoothstep(.008,.014+w.x,ed.x),smoothstep(.008,.014+w.y,ed.y));ln*=clamp(1.-max(w.x,w.y)*1.6,0.,1.);
float gr=fb(g*5.);vec3 sl=vec3(.262,.25,.232);sl=mix(sl,vec3(.6,.25,.034),yl);sl*=(.84+.22*h2(id)+.22*(gr-.45));sl*=1.-ln*.5;sl*=.9+.2*fb(g*.22);
vec3 rc=vec3(.062,.064,.07)*(.75+.6*fb(g*9.));float ds=step(abs(g.y-11.),.08)*step(fract(g.x/4.),.5);float zb=step(10.,g.x)*step(g.x,14.5)*step(.5,fract(g.y))*step(6.9,g.y)*step(g.y,15.1);float wr=smoothstep(.2,.42,fb(g*2.6));rc=mix(rc,vec3(.55,.54,.5),max(ds,zb)*(.35+.6*wr));
vec3 col=mix(sl,rc,rd);col=mix(col,vec3(.42,.41,.39),smoothstep(6.1,6.14,g.y)*(1.-smoothstep(6.45,6.5,g.y))*(1.-yl));
vec2 uv=(g-vec2(-13.,-12.2))/vec2(26.,13.);float tx=texture(TX,clamp(uv,0.,1.)*vec2(1.,.498)).r*step(0.,uv.x)*step(uv.x,1.)*step(0.,uv.y)*step(uv.y,1.)*step(abs(zc-ZT),1.);col=mix(col,vec3(.74,.73,.69),tx*TA*(.42+.5*wr));
float fz=smoothstep(.43,.56,fb(g*.3+4.)+max(FR-1.,0.)*.4)*min(FR,1.)*(1.-rd*.6);col=mix(col,vec3(.62,.66,.72),fz*.8*(1.-yl));col*=mix(1.,.5,WET);
vec3 r=lit(P,vec3(0.,1.,0.),col,S,0.);vec3 V=normalize(EYE-P);float pd=smoothstep(.4,.56,fb(g*.45));float a=.13*(1.-pd*.82);
vec2 rp=vec2(0.);if(WET>.4){for(int i=0;i<2;i++){float fi=float(i);vec2 q=g*(1.5+.6*fi)+fi*3.7,ii=floor(q);float t=fract(T*.9+h2(ii+fi*7.));vec2 d=fract(q)-.3-.4*vec2(h2(ii+1.3),h2(ii+2.7));float l=length(d);rp+=d/max(l,.02)*(1.-smoothstep(0.,.07,abs(l-t*.34)))*(1.-t);}}
vec3 n=normalize(vec3((ns(g*4.+T*.8)-.5)*a+rp.x*.3*WET,1.,(ns(g*4.-T*.7+9.)-.5)*a+rp.y*.3*WET));vec3 R=reflect(-V,n);float fe=.05+.95*pow(max(1.-max(dot(V,n),0.),0.),5.);
float k=(-16.-g.y)/min(R.z,-.0005);vec3 h=vec3(g.x,0.,g.y)+R*k;float hit=step(R.z,-.001)*step(-16.,g.y)*(1.-smoothstep(7.6,8.6,abs(h.x)))*smoothstep(0.,.4,h.y)*(1.-smoothstep(3.2,4.2,h.y));
r+=WET*(fe*1.6+.05)*(WARM*hit*1.1+SKY*1.5)*(.45+.8*pd);o=vec4(fin(r,P),1.);}`,
VA=H0+`layout(location=0) in vec2 p;layout(location=3) in vec4 a;uniform mat4 VP;out vec2 q;void main(){q=p;gl_Position=VP*vec4(a.x+p.x*.52,.014,a.y+p.y*.52,1.);}`,
FA=H0+`in vec2 q;out vec4 o;void main(){o=vec4(0.,0.,0.,(1.-smoothstep(.12,1.,length(q)))*.5);}`,
VW=H0+`layout(location=0) in vec2 p;layout(location=3) in vec4 a;layout(location=4) in vec4 b;uniform mat4 VP;uniform vec2 PQ;uniform float T;out vec2 q;out vec3 C;void main(){q=p;C=b.rgb*(.68+.32*sin(T*2.6+b.w));vec4 c=VP*vec4(a.xyz,1.);c.xy+=p*a.w*PQ;gl_Position=c;}`,
FW=H0+`uniform float PP;in vec2 q;in vec3 C;out vec4 o;void main(){float d=dot(q,q);o=vec4(C*max(exp(-d*6.)-.0025,0.)*step(d,1.)*mix(1.,.55,PP),1.);}`,
VR=H0+`uniform mat4 VP;uniform vec3 EYE;uniform float T,SW;void main(){int id=SW>.5?gl_VertexID:gl_VertexID/2;float e=SW>.5?0.:float(gl_VertexID%2);vec3 h=fract(sin(vec3(float(id))*vec3(12.9898,78.233,37.719)+vec3(1.,2.,3.))*43758.5453);vec3 b=vec3(46.,26.,46.);vec3 q=h*b;q.y-=T*(SW>.5?1.6+h.x:30.+h.x*9.);if(SW>.5)q.x+=sin(T*.8+h.z*40.)*.8;q=mod(q-EYE,b)-b*.5;vec3 w=EYE+q+vec3(0.,-9.,-15.);w.y+=e*.95;w.x+=e*.07;gl_Position=VP*vec4(w,1.);gl_PointSize=clamp(70./max(gl_Position.w,1.),1.5,6.);}`,
FRN=H0+`uniform float AL;uniform vec3 RC;out vec4 o;void main(){o=vec4(RC,AL);}`,
VL=H0+`layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in float k;layout(location=3) in vec4 a;layout(location=4) in vec4 b;layout(location=5) in vec2 w;uniform mat4 VP,LP;uniform float T;uniform vec3 LEAF;out vec3 N,P,C;out vec4 S;out vec2 Q;float h(float x){return fract(sin(x*91.7)*4375.85);}
void main(){float s=b.w;vec3 q=p;q.x+=sin(T*1.2+s*40.+p.y*1.4+k*5.)*.022;q.y+=sin(T*1.7+s*23.+p.x*2.+k*9.)*.012;q.xz*=.9+.24*h(s+.5);q=mix(vec3(0.,1.2,0.),q,step(k,b.x));q*=a.w;float c=cos(a.z),d=sin(a.z);P=vec3(c*q.x-d*q.z+a.x,q.y,d*q.x+c*q.z+a.y);N=vec3(c*n.x-d*n.z,n.y,d*n.x+c*n.z);float r=length((p-vec3(0.,3.5,0.))*vec3(1.,1.1,1.));C=LEAF*mix(.42,1.12,smoothstep(.5,2.,r))*mix(vec3(.8,.88,.9),vec3(1.28,1.13,.82),h(k*7.+s));Q=w;S=LP*vec4(P,1.);gl_Position=VP*vec4(P,1.);}`,
FL=FC+`uniform sampler2D LF;in vec3 N,P,C;in vec4 S;in vec2 Q;void main(){vec4 t=texture(LF,Q);vec2 g=fwidth(Q)*256.;float a=t.r*(1.+log2(max(max(g.x,g.y),1.))*.22);a=(a-.42)/max(fwidth(a),.02)+.5;if(a<.1)discard;vec3 k=C*(.35+.85*clamp(t.g/max(t.r,.05),0.,1.));vec3 n=normalize(N),V=normalize(EYE-P);vec3 c=lit(P,n,k,S,.42);c+=k*(SKY+SC*.2)*pow(max(1.-abs(dot(n,V)),0.),2.)*.35;o=vec4(fin(c,P),clamp(a,0.,1.));}`,
FM=H0+`uniform sampler2D LF;in vec2 Q;out vec4 o;void main(){if(textureLod(LF,Q,2.).r<.45)discard;o=vec4(1.);}`,
VQ=H0+`layout(location=0) in vec2 p;out vec2 q;void main(){q=p*.5+.5;gl_Position=vec4(p,0.,1.);}`,
FQ=H0+`uniform sampler2D HC,HZ;uniform vec2 RS;uniform float T,FD,FY,BL,AO;in vec2 q;out vec4 o;
float iz(vec2 u){return (331.-(textureLod(HZ,u,0.).r*2.-1.)*329.)/660.;}
vec3 tap(vec2 u,float l){vec2 e=exp2(l)*.75/RS,f=vec2(e.x,-e.y);return (textureLod(HC,u+e,l).rgb+textureLod(HC,u-e,l).rgb+textureLod(HC,u+f,l).rgb+textureLod(HC,u-f,l).rgb)*.25;}
void main(){vec2 x=vec2(1./RS.x,0.),y=vec2(0.,1./RS.y);vec3 c=textureLod(HC,q,0.).rgb,m=(textureLod(HC,q+x,0.).rgb+textureLod(HC,q-x,0.).rgb+textureLod(HC,q+y,0.).rgb+textureLod(HC,q-y,0.).rgb)*.25;c*=1.+clamp((c-m)/(m+.15),-.25,.25)*.4;
if(AO>.01){float w=iz(q),z=1./w,a=0.,ig=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),R=min(.55/(z*tan(FY*.5)),.09);
for(int i=0;i<8;i++){float t=float(i)*2.39996+ig*6.2832;vec2 d=vec2(cos(t)*RS.y/RS.x,sin(t))*R*sqrt((float(i)+.5)/8.);float w1=iz(q+d),w2=iz(q-d),k=(1.-smoothstep(1.2,2.6,abs(z-1./w1)))*(1.-smoothstep(1.2,2.6,abs(z-1./w2)));a+=clamp((w1+w2-2.*w)*z*z*1.7-.05,0.,1.)*k;}
c*=1.-AO*clamp(a*.28,0.,1.)*exp(-z*z*FD);}
vec3 b=tap(q,2.)*.3+tap(q,3.)*.26+tap(q,4.)*.2+tap(q,5.)*.14+tap(q,6.)*.1;c=mix(c,b,BL);
c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);c=pow(c,vec3(.4545));vec2 u=q-.5;c*=1.-dot(u,u)*.45;c+=(fract(sin(dot(gl_FragCoord.xy+fract(T)*61.,vec2(127.1,311.7)))*43758.5453)-.5)*.01;o=vec4(c,1.);}`;

function sh(t,s){var h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw new Error("shader "+gl.getShaderInfoLog(h));return h}
function prog(v,f){var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error("link "+gl.getProgramInfoLog(p));return{id:p,u:{}}}
function use(p,o){gl.useProgram(p.id);for(var k in o){var l=p.u[k],v=o[k];if(l===undefined)l=p.u[k]=gl.getUniformLocation(p.id,k);if(l===null)continue;if(typeof v==="number")gl.uniform1f(l,v);else if(v.length===2)gl.uniform2fv(l,v);else if(v.length===3)gl.uniform3fv(l,v);else gl.uniformMatrix4fv(l,false,v)}}
function tri(a,b,c,na,nb,nc,k){[[a,na],[b,nb],[c,nc]].forEach(function(q){V.push(q[0][0],q[0][1],q[0][2],q[1][0],q[1][1],q[1][2],k)})}
function grid(pr,sg,k,fn){var A=[],N=[],i,j,a,u,v,n=pr.length;for(i=0;i<n;i++){A[i]=[];for(j=0;j<sg;j++){a=j/sg*6.28318;A[i][j]=fn(Math.cos(a)*pr[i][0],pr[i][1],Math.sin(a)*pr[i][0])}}for(i=0;i<n;i++){N[i]=[];for(j=0;j<sg;j++){u=sub(A[i][(j+1)%sg],A[i][(j+sg-1)%sg]);v=sub(A[Math.min(n-1,i+1)][j],A[Math.max(0,i-1)][j]);N[i][j]=nrm(crs(v,u))}}for(i=0;i<n-1;i++)for(j=0;j<sg;j++){a=(j+1)%sg;tri(A[i][j],A[i+1][j],A[i+1][a],N[i][j],N[i+1][j],N[i+1][a],k);tri(A[i][j],A[i+1][a],A[i][a],N[i][j],N[i+1][a],N[i][a],k)}}
function ball(x,y,z,r,k,sg,rw){var p=[],i,t;for(i=0;i<=rw;i++){t=-1.5708+3.14159*i/rw;p.push([Math.max(.008,Math.cos(t)*r),Math.sin(t)*r])}grid(p,sg,k,function(a,b,c){return[x+a,y+b,z+c]})}
function axis(a,b){var d=sub(b,a),L=Math.sqrt(dot(d,d)),u,v;d=nrm(d);u=nrm(crs(d,Math.abs(d[2])>.8?[1,0,0]:[0,0,1]));v=crs(u,d);return{L:L,f:function(x,y,z){return[a[0]+u[0]*x+d[0]*y+v[0]*z,a[1]+u[1]*x+d[1]*y+v[1]*z,a[2]+u[2]*x+d[2]*y+v[2]*z]}}}
function caps(a,b,r,k,sg,lo){var q=axis(a,b),L=q.L;grid(lo?[[.008,-r],[r,0],[r,L],[.008,L+r]]:[[.008,-r],[r*.75,-r*.6],[r,0],[r,L],[r*.75,L+r*.6],[.008,L+r]],sg,k,q.f)}
function limb(a,b,r,e,sg){var q=axis(a,b);grid([[r,0],[e,q.L]],sg,8,q.f)}
function cube(f){[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].forEach(function(n){var u=n[1]?[1,0,0]:[0,1,0],v=crs(n,u),q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(function(s){return[0,1,2].map(function(i){return(n[i]+u[i]*s[0]+v[i]*s[1])*.5})});f(q,n)})}
function bx(x,y,z,a,b,c,k){cube(function(q,n){var w=q.map(function(p){return[x+p[0]*a,y+p[1]*b,z+p[2]*c]});tri(w[0],w[1],w[2],n,n,n,k);tri(w[0],w[2],w[3],n,n,n,k)})}
function person(lo){V=[];
[-.1,.1].forEach(function(z){grid(lo?[[.08,0],[.1,.84]]:[[.06,0],[.085,.04],[.07,.4],[.1,.84]],lo?5:7,3,function(a,b,c){return[a,b,c+z]});bx(.035,.035,z,.25,.07,.09,3.3)});
grid(lo?[[.2,.58],[.225,.95],[.226,1.33],[.12,1.47],[.01,1.505]]:[[.19,.58],[.23,.64],[.222,.95],[.232,1.18],[.226,1.33],[.155,1.44],[.075,1.5],[.01,1.505]],lo?8:13,0,function(a,b,c){return[a*.66,b,c]});
if(!lo)grid([[.085,1.42],[.125,1.46],[.11,1.53],[.06,1.5]],9,0,function(a,b,c){return[a*.9,b,c]});
caps([0,1.45,0],[.008,1.56,0],.056,1,6,1);
ball(.012,1.625,0,.112,1,lo?7:10,lo?4:6);ball(-.02,1.652,0,.126,2,lo?7:11,lo?4:6);
caps([-.045,1.61,0],[-.07,1.4,0],.1,11,lo?5:8,1);
grid([[.06,1.42],[.125,1.45],[.13,1.5],[.07,1.54]],8,12,function(a,b,c){return[a,b,c]});bx(.15,1.28,.06,.03,.3,.09,12);
[-1,1].forEach(function(s){caps([0,1.36,s*.215],[.055,1.09,s*.265],.06,0,lo?4:6,lo);caps([.055,1.09,s*.265],[.25,1.13,s*.11],.05,0,lo?4:6,lo);if(!lo)ball(.29,1.145,s*.08,.042,1,6,3)});
bx(.325,1.18,0,.022,.15,.078,6);bx(-.235,1.09,0,.17,.42,.3,5);ball(.34,1.5,0,.08,10,5,3);
grid(lo?[[.64,1.95],[.4,2.13],[.01,2.23]]:[[.64,1.95],[.55,2.06],[.32,2.17],[.01,2.23]],lo?8:10,7,function(a,b,c){return[a+.06,b,c]});return new Float32Array(V)}
function vbo(d,dy){var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,dy?gl.DYNAMIC_DRAW:gl.STATIC_DRAW);return b}
function att(l,n,s,o,d){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,s,o);gl.vertexAttribDivisor(l,d||0)}

var pP=prog(VP_,FP),pS=prog(VP_,F0),pB=prog(VB,FBX),pT=prog(VB,F0),pG=prog(VG,FG),pA=prog(VA,FA),pW=prog(VW,FW),pR=prog(VR,FRN),pL=null,pM=null,pQ=null,HF=null,mP=person(0),nP=mP.length/7,mL=person(1),nL=mL.length/7,mT,nT,nK,mB,mF,nF,nH;
try{pL=prog(VL,FL);pM=prog(VL,FM)}catch(x){pL=pM=null;if(G.console)console.warn("az leaf",x)}
if(!lw&&(gl.getExtension("EXT_color_buffer_float")||gl.getExtension("EXT_color_buffer_half_float"))){try{pQ=prog(VQ,FQ)}catch(x){pQ=null;if(G.console)console.warn("az post",x)}}

var LA=[0,0,0,0,0,.85,.95,1,1,.75,0,0],TP=[],TW=[],bc=0,nC=lw?360:700;
function br(a,d,L,r,l){var j=++bc,s=(lw?[6,4,3,3,3]:[8,6,5,4,3])[l],w=nrm([d[0]+(rn(j,81)-.5)*.4,d[1]+(rn(j,82)-.5)*.2+(l?.08:0),d[2]+(rn(j,83)-.5)*.4]),m=[],b=[],i,k,t,p,c,u,v;
for(i=0;i<3;i++){m[i]=a[i]+d[i]*L*.5;b[i]=m[i]+w[i]*L*.5}
if(l===4){TW.push([a,b,r]);TP.push([b,w]);return}
if(l===3){limb(a,b,r,r*.66,s);for(i=0;i<3;i++)m[i]=(a[i]+b[i])/2;TP.push([b,w])}else{limb(a,m,r,r*.84,s);limb(m,b,r*.84,r*.64,s)}
u=nrm(crs(w,Math.abs(w[2])>.8?[1,0,0]:[0,0,1]));v=crs(u,w);k=(lw?[5,4,3,2]:[6,4,3,3])[l];
for(i=0;i<k;i++){t=i?.52+.42*rn(j*9+i,84):.12;p=i*2.4+j*1.3+rn(j*9+i,85)*.7;c=i?(l?.05+.9*rn(j*9+i,86):.6+.38*rn(j*9+i,86)):1;
br([0,1,2].map(function(q){return m[q]+(b[q]-m[q])*c}),nrm([0,1,2].map(function(q){return w[q]*Math.cos(t)+(u[q]*Math.cos(p)+v[q]*Math.sin(p))*Math.sin(t)+(q===1?.13:0)})),L*(l?.7:.6)*(.82+.3*rn(j*9+i,87)),Math.max(.009,r*(i?.5:.66)),l+1)}}
V=[];limb([0,0,0],[.005,.26,0],.2,.128,8);br([0,0,0],nrm([.03,1,.02]),2,.13,0);nK=V.length/7;TW.forEach(function(t){limb(t[0],t[1],t[2],t[2]*.5,3)});mT=new Float32Array(V);nT=mT.length/7;
V=[];for(j=0;j<nC;j++){q=TP[j%TP.length];r=(lw?.62:.46)+.2*rn(j,62);d=nrm([q[1][0]+(rn(j,63)-.5)*1.5,q[1][1]+(rn(j,64)-.5)*1.3,q[1][2]+(rn(j,65)-.5)*1.5]);b=nrm([rn(j,66)-.5,rn(j,67)-.5,rn(j,68)-.5]);x=nrm(crs(d,b));y=.02+.96*rn(j,69);z=[0,1,2].map(function(c){return q[0][c]-d[c]*r*.3});
[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]].forEach(function(e){var p=[0,1,2].map(function(c){return z[c]+x[c]*e[0]*r*.5+d[c]*e[1]*r}),g=nrm([p[0]+b[0]*.7,(p[1]-3.2)*.9+.35+b[1]*.7,p[2]+b[2]*.7]);V.push(p[0],p[1],p[2],g[0],g[1],g[2],y,e[0]*.5+.5,1-e[1])})}
mF=new Float32Array(V);nF=mF.length/9;nH=Math.floor(nC/2)*6;
V=[];cube(function(q,n){[0,1,2,0,2,3].forEach(function(i){V.push(q[i][0],q[i][1],q[i][2],n[0],n[1],n[2])})});mB=new Float32Array(V);

var PA=["#e8e2d6","#2a2d33","#b8392a","#2f5a96","#d0a240","#6c7a58","#cf97a2","#8a8f97","#f2f2ef","#4a4460","#a97f55","#2f665d","#1d2126","#50565e","#c9b79c","#3a4a5e"].map(lin),
DK=["#1c1712","#2b2a33","#3a2418","#8f2a20","#20355e","#40302a","#262b24","#4a4a4f"].map(lin),
CB=["#a79a8c","#8d7d72","#9c9c98","#a8a39a","#8b8580","#979a9b","#a39487","#b1aca2","#7f7a76"],
SHP=[0,["#b79f86",22,8.5,"#b63a2c","디저트"],["#7d8388",24,14,"#2c3a4c","컴퓨터 부품"],["#a9a59b",26,8,"#3d6a50","식자재 마트"],0,["#9a6f5c",20,9,"#d7c9a8","팝업 행사장"],["#8f9498",20,17,"#27496b","은행"],["#b9bec0",52,13,0,"도서전"],["#c2baa9",38,10,0,"박물관 상점"],["#c9c9c6",24,7.5,0,"휴대전화"],["#a8a5a0",22,11,"#b63a2c","생활용품"],["#8e7a6c",22,8,"#b63a2c","햄버거"]],
PV=[0,[0,1],[2,-1],[1,1],0,0,[1,-1],[0,-1],[2,1],[0,1],[1,-1],[0,1]],
QV=[[[1,-15.3],[1,-12],[19,-12],[19,-9.2],[-17,-9.2],[-17,-6.4],[19,-6.4],[19,-3.6],[-17,-3.6],[-17,-.8],[19,-.8],[19,2],[-22,2],[-22,5.1],[-88,5.1]],[[2,-15.3],[2,-12.4],[20,-12.4],[20,-9],[-22,-9],[-22,5.1],[-88,5.1]],[[0,-15.3],[0,3],[23,3],[23,5.1],[88,5.1]]],
SG=[],BX=[],TR=[],TZ=[],CW={4:[],5:[]},z,j,a,b,d,x,y,r,q;
function add(x,y,z,f,a,b,c,h){var q=lin(h);BX.push(x,y,z,f,a,b,c,rn(x,z),q[0],q[1],q[2])}
function hse(x,z,w,d,h,c){add(x,h/2,z,0,w,h,d,c);var k,s=rn(x+z,7),i;for(i=0;i<2;i++){k=rn(x+i,z);add(x+(k-.5)*w*.55,h+.7+s*.5,z+(rn(z,i+x)-.5)*d*.5,3,2+k*2.4,1.4+s,1.8+s*1.6,i?(k>.6?"#9da3a6":"#3f6b8f"):"#b5b1a8")}}
for(z=0;z<12;z++){d=-z*DZ;TZ[z]=TR.length/8;
for(j=z?0:2;j<4;j++)for(i=0;i<9;i++){a=-84+i*21;r=rn(i+z*9,j+3);hse(a+(rn(i,j+z)-.5)*2,d-37-j*16,15+rn(j,i+z)*3.5,12.5,5.5+r*r*17,CB[Math.floor(rn(i+z,j+5)*CB.length)])}
if(!z)continue;
q=SHP[z];b=(q?q[1]:26)/2;
[-1,1].forEach(function(s){hse(s*(b+13),d-22,23,12,7+rn(z,s+4)*11,CB[Math.floor(rn(z,s+6)*9)]);hse(s*(b+39),d-22,24,13,6+rn(z,s+9)*13,CB[Math.floor(rn(z,s+8)*9)]);hse(s*41,d-5,26,15,6+rn(z,s+12)*12,CB[Math.floor(rn(z,s+13)*9)]);hse(s*70,d-5,26,15,7+rn(z,s+15)*10,CB[Math.floor(rn(z,s+16)*9)]);hse(s*44,d+27,28,14,6+rn(z,s+18)*10,CB[Math.floor(rn(z,s+19)*9)])});
if(q){add(0,q[2]/2,d-21,1,q[1],q[2],10,q[0]);add(q[1]*.2,q[2]+1,d-22,3,3.2,2,2.8,"#b3b0a8");add(-q[1]*.24,q[2]+.6,d-20.5,3,2.2,1.2,1.6,"#9da3a6");if(q[3])add(0,3.95,d-15.15,3,q[1]*.76,.2,1.7,q[3]);add(0,4.75,d-15.9,5,Math.min(12.6,q[1]*.62),1.1,.22,q[3]&&z!==5?q[3]:"#2a2e33")}
else{add(0,.8,d-17,3,24,1.6,9,"#24242c");add(0,6.6,d-21.6,4,24,10,.7,"#111114");add(0,11.9,d-17,3,29,.7,.7,"#3a3a44");[-14,14].forEach(function(s){add(s,5.9,d-17,3,1,11.8,1,"#3a3a44");add(s*.93,4.4,d-14.6,3,1.6,4.6,1.4,"#1c1c22")})}
[-27.9,-9.3,9.3,27.9].forEach(function(s){add(s,3,d+5.95,3,.13,6,.13,"#34383d");add(s,5.97,d+5.35,3,.09,.09,1.3,"#34383d");add(s,5.88,d+4.75,6,.34,.1,.62,"#d8d8d4")});
q=PV[z];
if(q){a=QV[q[0]].map(function(p){return[p[0]*q[1],p[1]]});b=0;SG[z]={g:[],l:0};for(i=1;i<a.length;i++){r=Math.hypot(a[i][0]-a[i-1][0],a[i][1]-a[i-1][1]);SG[z].g.push([b,r,a[i-1],a[i]]);b+=r}SG[z].l=b;
if(!q[0])[-10.6,-7.8,-5,-2.2,.6].forEach(function(w,m){var a=m%2?-15.2:-18.4,b=m%2?20.2:17.2,k;add((a+b)/2*q[1],.95,d+w,3,b-a,.035,.035,"#5b6067");add((a+b)/2*q[1],.55,d+w,3,b-a,.025,.025,"#5b6067");for(k=0;k<11;k++)add((a+(b-a)*k/10)*q[1],.48,d+w,3,.05,.96,.05,"#4b5057")});
[-14,-4,7,18].forEach(function(x,m){TR.push(x,d+4.95,m*1.7+z,.92+rn(m+z,3)*.3,LA[z],0,0,rn(m+z,4));add(x,.015,d+4.95,3,1.25,.03,1.25,"#3b352e")})}
for(i=0;i<9;i++){TR.push(-52+i*13,d+17.4,i*1.3+z,.95+rn(i+z,5)*.35,LA[z],0,0,rn(i+z,6));add(-52+i*13,.015,d+17.4,3,1.25,.03,1.25,"#3b352e")}}
TZ[12]=TR.length/8;
for(r=8;r<34;r+=1.25)for(a=.34;a<2.8;a+=1.02/r){if(Math.abs(a-1.1)<.035||Math.abs(a-2.04)<.035)continue;j=CW[4].length;CW[4].push([Math.cos(a)*r*1.05+(rn(j,71)-.5)*.35,-14.5+Math.sin(a)*r+(rn(j,72)-.5)*.35,Math.atan2(-Math.sin(a),-Math.cos(a))+(rn(j,73)-.5)*.5])}
for(y=-14;y<5.6;y+=1.16)for(x=-25;x<25.5;x+=1.14){j=CW[5].length;if(rn(x,y+3)>.06)CW[5].push([x+(rn(j,74)-.5)*.5,y+(rn(j,75)-.5)*.45,(rn(j,76)>.35?0:3.14)+(rn(j,77)-.5)*2.4])}

var bI=vbo(IN,true),bN=vbo(GN,true),aP=gl.createVertexArray(),aL=gl.createVertexArray(),aT=gl.createVertexArray(),aF=gl.createVertexArray(),aB=gl.createVertexArray(),aG=gl.createVertexArray(),aA=gl.createVertexArray(),aW=gl.createVertexArray(),aE=gl.createVertexArray(),bT,nB=BX.length/11,qd=new Float32Array([-1,-1,1,-1,1,1,-1,-1,1,1,-1,1]);
[[aP,mP],[aL,mL]].forEach(function(v){gl.bindVertexArray(v[0]);vbo(v[1]);att(0,3,28,0);att(1,3,28,12);att(2,1,28,24);gl.bindBuffer(gl.ARRAY_BUFFER,bI);att(3,4,32,0,1);att(4,4,32,16,1)});
gl.bindVertexArray(aT);vbo(mT);att(0,3,28,0);att(1,3,28,12);att(2,1,28,24);bT=vbo(new Float32Array(TR));att(3,4,32,0,1);att(4,4,32,16,1);
gl.bindVertexArray(aF);vbo(mF);att(0,3,36,0);att(1,3,36,12);att(2,1,36,24);att(5,2,36,28);
gl.bindVertexArray(aB);vbo(mB);att(0,3,24,0);att(1,3,24,12);vbo(new Float32Array(BX));att(3,4,44,0,1);att(4,4,44,16,1);att(5,3,44,32,1);
gl.bindVertexArray(aG);vbo(qd);att(0,2,8,0);
gl.bindVertexArray(aA);vbo(qd);att(0,2,8,0);gl.bindBuffer(gl.ARRAY_BUFFER,bI);att(3,4,32,0,1);
gl.bindVertexArray(aW);vbo(qd);att(0,2,8,0);gl.bindBuffer(gl.ARRAY_BUFFER,bN);att(3,4,32,0,1);att(4,4,32,16,1);
gl.bindVertexArray(null);
var tS=gl.createTexture(),fS=gl.createFramebuffer();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tS);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SN,SN);
[[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(function(q){gl.texParameteri(gl.TEXTURE_2D,q[0],q[1])});
gl.bindFramebuffer(gl.FRAMEBUFFER,fS);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,tS,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
var tc=cvs(1024,1024),tx=tc.getContext("2d"),tT=gl.createTexture();
function label(k){mi=k;tx.fillStyle="#000";tx.fillRect(0,0,1024,1024);tx.fillStyle="#fff";tx.textAlign="center";tx.textBaseline="middle";if(k>0&&k<12){tx.font="400px 'Gasoek One','Malgun Gothic',sans-serif";tx.fillText(at(C[k],"m"),512,268,980);if(SHP[k]){tx.font="66px 'Gasoek One','Malgun Gothic',sans-serif";tx.fillText(SHP[k][4],512,578)}}
gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tT);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,tc);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.activeTexture(gl.TEXTURE0)}
label(0);
var lc=cvs(256,256),lx=lc.getContext("2d"),tL=gl.createTexture();lx.fillStyle="#000";lx.fillRect(0,0,256,256);
[[-.62,132],[.62,132],[0,188]].forEach(function(q,m){var i,t,l,g;lx.strokeStyle="rgb(255,70,0)";lx.lineWidth=3.4;lx.beginPath();lx.moveTo(128,254);lx.lineTo(128+Math.sin(q[0])*q[1],254-Math.cos(q[0])*q[1]);lx.stroke();
for(i=0;i<13;i++){t=.2+i/12*.8;l=38+rn(i,m+51)*18;g=Math.round(135+rn(i,m+55)*120);lx.save();lx.translate(128+Math.sin(q[0])*q[1]*t,254-Math.cos(q[0])*q[1]*t);lx.rotate(q[0]-1.5708+(i===12?0:(i%2?1:-1)*(1.05-.4*t)+(rn(i,m+59)-.5)*.3));lx.fillStyle="rgb(255,"+g+",0)";lx.beginPath();lx.moveTo(0,0);lx.bezierCurveTo(l*.16,-l*.3,l*.62,-l*.3,l,0);lx.bezierCurveTo(l*.62,l*.3,l*.16,l*.3,0,0);lx.fill();lx.strokeStyle="rgb(255,"+Math.round(g*.72)+",0)";lx.lineWidth=1.6;lx.beginPath();lx.moveTo(0,0);lx.lineTo(l*.9,0);lx.stroke();lx.restore()}});
gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,tL);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,lc);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.activeTexture(gl.TEXTURE0);
[pP,pB,pG,pL,pM,pQ].forEach(function(p){if(!p)return;gl.useProgram(p.id);["SM","TX","LF","HC","HZ"].forEach(function(s,i){var l=gl.getUniformLocation(p.id,s);if(l)gl.uniform1i(l,i)})});

function tgt(w,h){var f=HF,s,sm,ok;if(!pQ)return null;if(f&&f.w===w&&f.h===h)return f;
if(f){gl.deleteTexture(f.c);gl.deleteTexture(f.d);gl.deleteRenderbuffer(f.rc);gl.deleteRenderbuffer(f.rd);gl.deleteFramebuffer(f.a);gl.deleteFramebuffer(f.b)}
f={w:w,h:h,c:gl.createTexture(),d:gl.createTexture(),rc:gl.createRenderbuffer(),rd:gl.createRenderbuffer(),a:gl.createFramebuffer(),b:gl.createFramebuffer()};
s=gl.getInternalformatParameter(gl.RENDERBUFFER,gl.RGBA16F,gl.SAMPLES);sm=s&&s.length?Math.min(4,s[0]):0;
gl.bindRenderbuffer(gl.RENDERBUFFER,f.rc);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,sm,gl.RGBA16F,w,h);
gl.bindRenderbuffer(gl.RENDERBUFFER,f.rd);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,sm,gl.DEPTH_COMPONENT24,w,h);gl.bindRenderbuffer(gl.RENDERBUFFER,null);
gl.bindFramebuffer(gl.FRAMEBUFFER,f.a);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,f.rc);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,f.rd);ok=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE;
gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,f.c);gl.texStorage2D(gl.TEXTURE_2D,Math.floor(Math.log2(Math.max(w,h)))+1,gl.RGBA16F,w,h);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,f.d);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,w,h);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
gl.bindFramebuffer(gl.FRAMEBUFFER,f.b);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,f.c,0);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,f.d,0);ok=ok&&gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE;
gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.activeTexture(gl.TEXTURE0);if(!ok){pQ=null;HF=null;return null}HF=f;return f}

var LCL=[[.62,.36,.95],[.85,.42,.72],[.4,.55,.95],[.85,.78,.9]];
function pp(x,z,a,id,mv,ls,pal){if(n>=NX)return;var o=n*8,c=(pal||PA)[Math.floor(rn(id,14)*(pal||PA).length)],f;IN[o]=x;IN[o+1]=z;IN[o+2]=a;IN[o+3]=.9+rn(id,13)*.18+(mv?10:0);IN[o+4]=c[0];IN[o+5]=c[1];IN[o+6]=c[2];IN[o+7]=rn(id,15)*.98+(ls?1:0);n++;if(ls&&gn<1390){o=gn*8;f=LCL[ls-1];GN[o]=x+Math.cos(a)*.34;GN[o+1]=1.5;GN[o+2]=z+Math.sin(a)*.34;GN[o+3]=.62;GN[o+4]=f[0];GN[o+5]=f[1];GN[o+6]=f[2];GN[o+7]=id;gn++}}
function go(z,x,y,a,id,ls,now){var so=IT[z].so,u,h,d,r,mv=0;if(so){u=(now-so)/1000-rn(id,41)*.7;if(u>0){r=rn(id,43);h=(r>.6?0:r>.2?3.1416:1.5708)+(rn(id,42)-.5)*.9;d=(5+rn(id,44)*5)*(u-.5*(1-Math.exp(-u/.5)));if(d>58)return;x+=Math.cos(h)*d;y+=Math.sin(h)*d;r=h-a;while(r>3.1416)r-=6.2832;while(r<-3.1416)r+=6.2832;a+=r*es(u/.4);mv=1}}pp(x,y-z*DZ,a,id,mv,ls)}
function pop(z,now){var tp,m,f,k,s,j,g,t,id,gp,so,q,u;
if(z===0){if(LT)LT.forEach(function(p,j){pp(p[0]+(rn(j,8)-.5)*.08,p[1]+(rn(j,9)-.5)*.08,1.57+(rn(j,6)-.5)*1.2+Math.sin(now/1500+j)*.06,j,0,0,DK)});return}
if(z===12){q=FI.tq?(now-FI.tq)/1000:0;pp(0,1.3-z*DZ,3.1416,3,0,0);for(k=1;k<30;k++){u=calm?(FI.tq?1:0):cl((q-.1-k/30*.65)/.75);if(!(u>0))break;pp(mix(32+k*.85,k*.85,es(u)),1.3-z*DZ+(rn(k,9)-.5)*.25,3.1416+(rn(k,6)-.5)*.7*u,k*5+1,u<1,0)}return}
if(CW[z]){CW[z].forEach(function(p,j){if(M&&j%2)return;go(z,p[0],p[1],p[2]+Math.sin(now/1300+j)*.06,j,z===4?1+Math.floor(((Math.hypot(p[0],p[1]+14)/4.5-now/1000)%4+4)%4):0,now)});if(z===4)for(k=0;k<9;k++){if(gn>=1390)break;j=gn*8;GN[j]=-13+k*3.25;GN[j+1]=11.4;GN[j+2]=-16.4-z*DZ;GN[j+3]=3.4;GN[j+4]=.5;GN[j+5]=.4;GN[j+6]=.75;GN[j+7]=k*1.7;gn++}return}
g=SG[z];if(!g)return;so=IT[z].so;gp=M?.95:.76;tp=(so||now)/2600;m=Math.floor(tp);f=es((tp-m)/.45);j=0;
for(k=0;;k++){s=(k+1-f)*gp;if(s>g.l-1)break;while(j<g.g.length-1&&s>g.g[j][0]+g.g[j][1])j++;q=g.g[j];t=(s-q[0])/q[1];id=(k+m)%997;go(z,mix(q[2][0],q[3][0],t)+(rn(id,8)-.5)*.3,mix(q[2][1],q[3][1],t)+(rn(id,9)-.5)*.3,Math.atan2(q[2][1]-q[3][1],q[2][0]-q[3][0])+(rn(id,10)-.5)*1.1,id,0,now)}}
function tm(c,e){return c.map(function(v){v*=e;v=cl((v*(2.51*v+.03))/(v*(2.43*v+.59)+.14));return Math.pow(v,.4545)})}
function objs(a,b,o,lo,t0,t1){var sd=a===pS;use(a,o);gl.bindVertexArray(lo?aL:aP);if(n)gl.drawArraysInstanced(gl.TRIANGLES,0,lo?nL:nP,n);
if(t1>t0){gl.bindVertexArray(aT);gl.bindBuffer(gl.ARRAY_BUFFER,bT);att(3,4,32,t0*32,1);att(4,4,32,t0*32+16,1);gl.drawArraysInstanced(gl.TRIANGLES,0,sd?nK:nT,t1-t0);
if(pL){use(sd?pM:pL,o);gl.bindVertexArray(aF);gl.bindBuffer(gl.ARRAY_BUFFER,bT);att(3,4,32,t0*32,1);att(4,4,32,t0*32+16,1);if(!sd)gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);gl.drawArraysInstanced(gl.TRIANGLES,0,sd?nH:nF,t1-t0);gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE)}}
use(b,o);gl.bindVertexArray(aB);gl.drawArraysInstanced(gl.TRIANGLES,0,36,nB)}
function draw(now,K){var q,w,h,e=K.slice(0,3),t=K.slice(3,6),k=K.slice(6),sw=Math.min(1,e[1]/46),S=nrm(k.slice(0,3)),zi,c,hs,LP,VP,o,b,as=W/H,f=1/Math.tan(FV/2),i,t0,t1,lo,hf,it;
if(st0){sl+=Math.min(200,now-st0);sn++;if(sn>70){if(sl/sn>(M?52:30)){if(aq&&qs<.9)aq=0;else if(qs>.6)qs*=.85}sl=sn=0}}st0=now;
q=Math.min(G.devicePixelRatio||1,M?1.4:1.6)*qs;w=Math.round(W*q);h=Math.round(H*q);
if(g3.width!==w||g3.height!==h){g3.width=w;g3.height=h}
hf=tgt(w,h);
if(!calm){e[0]+=Math.sin(now/3100)*.3*sw;e[1]+=Math.cos(now/3700)*.25*sw}
zi=Math.max(0,Math.min(12,Math.round(-t[2]/DZ)));if(zi!==mi)label(zi);
n=gn=0;[zi-1,zi,zi+1].forEach(function(z){if(z<0||z>12||Math.abs(z*DZ+t[2])>100)return;pop(z,now)});
gl.bindBuffer(gl.ARRAY_BUFFER,bI);gl.bufferSubData(gl.ARRAY_BUFFER,0,IN,0,Math.max(8,n*8));if(gn){gl.bindBuffer(gl.ARRAY_BUFFER,bN);gl.bufferSubData(gl.ARRAY_BUFFER,0,GN,0,gn*8)}
t0=TZ[Math.max(0,zi-1)]||0;t1=TZ[Math.min(12,zi+2)];lo=M||n>520;it=IT[zi];
c=[t[0],0,t[2]];hs=Math.max(28,Math.min(70,Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2])*.82));
LP=mul(ortho(hs,1,210),look([c[0]+S[0]*100,S[1]*100,c[2]+S[2]*100],c));VP=mul(persp(FV,as,1,330),look(e,t));
o={SUN:S,SC:k.slice(3,6),SKY:k.slice(6,9),GND:k.slice(9,12),FOG:k.slice(12,15),WARM:k.slice(15,18),LEAF:k.slice(18,21),EYE:e,EX:k[21],WET:k[22],FR:k[23],U:k[24],NI:k[25],FD:k[26],UT:1/SN,T:now/1000%1000,ZT:-zi*DZ,TA:1-es((Math.abs(zi*DZ+t[2])-26)/24),PP:hf?1:0,SO:it&&it.so?es((now-it.so)/2600):0,RS:[w,h],PQ:[f/as,f],LP:LP,VP:LP};
gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.depthMask(true);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,null);
gl.bindFramebuffer(gl.FRAMEBUFFER,fS);gl.viewport(0,0,SN,SN);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(2,4);objs(pS,pT,o,1,t0,t1);gl.disable(gl.POLYGON_OFFSET_FILL);
gl.bindFramebuffer(gl.FRAMEBUFFER,hf?hf.a:null);gl.viewport(0,0,w,h);b=hf?o.FOG.map(function(v){return v*k[21]}):tm(o.FOG,k[21]);gl.clearColor(b[0],b[1],b[2],1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
gl.bindTexture(gl.TEXTURE_2D,tS);o.VP=VP;use(pG,o);gl.bindVertexArray(aG);gl.drawArrays(gl.TRIANGLES,0,6);
gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);if(n){use(pA,o);gl.bindVertexArray(aA);gl.drawArraysInstanced(gl.TRIANGLES,0,6,n)}gl.depthMask(true);gl.disable(gl.BLEND);
objs(pP,pB,o,lo,t0,t1);
gl.enable(gl.BLEND);gl.depthMask(false);if(gn){gl.blendFunc(gl.ONE,gl.ONE);use(pW,o);gl.bindVertexArray(aW);gl.drawArraysInstanced(gl.TRIANGLES,0,6,gn)}
if(k[22]>.5||k[27]>.1){i=k[27]>.1?1:0;gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);o.SW=i;o.AL=i?.85*k[27]:.24*cl(k[22]*2-1);o.RC=i?(hf?[1.2,1.25,1.3]:[1,1,1]):(hf?[.42,.5,.62]:[.72,.8,.92]);use(pR,o);gl.bindVertexArray(aE);gl.drawArrays(i?gl.POINTS:gl.LINES,0,i?1100:(M?1400:2600))}
gl.depthMask(true);gl.disable(gl.BLEND);
if(hf){gl.bindFramebuffer(gl.READ_FRAMEBUFFER,hf.a);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,hf.b);gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT,gl.NEAREST);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,hf.c);gl.generateMipmap(gl.TEXTURE_2D);gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,hf.d);gl.activeTexture(gl.TEXTURE0);
gl.viewport(0,0,w,h);gl.disable(gl.DEPTH_TEST);use(pQ,{RS:[w,h],T:o.T,FD:k[26],FY:FV,BL:.03+.1*k[25],AO:aq});gl.bindVertexArray(aG);gl.drawArrays(gl.TRIANGLES,0,6)}
gl.bindVertexArray(null)}
return{draw:draw,re:function(){mi=-1}}}

try{GX=GL3()}catch(x){GX=null;if(G.console)console.warn("az 3d",x)}
if(!GX)B.classList.add("nc");
g3.addEventListener("webglcontextlost",function(v){v.preventDefault();GX=null;B.classList.add("nc")});

function glyph(){var F=400,w=Math.ceil(M?F*1.1:F*2.1),h=Math.ceil(M?F*2.1:F*1.16),g=F/(M?17:25),c=cvs(w,h),x=c.getContext("2d"),m,y,q,r=0;LM=M;LT=[];if(!x)return;x.font="900 400px 'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif";x.textAlign="center";x.textBaseline="middle";if(M){x.fillText("품",w/2,F*.54);x.fillText("절",w/2,F*1.56)}else x.fillText("품절",w/2,h*.5);m=x.getImageData(0,0,w,h).data;for(y=g*.5;y<h;y+=g*.88){for(q=r%2?g:g*.5;q<w;q+=g)if(m[(Math.floor(y)*w+Math.floor(q))*4+3]>110)LT.push([(q-w/2)/g*.62,(y-h/2)/g*.62]);r++}}
function keys(){var A=[],i,c,n,q,g,sd,z,a,e,h0,d0,d1;
function put(s,a,b,c,d,e,f,p){var n=A.length;if(n&&s<A[n-1].s+2)s=A[n-1].s+2;A.push({s:s,v:[a,b,c,d,e,f].concat(p),m:[]})}
function av(a,b){return a.map(function(v,i){return(v+b[i])/2})}
FV=W/H>1?.66:.92;h0=H/(M?Math.min(W*.74,H*.29)/17:Math.min(W*.82/1.9,H*.52)/25)*.62/2/Math.tan(FV/2);
put(0,0,h0,.01,0,0,0,PR[0]);put(H*.5,0,h0,.01,0,0,0,PR[0]);put(IO.L,h0*.1,h0*.5,h0*.55,0,0,-2,PR[0]);
for(i=1;i<12;i++){q=IT[i];g=q.wg;z=-DZ*i;sd=i%2?1:-1;put((A[A.length-1].s+g.P)/2,0,60,z+58,0,0,z+30,av(PR[i-1],PR[i]));put(g.P,-1,46,z-4.5,-1,0,z-5,PR[i]);put(g.P+g.L*(g.gd?1.15:.85),-8*sd,30,z+13,0,0,z-6.5,PR[i]);a=q.B-H*.3;e=q.P;put(mix(a,e,.42),17*sd,10.5,z+14,-sd,.6,z-7,PR[i]);put(mix(a,e,.78),-15*sd,12,z+16,0,.6,z-8.5,PR[i]);put(e+H*.1,2.5*sd,10,z+11,0,1,z-11,PR[i]);put(e+q.L,-sd,15.5,z+13.5,0,.5,z-10,PR[i])}
put(RV.P+RV.h*.28,6,58,-DZ*11-58,0,0,-DZ*11-84,PR[12]);put(RV.P+RV.h*.72,-8,52,-DZ*11-72,4,0,-DZ*11-97,PR[12]);z=-DZ*12;put(FI.P-H*.12,0,19,z+16.5,0,0,z-3,PR[13]);put(FI.P+FI.L,0,16,z+14.5,0,0,z-2.5,PR[13]);
n=A.length;for(i=0;i<n;i++)for(c=0;c<A[i].v.length;c++){if(!i||i===n-1){A[i].m[c]=0;continue}d0=(A[i].v[c]-A[i-1].v[c])/(A[i].s-A[i-1].s);d1=(A[i+1].v[c]-A[i].v[c])/(A[i+1].s-A[i].s);A[i].m[c]=d0*d1>0?2*d0*d1/(d0+d1):0}KY=A}
function cam(s){var n=KY.length,i=0,a,b,h,t,t2,t3;if(s<=KY[0].s)return KY[0].v.slice();if(s>=KY[n-1].s)return KY[n-1].v.slice();while(s>=KY[i+1].s)i++;a=KY[i];b=KY[i+1];h=b.s-a.s;t=(s-a.s)/h;t2=t*t;t3=t2*t;return a.v.map(function(v,c){return(2*t3-3*t2+1)*v+(t3-2*t2+t)*h*a.m[c]+(3*t2-2*t3)*b.v[c]+(t3-t2)*h*b.m[c]})}

R.__s="6 화면";
function tpo(q,s){var y=0;while(q&&q!==s.b){y+=q.offsetTop;q=q.offsetParent}return y}
function hits(s,y){s.ph.forEach(function(b){if(!b.on&&(calm||y+b.yy<H*.92)){b.on=1;b.classList.add("on")}});var n=G.performance.now(),w=y+s.yw;if(!s.so&&w<H*.62){s.so=calm?n-1e6:n;s.nt.classList.add("on")}else if(s.so&&w>H*1.2){s.so=0;s.nt.classList.remove("on")}}
function upd(s){var c=s;SE.forEach(function(a){if(a.L)c-=Math.max(0,Math.min(a.L,s-a.P))});SE.forEach(function(a){var y=a.T-c,v=y<H*1.05&&y+a.h>-H*.05;a.y=y;if(a.v!==v){a.v=v;a.a.style.visibility=a.b.style.visibility=v?"visible":"hidden"}if(!a.r&&y<H*2.6&&y+a.h>-H){a.r=1;a.q.forEach(function(g){g[0].src=g[1]})}if(a.n&&y<H*1.4)hits(a,y);if(!v)return;a.a.style.transform=a.b.style.transform="translate3d(0,"+y.toFixed(1)+"px,0)";if(a.f)a.f(a,y,a.L?cl((s-a.P)/a.L):0)})}
function render(now){if(!W)return;if(cx){cx.setTransform(1,0,0,1,0,0);cx.globalAlpha=1;cx.clearRect(0,0,cv.width,cv.height);cx.setTransform(DP,0,0,DP,0,0);GD.all(now)}
if(!GX||SE.some(function(s){return s.gd&&s.G&&Math.abs(s.y)<1}))return;
var k3=cam(Math.max(0,Ts)),on=0,e3,j3,p3;
SE.forEach(function(s){if(s.v&&s.n&&s.y+H*.5<H*.8&&s.y+s.yw-H*.46>H*.2){on=1;GX.z=s.n}});
GX.rd=calm?on:(GX.rd||0)+(on-(GX.rd||0))*.07;GX.rc=calm?on:(GX.rc||0)+(on-(GX.rc||0))*.06;
if(GX.z){e3=es(GX.rc)*.92;p3=[0,34,-120*GX.z+19,0,0,-120*GX.z-6];for(j3=0;j3<6;j3++)k3[j3]=mix(k3[j3],p3[j3],e3)}
e3=es(GX.rd);g3.style.filter=e3>.02?"blur("+(e3*1.1).toFixed(1)+"px) saturate("+(1-e3*.22).toFixed(2)+") brightness("+(1-e3*.07).toFixed(2)+")":"none";g3.style.transform=e3>.02?"scale("+(1+e3*.012).toFixed(3)+")":"none";
try{GX.draw(now,k3)}catch(x){GX=null;B.classList.add("nc");if(G.console)console.warn("az 3d",x)}}
function box(){var p=R.parentElement,s;while(p&&p!==D.body&&p!==D.documentElement){s=G.getComputedStyle(p).overflowY;if((s==="auto"||s==="scroll")&&p.scrollHeight>p.clientHeight+4)return p;p=p.parentElement}s=G.getComputedStyle(D.body).overflowY;if((s==="auto"||s==="scroll")&&G.getComputedStyle(D.documentElement).overflowY!=="visible"&&D.body.scrollHeight>D.body.clientHeight+4)return D.body;return null}
function area(){var s=box(),b=B.style,r,l,l1;S=s&&s!==D.body?s:null;if(S){r=S.getBoundingClientRect();l=Math.max(0,r.left+S.clientLeft);l1=Math.min(D.documentElement.clientWidth,r.left+S.clientLeft+S.clientWidth);Y0=Math.max(0,r.top+S.clientTop);Y1=Math.min(G.innerHeight,r.top+S.clientTop+S.clientHeight);b.left=l+"px";b.top=Y0+"px";b.width=Math.max(0,l1-l)+"px";b.height=Math.max(0,Y1-Y0)+"px";b.overflow="hidden"}else{Y0=0;Y1=G.innerHeight;b.left=b.top=b.width=b.height=b.overflow="";if(s)b.width="calc(100% - "+(s.offsetWidth-s.clientWidth)+"px)"}}
function size(){var x=B.style.display,t=0,l=0,h,a,b;B.style.display="block";area();W=st.clientWidth;H=st.clientHeight;
if(W&&H){M=W<=820;[R,B].forEach(function(q){q.style.setProperty("--w",(W/100).toFixed(3)+"px");q.style.setProperty("--u",(H/100).toFixed(3)+"px");q.classList.toggle("m",M)});DP=Math.min(G.devicePixelRatio||1,M?2:1.5);a=Math.round(W*DP);b=Math.round(H*DP);if(cv.width!==a||cv.height!==b){cv.width=a;cv.height=b}
SE.forEach(function(q){q.h=q.b.offsetHeight;q.a.style.height=q.h+"px";q.L=q.L0*H;q.T=t;q.B=q.P=t+l;t+=q.h;l+=q.L;if(q.n){q.yw=tpo(q.nt,q)+q.nt.offsetHeight*.5;q.P+=Math.max(0,q.yw-H*.42);q.ph.forEach(function(p){p.yy=tpo(p,q)})}});
RV.rt=tpo(RV.rp,RV);RV.rh=RV.rp.offsetHeight;h=Math.round(t+l)+"px";if(film.style.height!==h)film.style.height=h;if(!LT||LM!==M)glyph();keys();pt=-1;dr=1}B.style.display=x}
function safe(f,t){try{f(t)}catch(z){if(!er&&G.console)console.error("az",z);er=1}}
function pin(){if(S)area();else Y1=G.innerHeight;var r=film.getBoundingClientRect(),n=r.height>0&&r.top<Y1&&r.bottom>Y0,x,s;if(n!==vis){vis=n;B.style.display=n?"block":"none"}if(n){x=r.top>Y0?r.top-Y0:r.bottom<Y0+H?r.bottom-Y0-H:0;s=x?"translate3d(0,"+x.toFixed(1)+"px,0)":"none";if(s!==py){py=s;st.style.transform=s}B.classList.toggle("ex",!S&&!x&&Y1>H+2)}return r}
function frame(now){if(!vis){run=false;return}G.requestAnimationFrame(frame);var r=pin(),T,dt;if(!vis)return;T=Math.max(0,Math.min(r.height-H,Y0-r.top));dt=Math.max(0,Math.min(64,now-last));last=now;if(Ts<0||calm||Math.abs(T-Ts)>H*2.5)Ts=T;Ts+=(T-Ts)*(1-Math.exp(-dt/(M?45:90)));if(Math.abs(T-Ts)<.4)Ts=T;if(Ts!==pt){safe(upd,Ts);pt=Ts;dr=1}if(calm){if(dr){dr=0;safe(render,now)}}else if(!M||++fc%2)safe(render,now)}
function check(){pin();if(vis&&!run){run=true;last=G.performance.now();G.requestAnimationFrame(frame)}}
function redo(){size();check()}
function later(){if(!rq)rq=G.requestAnimationFrame(function(){rq=0;redo()})}
function ready(){if(GX)GX.re();dr=1;later()}
size();upd(0);R.classList.add("rdy");redo();
D.addEventListener("scroll",check,{capture:true,passive:true});G.addEventListener("resize",later);G.addEventListener("load",later);
if(G.ResizeObserver){var ro=new G.ResizeObserver(later);ro.observe(B);if(R.parentElement)ro.observe(R.parentElement)}
B.addEventListener("wheel",function(w){var s=box();if(s)s.scrollTop+=w.deltaY*(w.deltaMode===1?32:w.deltaMode===2?s.clientHeight:1)},{passive:true});
if(D.fonts&&D.fonts.load)G.setTimeout(function(){Promise.all([D.fonts.load("900 40px 'Noto Sans KR'","품절"),D.fonts.load("40px 'Gasoek One'",TI.join("")+"1234568월디저트컴퓨터부품식자재마트팝업행사장은행도서전박물관상점휴대전화생활용품햄버거")]).then(ready,ready)},400);
if(D.fonts&&D.fonts.ready)D.fonts.ready.then(later);
setInterval(check,1000)}

function all(){[].slice.call(D.querySelectorAll("#az")).forEach(function(r){if(r.classList.contains("azp"))return;var f=!r.__o&&ed(r);if(f!==r.classList.contains("ed"))r.classList.toggle("ed",f);if(f||r.__v||!r.querySelector(".film .st")||!r.getClientRects().length)return;
try{boot(r)}catch(e){var n=r.querySelector(".ns"),b=r.__b,s=b&&b.querySelector(".st"),m=r.querySelector(".film");if(s){s.removeAttribute("style");[].slice.call(s.querySelectorAll("[style]")).forEach(function(c){c.removeAttribute("style")});m.removeAttribute("style");m.appendChild(s)}if(b&&b.parentNode)b.parentNode.removeChild(b);r.classList.remove("rdy");if(n)n.textContent+=" (오류 "+r.__s+": "+e.message+")"}})}
all();D.addEventListener("DOMContentLoaded",all);G.addEventListener("load",all);
if(!G.__azT){G.__azT=setInterval(all,1000);D.addEventListener("dblclick",function(e){var r=e.target.closest&&e.target.closest("#az.ed");if(r){r.__o=1;all()}})}
})();
