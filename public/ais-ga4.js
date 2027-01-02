(function () {
  if (window.top !== window || !['aisupports.cc','www.aisupports.cc'].includes(location.hostname) || window.aisGA) return;
  window.aisGA = true;
  window.dataLayer = window.dataLayer || [];
  function gtag(){ window.dataLayer.push(arguments); }
  gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  gtag('js',new Date());
  gtag('config','G-XWH859PWN6',{allow_google_signals:false,allow_ad_personalization_signals:false,allow_enhanced_conversions:false,...(location.hash.startsWith('#diag_')?{page_location:location.href.split('#')[0]}:{})});
  window.addEventListener('ais:success', function(e) {
    if (['ja_contact','en_contact','meo_contact','url_diagnosis'].includes(e.detail)) {
      gtag('event', e.detail === 'url_diagnosis' ? 'diagnosis_complete' : 'generate_lead', {form_name:e.detail,send_to:'G-XWH859PWN6'});
    }
  });
  window.addEventListener('ais:proposal',function(e){
    if(['proposal_copy_click','proposal_copy_success','engineer_request'].includes(e.detail))
      gtag('event',e.detail,{send_to:'G-XWH859PWN6'});
  });
  // 選択式診断は利用回数だけを数える。回答・判定結果は送らない。
  window.addEventListener('ais:check',function(e){
    if(['diag_start','diag_complete','diag_skip_to_url','diag_copy_summary','diag_copy_share_link','diag_to_url_section','diag_to_contact','diag_to_remokita','diag_to_service','diag_to_magazine'].includes(e.detail))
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