/* Sign-in gate. Shell pages (body[data-gate]) ask for Google sign-in, then load the private topic.
   Reader pages (data-mode=reader, loaded inside the private topic) only add a Sign out link. */
(function(){
var C=window.SF_CONFIG,root=document.documentElement;
function lang(){return root.dataset.lang==="hi"?"hi":"en"}
function T(en,hi){return '<span class="lang-en">'+en+'</span><span class="lang-hi">'+hi+'</span>'}
function lib(cb){if(window.supabase)return cb();var s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";s.onload=function(){cb()};s.onerror=function(){cb(new Error("lib"))};document.head.appendChild(s)}
function client(){return window.supabase.createClient(C.url,C.key,{auth:{persistSession:true,detectSessionInUrl:true}})}
var me=document.currentScript,reader=me&&me.dataset.mode==="reader";
if(reader){
 var nav=document.querySelector(".bar nav");
 if(nav){var a=document.createElement("a");a.href="#";a.innerHTML=T("Sign out","साइन आउट");
  a.addEventListener("click",function(e){e.preventDefault();lib(function(err){if(err)return;client().auth.signOut().then(function(){location.reload()})})});
  nav.insertBefore(a,nav.querySelector(".themesw"));}
 return;
}
var body=document.body;if(!body||!body.hasAttribute("data-gate"))return;
var N=body.dataset.topic,msg=document.getElementById("gmsg"),btn=document.getElementById("gbtn");
function say(en,hi){msg.innerHTML=T(en,hi)}
function show(){btn.hidden=false;msg.innerHTML=""}
lib(function(err){
 if(err){say("Could not load the sign-in service. Check your connection and refresh.","साइन-इन सेवा लोड नहीं हुई। इंटरनेट जाँचिए और पेज रीफ़्रेश कीजिए।");return}
 var sb=client();
 sb.auth.getSession().then(function(r){
  var ses=r.data&&r.data.session;
  if(!ses){show();return}
  say("Opening the topic...","विषय खुल रहा है...");
  sb.storage.from(C.bucket).download("topic-"+N+".txt").then(function(d){
   if(d.error||!d.data){say("Signed in, but the topic could not be loaded. Please try again later.","साइन-इन हो गया, पर विषय लोड नहीं हुआ। थोड़ी देर बाद फिर कोशिश कीजिए।");return}
   d.data.text().then(function(h){document.open();document.write(h);document.close()});
  });
 });
 btn.addEventListener("click",function(){
  btn.disabled=true;
  sb.auth.signInWithOAuth({provider:"google",options:{redirectTo:location.origin+location.pathname}}).then(function(r){
   if(r.error){btn.disabled=false;say("Sign-in did not start. Please try again.","साइन-इन शुरू नहीं हुआ। फिर कोशिश कीजिए।")}
  });
 });
});
})();
