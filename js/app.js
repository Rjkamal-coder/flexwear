var $=function(i){return document.getElementById(i)},tk=function(n){return"৳"+n.toLocaleString("en-US")};
var L="en",cat="all",cart=[],wish=[],orders=[],cpn=null,dist="Camp 5";
var FEE={};CAMPS.forEach(function(c){FEE[c]=0});var COUP={FLEX10:10,WELCOME5:5};
function ld(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
cart=ld("fw_cart",[]);wish=ld("fw_wish",[]);orders=ld("fw_orders",[]);
function toast(m){var t=$("ts");t.textContent=m;t.style.display="block";clearTimeout(toast.h);toast.h=setTimeout(function(){t.style.display="none"},2200)}
function pr(p){return p.sale||p.price}
function drawChips(){$("chips").innerHTML=(cat=="wish"?'<button class="chip on" data-c="wish">♥ Wishlist</button>':'')+Object.keys(CATS).map(function(k){return'<button class="chip'+(k==cat?" on":"")+'" data-c="'+k+'">'+CATS[k][L=="bn"?1:0]+'</button>'}).join("");
 document.querySelectorAll(".chip").forEach(function(b){b.onclick=function(){var k=b.dataset.c;if(k!=cat){pushCat(k);cat=k}drawChips();drawGrid()}})}
function drawGrid(){var q=$("q").value.trim().toLowerCase(),s=$("sort").value;
 var l=P.filter(function(p){return(cat=="all"||(cat=="wish"?wish.indexOf(p.id)>-1:cat=="sale"?p.sale>0:cat=="new"?p.tag=="New":p.cat==cat))&&(!q||(p.name+" "+CATS[p.cat][0]).toLowerCase().indexOf(q)>-1)});
 if(s=="pa")l.sort(function(a,b){return pr(a)-pr(b)});if(s=="pd")l.sort(function(a,b){return pr(b)-pr(a)});if(s=="r")l.sort(function(a,b){return b.rate-a.rate});if(s=="n")l.sort(function(a,b){return b.id-a.id});
 $("cnt").textContent=cat=="wish"?"Wishlist ("+l.length+")":l.length+" products";
 $("grid").innerHTML=l.length?l.map(card).join(""):'<p style="grid-column:1/-1;text-align:center;color:var(--mut);padding:30px">No products match your search.</p>';}
function tw(id){var i=wish.indexOf(id);i>-1?wish.splice(i,1):wish.push(id);sv("fw_wish",wish);$("wc").textContent=wish.length;drawGrid();document.querySelectorAll('[data-w="'+id+'"]').forEach(function(b){b.textContent=wish.indexOf(id)>-1?"♥":"♡"});toast(i>-1?"Removed from wishlist":"Saved to wishlist")}
$("wl").onclick=function(){leave();if(!wish.length)return toast("Your wishlist is empty");if(cat!="wish"){pushCat("wish");cat="wish"}$("q").value="";drawChips();drawGrid();sc("chips")};
var sel={};
var cur=null,lastY=0;
function openP(id){try{history.pushState({p:id},"","#product-"+id)}catch(e){location.hash="product-"+id}route()}
function ch(k){return k=="all"?"#":"#cat-"+k}
function pushCat(k){try{history.pushState({c:k},"",ch(k))}catch(e){location.hash=k=="all"?"":"cat-"+k}}
function leave(){if(cur===null)return;cur=null;$("pg").hidden=true;$("home").hidden=false;try{history.replaceState(null,"",ch(cat))}catch(e){location.hash=cat=="all"?"":"cat-"+cat}}
function back(){if(history.state&&history.state.p!==undefined){history.back()}else{leave();window.scrollTo(0,lastY)}}
function backHome(){leave();window.scrollTo({top:0,behavior:"smooth"})}
function route(){var h=location.hash;if(/^#?(bag|order)$/.test(h)){if($("ovc").classList.contains("on")&&/bag$/.test(h)&&bagView!="cart")openC();return}if($("ovc").classList.contains("on")){$("ovc").classList.remove("on");lk()}var m=/^#?product-(\d+)$/.exec(h),c=/^#?cat-(\w+)$/.exec(h),id=m?+m[1]:null;if(id!==null&&!P[id])id=null;
 var k=c&&(CATS[c[1]]||c[1]=="wish")?c[1]:(id!==null?cat:"all");
 if(id===null&&k!==cat){cat=k;drawChips();drawGrid()}
 if(id===cur)return;cur=id;
 if(id===null){$("pg").hidden=true;$("home").hidden=false;window.scrollTo(0,lastY);return}
 renderP(id)}
window.addEventListener("hashchange",route);window.addEventListener("popstate",route);
function renderP(id){var p=P[id];sel={id:id,size:null,color:null,qty:1};lastY=window.pageYOffset||document.documentElement.scrollTop||0;
var dc=p.sale?Math.round((1-p.sale/p.price)*100):0,n=vs(p).length;
var sim=P.filter(function(x){return x.id!=id&&x.cat==p.cat});
if(sim.length<4)sim=sim.concat(P.filter(function(x){return x.id!=id&&x.cat!=p.cat}).slice(0,4-sim.length));
$("pg").innerHTML='<div class="pgw"><div class="pgbar"><button class="ic" onclick="back()" aria-label="Back">←</button><b>'+CATS[p.cat][0]+'</b><button class="ic" data-w="'+id+'" onclick="tw('+id+')" aria-label="Wishlist">'+(wish.indexOf(id)>-1?"♥":"♡")+'</button></div>'
+'<div class="pgrid"><div class="pgl"><div class="gal"><div class="sl" id="gs">'+vs(p).map(function(v){return art(p,v)}).join("")+'</div>'+(n>1?'<span class="cn" id="gn">1/'+n+'</span>':'')+'</div>'
+(n>1?'<div class="th" id="th">'+vs(p).map(function(v){return'<button class="tb'+(v?'':' on')+'" data-v="'+v+'" aria-label="View '+(v+1)+'">'+art(p,v)+'</button>'}).join("")+'</div>':'')+'</div>'
+'<div class="pgr"><h1 class="pn">'+p.name+'</h1><small style="color:var(--mut)">★ '+p.rate+' · SKU FW-'+(100+id)+(p.tag?' · '+p.tag:'')+'</small>'
+'<div class="pr" style="font-size:24px;margin:8px 0">'+tk(pr(p))+(p.sale?'<s>'+tk(p.price)+'</s><span class="off">−'+dc+'%</span>':'')+'</div>'
+(p.desc?'<p class="dsc">'+p.desc+'</p>':'')
+'<div class="row"><b>Size</b></div><div class="opts" id="so">'+p.sizes.map(function(s){return'<button class="o" data-s="'+s+'"'+(p.out.indexOf(s)>-1?" disabled":"")+'>'+s+'</button>'}).join("")+'</div>'
+'<div><b>Color</b></div><div class="opts" id="co">'+p.colors.map(function(c){return'<button class="o cl" data-c="'+c+'"><i style="background:'+c+'"></i>'+cn(c)+'</button>'}).join("")+'</div>'
+'<div class="row"><b>Quantity</b><div class="q"><button onclick="sq(-1)">−</button> <span id="qn">1</span> <button onclick="sq(1)">+</button></div></div><div class="err" id="pe"></div>'
+'<div class="row" style="margin:8px 0 16px"><button class="btn line" style="flex:1" onclick="add(true)">Buy now</button><button class="btn" style="flex:1" onclick="add(false)">Add to bag</button></div></div></div>'
+(sim.length?'<h2 class="sh">Similar products</h2><div class="grid sim">'+sim.map(card).join("")+'</div>':'')+'</div>';
document.querySelectorAll("#so .o").forEach(function(b){b.onclick=function(){sel.size=b.dataset.s;document.querySelectorAll("#so .o").forEach(function(x){x.classList.remove("on")});b.classList.add("on")}});
document.querySelectorAll("#co .o").forEach(function(b){b.onclick=function(){sel.color=b.dataset.c;document.querySelectorAll("#co .o").forEach(function(x){x.classList.remove("on")});b.classList.add("on")}});
$("home").hidden=true;$("pg").hidden=false;window.scrollTo(0,0)}
function vs(p){var a=[],n=p.ph?p.ph.length:4;for(var i=0;i<n;i++)a.push(i);return a}
function art(p,v){if(p.ph){return'<div class="art ph" style="background-image:url('+p.ph[v]+')"></div>'}
var c0=p.colors[0],c1=p.colors[p.colors.length-1],a=p.colors[Math.min(1,p.colors.length-1)];
var bg=['linear-gradient(160deg,'+c0+'40,'+c1+'66)','linear-gradient(200deg,'+a+'55,'+c0+'33)','radial-gradient(circle at 30% 30%,'+a+'99,'+c0+'22 70%)','linear-gradient(120deg,'+c1+'66,#c9a22744)'][v];
var tf=['none','scaleX(-1)','scale(2.3) translate(8%,6%)','rotate(-12deg) scale(.92)'][v];
return'<div class="art" style="background:'+bg+'">'+(v==3?'<i class="ring"></i>':'')+'<span style="transform:'+tf+'">'+p.ic+'</span><em class="lb">'+['Front','Back','Detail','Lifestyle'][v]+'</em></div>'}

function go(k){leave();if(k=="trk"){$("trk").scrollIntoView({behavior:"smooth"});return}$("q").value="";if(k!=cat){pushCat(k);cat=k}drawChips();drawGrid();sc("chips")}
function sc(i){var h=document.querySelector("header").offsetHeight,y=$(i).getBoundingClientRect().top+(window.pageYOffset||document.documentElement.scrollTop)-h-8;window.scrollTo({top:y,behavior:"smooth"})}
function sq(d){sel.qty=Math.max(1,Math.min(10,sel.qty+d));$("qn").textContent=sel.qty}
function add(buy){if(!sel.size)return $("pe").textContent="Please select a size.";if(!sel.color)return $("pe").textContent="Please select a color.";
 var k=sel.id+"|"+sel.size+"|"+sel.color,f=cart.filter(function(c){return c.k==k})[0];f?(f.q+=sel.qty,f.s=true):cart.push({k:k,id:sel.id,size:sel.size,color:sel.color,q:sel.qty});
 sv("fw_cart",cart);upd();buy?showBag():toast("Added to bag")}
var bagView="cart";
function showBag(){if(!$("ovc").classList.contains("on")){try{history.pushState({b:1},"","#bag")}catch(e){}}openC()}
function bk(){if(history.state&&history.state.b==2)history.back();else openC()}
function cl(i){if(i=="ovc"&&history.state&&history.state.b){history.go(-history.state.b);return}$(i).classList.remove("on");lk()}
function lk(){var o=$("ovc").classList.contains("on");document.documentElement.classList.toggle("lock",o);document.body.classList.toggle("lock",o)}
function sub(){return cart.reduce(function(a,c){return c.s===false?a:a+pr(P[c.id])*c.q},0)}
function calc(){var s=sub(),d=cpn?Math.round(s*COUP[cpn]/100):0,f=s-d>=3000||!s?0:FEE[dist];return{s:s,d:d,f:f,t:s-d+f}}
function upd(){$("bc").textContent=cart.reduce(function(a,c){return a+c.q},0);$("wc").textContent=wish.length}
$("bag").onclick=function(){showBag()};
function openC(){var c=calc(),ns=cart.filter(function(i){return i.s!==false}).length;
 $("cd").innerHTML='<div class="row"><h2 style="margin:0">Your bag</h2><button class="ic" onclick="cl(\'ovc\')">✕</button></div>'+(cart.length?
 '<label class="row" style="justify-content:flex-start;margin:10px 0 2px;color:var(--ink);font-size:14px"><input type="checkbox" class="ck" '+(ns==cart.length?"checked":"")+' onchange="sa(this.checked)"> Select all ('+ns+' of '+cart.length+' selected)</label>'+
 cart.map(function(i,n){var p=P[i.id],on=i.s!==false;return'<div class="ci'+(on?'':' off')+'"><input type="checkbox" class="ck" aria-label="Select item" '+(on?'checked':'')+' onchange="tg('+n+')"><div class="art'+(p.ph?' ph':'')+'" style="'+(p.ph?'background-image:url('+p.ph[0]+')':'background:'+i.color+'55')+'">'+(p.ph?'':p.ic)+'</div><div style="flex:1"><b style="font-size:14px">'+p.name+'</b><br><small style="color:var(--mut)">'+i.size+' · <span class="dt" style="background:'+i.color+'"></span> '+cn(i.color)+' · '+tk(pr(p))+'</small></div><div class="q"><button onclick="cq('+n+',-1)">−</button> '+i.q+' <button onclick="cq('+n+',1)">+</button></div><button class="x" aria-label="Remove from bag" onclick="rm('+n+')">❌</button></div>'}).join("")+
 '<div class="tot"><div><span>Subtotal</span><span>'+tk(c.s)+'</span></div>'+(c.d?'<div><span>Discount</span><span>−'+tk(c.d)+'</span></div>':'')+'<div class="g"><span>Total</span><span>'+tk(c.t)+'</span></div></div><small style="color:var(--mut)">'+(!ns?"Tick the products you want to order.":"")+'</small><button class="btn gold w" style="margin-top:12px" onclick="co()"'+(ns?'':' disabled')+'>Order '+ns+' item'+(ns==1?'':'s')+' on WhatsApp</button>':'<p style="text-align:center;color:var(--mut);padding:30px 0">Your bag is empty.</p>');
 bagView="cart";$("ovc").classList.add("on");lk()}
function tg(n){cart[n].s=(cart[n].s===false);sv("fw_cart",cart);openC()}
function sa(v){cart.forEach(function(i){i.s=v});sv("fw_cart",cart);openC()}
function rm(n){cart.splice(n,1);sv("fw_cart",cart);upd();openC()}
function cq(n,d){cart[n].q+=d;if(cart[n].q<1)cart.splice(n,1);sv("fw_cart",cart);upd();openC()}
function ac(){var v=$("cc").value.trim().toUpperCase();if(!v){cpn=null}else if(COUP[v]){cpn=v;toast("Coupon applied")}else{cpn=null;toast("Invalid coupon code")}openC()}
function co(){var c=calc();if(!c.s)return toast("Select at least one product");try{history.pushState({b:2},"","#order")}catch(e){}bagView="order";
 $("cd").innerHTML='<div class="row"><h2 style="margin:0">Order on WhatsApp</h2><button class="ic" onclick="bk()">←</button></div><p style="color:var(--mut);margin:6px 0 10px">No account needed. Fill in your details and WhatsApp opens with your order ready to send.</p><label>Full name *</label><input id="fn" placeholder="Your full name"><label>Phone / WhatsApp number *</label><input id="fp" inputmode="tel" placeholder="01XXXXXXXXX"><label>Camp *</label><select id="fd">'+CAMPS.map(function(d){return'<option'+(d==dist?" selected":"")+'>'+d+'</option>'}).join("")+'</select><label>Block / sub-block *</label><input id="fa" placeholder="e.g. Block C, Sub-block 2"><label>Payment</label><select id="fm"><option>Cash on Delivery</option><option>bKash (we confirm on WhatsApp)</option><option>Nagad (we confirm on WhatsApp)</option></select><div class="err" id="fr"></div><div class="tot"><div class="g"><span>Total</span><span>'+tk(c.t)+'</span></div></div><button class="btn gold w" style="margin-top:10px" onclick="place()">Send order on WhatsApp</button>'}
function place(){var n=$("fn").value.trim(),ph=$("fp").value.trim().replace(/[\s-]/g,"").replace(/^\+?88/,""),bl=$("fa").value.trim(),lm="",e=$("fr");
 if(n.length<2)return e.textContent="Please enter your full name.";if(!/^01[3-9]\d{8}$/.test(ph))return e.textContent="Enter a valid mobile number (01XXXXXXXXX).";if(!bl)return e.textContent="Please enter your block / sub-block.";
 dist=$("fd").value;var c=calc(),no="FW-"+new Date().toISOString().slice(2,10).replace(/-/g,"")+"-"+(1001+orders.length);
 var items=cart.filter(function(i){return i.s!==false}).map(function(i){var p=P[i.id];return{name:p.name,size:i.size,color:i.color,q:i.q,price:pr(p)}});
 var o={no:no,name:n,phone:ph,district:dist,area:bl,address:bl+(lm?", "+lm:""),pay:$("fm").value,items:items,total:c.t,fee:c.f,disc:c.d,status:"Pending",at:new Date().toLocaleString()};
 orders.push(o);sv("fw_orders",orders);cart=cart.filter(function(i){return i.s===false});sv("fw_cart",cart);cpn=null;upd();
 var msg="New order "+no+"\nName: "+n+"\nPhone: "+ph+"\nCamp: "+dist+"\nBlock: "+bl+(lm?"\nHouse/landmark: "+lm:"")+"\n"+items.map(function(i){return"• "+i.name+" ("+i.size+", "+cn(i.color)+") x"+i.q+" = ৳"+i.price*i.q}).join("\n")+"\nTotal: ৳"+c.t+"\nPayment: "+o.pay;
 var wu="https://wa.me/"+WA+"?text="+encodeURIComponent(msg);try{window.open(wu,"_blank")}catch(x){}
 bagView="done";$("cd").innerHTML='<div class="ok">💬</div><h2 style="text-align:center;margin:6px 0">Your order is ready</h2><p style="text-align:center">Your order number<br><b style="font-size:22px">'+no+'</b></p><p style="text-align:center;color:var(--mut)">WhatsApp should open with your order. Press Send there to confirm it with us. If it did not open, tap the button below.</p><a class="btn gold w" style="display:block;text-align:center;text-decoration:none" target="_blank" rel="noopener" href="'+wu+'">Send order on WhatsApp</a><button class="btn line w" style="margin-top:8px" onclick="cl(\'ovc\')">Continue shopping</button>'}
$("q").oninput=function(){leave();drawGrid()};$("sort").onchange=drawGrid;
$("sug").innerHTML=P.map(function(p){return'<option value="'+p.name+'">'}).join("");
["ovc"].forEach(function(i){$(i).onclick=function(e){if(e.target.id==i)cl(i)}});
document.addEventListener("scroll",function(e){var t=e.target;if(!t.classList||!t.classList.contains("sl"))return;var i=Math.round(t.scrollLeft/t.clientWidth);t.parentNode.querySelectorAll(".dots b").forEach(function(x,k){x.classList.toggle("on",k==i)})},true);
document.addEventListener("scroll",function(e){var t=e.target;if(t.id!="gs")return;var i=Math.round(t.scrollLeft/t.clientWidth);var n=document.querySelectorAll("#th .tb").length;if($("gn"))$("gn").textContent=(i+1)+"/"+n;document.querySelectorAll("#th .tb").forEach(function(b,k){b.classList.toggle("on",k==i)})},true);
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".tb");if(b){var g=$("gs");g.scrollTo({left:g.clientWidth*(+b.dataset.v),behavior:"smooth"})}});
upd();drawChips();drawGrid();route();

function card(p){var d=p.sale?Math.round((1-p.sale/p.price)*100):0;
  return'<div class="p" data-id="'+p.id+'"><div class="im"><div class="sl">'+vs(p).map(function(v){return art(p,v)}).join("")+'</div>'+(vs(p).length>1?'<div class="dots">'+vs(p).map(function(v){return'<b'+(v?'':' class="on"')+'></b>'}).join("")+'</div>':'')+'</div>'+(p.tag?'<span class="tag">'+p.tag.toUpperCase()+'</span>':'')+'<button class="heart" data-w="'+p.id+'" aria-label="Wishlist">'+(wish.indexOf(p.id)>-1?"♥":"♡")+'</button><div class="pi"><h3>'+p.name+'</h3><div class="pr">'+tk(pr(p))+(p.sale?'<s>'+tk(p.price)+'</s> <small style="color:#c0392b">−'+d+'%</small>':'')+'</div><small style="color:var(--mut)">★ '+p.rate+'</small></div></div>'}
document.addEventListener("click",function(e){var c=e.target.closest&&e.target.closest(".p");if(!c)return;if(e.target.dataset&&e.target.dataset.w!==undefined){tw(+e.target.dataset.w);return}openP(+c.dataset.id)});
