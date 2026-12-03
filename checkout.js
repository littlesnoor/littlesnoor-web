/* littlesnoor checkout (Midtrans Snap). Harga final ditentukan server (tabel checkout_items). */
(function(){
var LNCO={on:false,ck:"Mid-client-Bx99bFN8hVUAdP_0",prod:false,fn:"https://bbldcyxwxwsqemycjgog.supabase.co/functions/v1/midtrans?a=checkout"};
if(!LNCO.on||!LNCO.ck)return; /* checkout belum dinyalakan: tombol tetap ke Lynk */
var MAP={"2q0v7823ed4w":["planner","Planner Muslimah 2027",29000],"7n27pp8ex5r9":["mulai-lagi","Mulai Lagi",29000],
"0o5ky1d05nd0":["majelis","Catatan Majelis",29000],"39q7xyvx2ky6":["cukup","Cukup",25000],
"rnrwkmq2w2qy":["usaha","Catat Usaha",29000],"68wd1jgl36n3":["paket","Paket 5 produk littlesnoor",99000]};
var page=location.pathname.indexOf("/planner")===0?"planner":"beranda";
function rp(n){return "Rp"+n.toLocaleString("id-ID")}
function aff(){try{return window.lnAff&&window.lnAff()}catch(e){return null}}
var css=document.createElement("style");css.textContent=
".lncoBg{position:fixed;inset:0;background:rgba(30,20,25,.45);z-index:9999;display:flex;align-items:flex-end;justify-content:center}"+
".lncoBox{background:#FFFCF7;width:100%;max-width:440px;border-radius:24px 24px 0 0;padding:26px 22px 22px;font-family:inherit;color:#2E2833;box-shadow:0 -10px 40px rgba(0,0,0,.2);animation:lncoUp .25s ease-out}"+
"@media(min-width:600px){.lncoBg{align-items:center}.lncoBox{border-radius:24px}}@keyframes lncoUp{from{transform:translateY(40px);opacity:0}}"+
".lncoBox h3{margin:0 0 4px;font-size:20px}.lncoBox p{margin:6px 0;font-size:14px;line-height:1.5;color:#5d5560}"+
".lncoPr{font-weight:700;color:var(--c,#9C5238);font-size:18px}.lncoBox label{display:block;font-size:13px;font-weight:600;margin:14px 0 6px}"+
".lncoBox input{width:100%;box-sizing:border-box;border:1.5px solid #E5DAD0;border-radius:14px;padding:13px 14px;font-size:16px;font-family:inherit;background:#fff}"+
".lncoGo{width:100%;margin-top:18px;border:0;border-radius:999px;padding:15px;font-size:16px;font-weight:700;color:#fff;background:var(--c,#9C5238);cursor:pointer;font-family:inherit}"+
".lncoGo:disabled{opacity:.6}.lncoX{float:right;border:0;background:none;font-size:22px;cursor:pointer;color:#8a8088}.lncoErr{color:#B3261E!important}"+
".lncoAlt{display:block;text-align:center;margin-top:12px;font-size:13px;color:#8a8088}";
document.head.appendChild(css);
var snapP=null;function loadSnap(){if(snapP)return snapP;snapP=new Promise(function(ok,no){var s=document.createElement("script");
s.src="https://app"+(LNCO.prod?"":".sandbox")+".midtrans.com/snap/snap.js";s.setAttribute("data-client-key",LNCO.ck);s.onload=ok;s.onerror=function(){snapP=null;no()};document.head.appendChild(s)});return snapP}
function sheet(html){close();var bg=document.createElement("div");bg.className="lncoBg";bg.innerHTML='<div class="lncoBox"><button class="lncoX" aria-label="Tutup">×</button>'+html+'</div>';
bg.onclick=function(e){if(e.target===bg||e.target.className==="lncoX")close()};document.body.appendChild(bg);return bg}
function close(){var o=document.querySelector(".lncoBg");if(o)o.remove()}
function done(it,email,pending){sheet(pending?
'<h3>Tinggal selesaikan pembayaran 🤍</h3><p>Ikuti petunjuk bayar dari Midtrans. Setelah pembayaran masuk, akses <b>'+it[1]+'</b> aktif otomatis untuk <b>'+email+'</b>.</p><p>Lalu buka <b>app.littlesnoor.com</b> dan masuk pakai email itu.</p><button class="lncoGo" onclick="location.href=\'https://app.littlesnoor.com\'">Buka aplikasi</button>':
'<h3>Alhamdulillah, pembayaran berhasil 🎉</h3><p>Akses <b>'+it[1]+'</b> sudah aktif untuk <b>'+email+'</b>.</p><p>Buka <b>app.littlesnoor.com</b>, masuk pakai email ini, dan mulai pakai.</p><button class="lncoGo" onclick="location.href=\'https://app.littlesnoor.com\'">Buka aplikasi</button>')}
function open(it,href){var bg=sheet('<h3>'+it[1]+'</h3><p class="lncoPr">'+rp(it[2])+'</p><p>PDF + aplikasi. Akses dikirim ke email kamu, dan email ini juga dipakai untuk masuk aplikasi.</p>'+
'<label for="lncoE">Email</label><input id="lncoE" type="email" autocomplete="email" inputmode="email" placeholder="nama@email.com">'+
'<label for="lncoN">Nama <span style="font-weight:400;color:#8a8088">(opsional)</span></label><input id="lncoN" type="text" autocomplete="name" placeholder="Nama panggilan">'+
'<p class="lncoMsg"></p><button class="lncoGo">Lanjut bayar '+rp(it[2])+'</button><a class="lncoAlt" href="'+href+'" target="_blank" rel="noopener">atau beli lewat Lynk.id</a>');
var E=bg.querySelector("#lncoE"),N=bg.querySelector("#lncoN"),B=bg.querySelector(".lncoGo"),M=bg.querySelector(".lncoMsg");
try{E.value=localStorage.getItem("ln_co_email")||""}catch(e){}
loadSnap().catch(function(){});
B.onclick=function(){var em=E.value.trim().toLowerCase();M.className="lncoMsg";M.textContent="";
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){M.className="lncoMsg lncoErr";M.textContent="Email-nya belum benar, coba cek lagi ya.";E.focus();return}
 try{localStorage.setItem("ln_co_email",em)}catch(e){}
 B.disabled=true;B.textContent="Menyiapkan pembayaran…";
 Promise.all([loadSnap(),fetch(LNCO.fn,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({item:it[0],email:em,name:N.value.trim(),page:page})}).then(function(r){return r.json()})])
 .then(function(a){var j=a[1];if(!j.token)throw 0;close();
  window.snap.pay(j.token,{onSuccess:function(){try{fbq("track","Purchase",{value:it[2],currency:"IDR",content_ids:[it[0]]})}catch(e){}done(it,em,false)},
   onPending:function(){done(it,em,true)},onError:function(){open(it,href);var m=document.querySelector(".lncoMsg");if(m){m.className="lncoMsg lncoErr";m.textContent="Pembayaran gagal. Coba lagi atau pilih metode lain ya."}},onClose:function(){}})})
 .catch(function(){B.disabled=false;B.textContent="Lanjut bayar "+rp(it[2]);M.className="lncoMsg lncoErr";M.textContent="Maaf, pembayaran belum bisa dibuka. Coba lagi, atau beli lewat Lynk.id di bawah."})};
setTimeout(function(){if(!E.value)E.focus()},250)}
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href*="lynk.id/littlesnoor/"]');if(!a||aff())return;
 var code=(a.getAttribute("href").split("lynk.id/littlesnoor/")[1]||"").split(/[?#\/]/)[0],it=MAP[code];if(!it)return;
 e.preventDefault();open(it,a.getAttribute("href"))},false);
})();
