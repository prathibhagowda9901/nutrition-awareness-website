(function(){
  var lang="en";
  try{lang=localStorage.getItem("lang")||"en";}catch(e){}
  var btn=document.getElementById("lang");
  function apply(l){
    lang=l;
    document.documentElement.lang=l;
    document.querySelectorAll("[data-en]").forEach(function(el){
      var t=el.getAttribute("data-"+l);
      if(t){ if(el.namespaceURI==="http://www.w3.org/2000/svg"){el.textContent=t;} else {el.textContent=t;} }
    });
    if(btn){btn.textContent=l==="en"?"ಕನ್ನಡ":"English";}
    try{localStorage.setItem("lang",l);}catch(e){}
    renderDynamic();
    showPlate(currentSeg);
  }
  if(btn){btn.addEventListener("click",function(){apply(lang==="en"?"kn":"en");});}

  /* ---- interactive plate ---- */
  var PLATE={
    veg:{en:"Vegetables and fruit: half your plate. Eat a mix of colours through the week for fibre, vitamins and minerals.",
         kn:"ತರಕಾರಿ ಮತ್ತು ಹಣ್ಣುಗಳು: ತಟ್ಟೆಯ ಅರ್ಧ ಭಾಗ. ನಾರಿನಂಶ, ಜೀವಸತ್ವ ಮತ್ತು ಖನಿಜಗಳಿಗಾಗಿ ವಾರವಿಡೀ ವಿವಿಧ ಬಣ್ಣಗಳನ್ನು ತಿನ್ನಿ."},
    grain:{en:"Whole grains: a quarter of your plate. Ragi, jowar, brown rice and whole wheat give energy and fibre.",
         kn:"ಪೂರ್ಣ ಧಾನ್ಯಗಳು: ತಟ್ಟೆಯ ಕಾಲು ಭಾಗ. ರಾಗಿ, ಜೋಳ, ಕಂದು ಅಕ್ಕಿ ಮತ್ತು ಗೋಧಿ ಶಕ್ತಿ ಹಾಗೂ ನಾರಿನಂಶ ನೀಡುತ್ತವೆ."},
    protein:{en:"Dal, pulses and other protein: a quarter of your plate. Dal, beans, eggs, paneer, fish or chicken help your body grow and repair.",
         kn:"ಬೇಳೆ, ಕಾಳು ಮತ್ತು ಇತರ ಪ್ರೋಟೀನ್: ತಟ್ಟೆಯ ಕಾಲು ಭಾಗ. ಬೇಳೆ, ಬೀನ್ಸ್, ಮೊಟ್ಟೆ, ಪನೀರ್, ಮೀನು ಅಥವಾ ಕೋಳಿ ದೇಹದ ಬೆಳವಣಿಗೆ ಮತ್ತು ದುರಸ್ತಿಗೆ ನೆರವಾಗುತ್ತವೆ."}
  };
  var currentSeg=null;
  function showPlate(k){
    var box=document.getElementById("plate-info"); if(!box||!k) return;
    box.removeAttribute("data-en"); box.removeAttribute("data-kn");
    box.textContent=PLATE[k][lang];
    document.querySelectorAll(".seg").forEach(function(s){s.classList.toggle("on",s.getAttribute("data-seg")===k);});
  }
  document.querySelectorAll(".seg").forEach(function(s){
    function pick(){currentSeg=s.getAttribute("data-seg");showPlate(currentSeg);}
    s.addEventListener("click",pick);
    s.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();pick();}});
  });

  /* ---- forms and videos ---- */
  var MSG={
    survey:{en:"The survey link has not been added yet. Please check back soon.",kn:"ಸಮೀಕ್ಷೆಯ ಲಿಂಕ್ ಇನ್ನೂ ಸೇರಿಸಿಲ್ಲ. ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ನೋಡಿ."},
    feedback:{en:"The feedback form has not been added yet. Please check back soon.",kn:"ಅಭಿಪ್ರಾಯ ಫಾರ್ಮ್ ಇನ್ನೂ ಸೇರಿಸಿಲ್ಲ. ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ನೋಡಿ."},
    soon:{en:"Video coming soon",kn:"ವಿಡಿಯೋ ಶೀಘ್ರದಲ್ಲಿ"}
  };
  function formInto(id,url,key,title){
    var box=document.getElementById(id); if(!box) return;
    if(url){ if(!box.firstChild){var f=document.createElement("iframe");f.src=url;f.title=title;f.loading="lazy";box.appendChild(f);} }
    else { box.innerHTML='<p class="notice"></p>'; box.firstChild.textContent=MSG[key][lang]; }
  }
  function renderDynamic(){
    if(typeof SURVEY_FORM_URL!=="undefined"){
      formInto("survey-box",SURVEY_FORM_URL,"survey","Survey");
      formInto("feedback-box",FEEDBACK_FORM_URL,"feedback","Feedback");
    }
    var v=document.getElementById("videos");
    if(v&&typeof VIDEOS!=="undefined"){
      v.innerHTML="";
      VIDEOS.forEach(function(x){
        var c=document.createElement("div"); c.className="vcard";
        var h=document.createElement("h2"); h.textContent=lang==="kn"?x.title_kn:x.title_en; c.appendChild(h);
        var fr=document.createElement("div"); fr.className="frame";
        if(x.id){var i=document.createElement("iframe");i.src="https://www.youtube-nocookie.com/embed/"+encodeURIComponent(x.id);i.title=h.textContent;i.loading="lazy";i.allowFullscreen=true;fr.appendChild(i);}
        else{var d=document.createElement("div");d.textContent=MSG.soon[lang];fr.appendChild(d);}
        c.appendChild(fr); v.appendChild(c);
      });
    }
  }
  apply(lang);
})();
