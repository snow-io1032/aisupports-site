(function () {
  if (window.top !== window || !['aisupports.cc','www.aisupports.cc'].includes(location.hostname) || window.aisGA) return;
  window.aisGA = true;
  window.dataLayer = window.dataLayer || [];
  function gtag(){ window.dataLayer.push(arguments); }
  gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  gtag('js',new Date());
  gtag('config','G-XWH859PWN6',{allow_google_signals:false,allow_ad_personalization_signals:false,allow_enhanced_conversions:false});
  window.addEventListener('ais:success', function(e) {
    if (['ja_contact','en_contact','meo_contact','url_diagnosis'].includes(e.detail)) {
      gtag('event', e.detail === 'url_diagnosis' ? 'diagnosis_complete' : 'generate_lead', {form_name:e.detail,send_to:'G-XWH859PWN6'});
    }
  });
  window.addEventListener('ais:proposal',function(e){
    if(['proposal_copy_click','proposal_copy_success','engineer_request'].includes(e.detail))
      gtag('event',e.detail,{send_to:'G-XWH859PWN6'});
  });
  try {
    var source=new URL(location.href).searchParams.get('utm_source') || (document.referrer && new URL(document.referrer).hostname);
    if(source && /^(chatgpt\.com|chat\.openai\.com|gemini\.google\.com|(?:www\.)?perplexity\.ai|copilot\.microsoft\.com|claude\.ai)$/i.test(source))
      gtag('event','ai_referral',{source_platform:source.toLowerCase()});
  } catch {}
  var script=document.createElement('script');
  script.async=true;
  script.src='https://www.googletagmanager.com/gtag/js?id=G-XWH859PWN6';
  document.head.appendChild(script);
})();