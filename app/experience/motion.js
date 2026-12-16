export function mountExperience(root) {
const EN=root.lang==='en'
const disposers=[]
const watch=(observer,el)=>{observer.observe(el);disposers.push(()=>observer.disconnect())}
const cases=(EN ? [["UI", "A button label", "“Get started” on the first screen of a scheduling tool.", "無料で始める", "If the first step is free, say so. Otherwise, use はじめる to avoid promising a free plan."], ["Website", "A landing page headline", "“Supercharge your workflow” for a tool that automates weekly reports.", "週次レポートを自動で作成", "Name the task a Japanese buyer can automate, so the benefit is clear at a glance."], ["Support", "A help article", "“Please reach out to us if you encounter any issues.”", "お困りの際はお問い合わせください。", "A short, polite invitation works well beside a support link."], ["Review", "A native language check", "A translated save button reads 保存することを実行します.", "保存", "Use a familiar two-character command. Check the same term in menus and confirmation messages."], ["Social", "A post for X", "A browser extension turns open tabs into a list of links.", "開きすぎたタブ、まとめて共有しませんか？", "Open with a familiar frustration, then show the feature in a short Japanese demo."], ["Launch", "A video introduction", "A meeting assistant creates a task list after each call.", "会議が終わると、担当者別のタスク一覧が完成。", "Start the Japanese video with the result, then show how to review the list."]] : [["建設", "外壁塗装の概算見積もり", "LINEで「120㎡だといくら？」と受信。仮の単価は1㎡あたり3,000円。", "概算 36万円（税別）", "返信案「120㎡なら概算で36万円です。現地確認後に正式なお見積もりをお送りします。」"], ["小売", "売上と粗利を見比べる", "売上は青果120万円、精肉85万円、惣菜45万円。粗利は順に24万、17万、18万円。", "惣菜の粗利率は40%", "青果・精肉は各20%。売上が最も小さい惣菜が、粗利額では精肉を1万円上回ります。"], ["製造", "不良の多い工程を探す", "検査記録では切削500件中5件、研磨400件中16件、組立300件中6件が不良。", "優先確認は研磨工程", "不良率は研磨4%、組立2%、切削1%。まず研磨の記録を設備別に確認しましょう。"], ["宿泊", "海外のお客様に返信する", "「Is there a shuttle from the station?」駅発の送迎は15時と17時の予約制。", "英語の返信案", "Our shuttle leaves the station at 3 pm and 5 pm. Which time would you like to reserve?"], ["物流", "出荷前に数量を照合", "注文数と準備数は、商品Aが12点と12点、Bが24点と20点、Cが16点と16点。", "商品Bが4点不足", "商品A・Cは一致。商品Bを4点追加してから、梱包前に再確認してください。"], ["農業", "音声メモを日誌にする", "「北の畑で朝7時から9時までじゃがいもを18箱収穫。明日は東の畑の草取り」", "収穫 18箱 ／ 作業 2時間", "今日　北の畑・じゃがいも収穫<br>明日　東の畑・除草"]])
const slider=root.querySelector('#samples'),panel=slider?.querySelector('.demo'),dots=slider?.querySelector('.picks'),toggle=slider?.querySelector('#toggle')
let tick
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
let current=0,auto=!reduce,visible=false,touch
if(slider){
dots.replaceChildren(...cases.map(([label],i)=>{const b=document.createElement('button');b.textContent=label;b.onclick=()=>manual(i);return b}))
slider.querySelectorAll('[data-move]').forEach(b=>b.onclick=()=>manual(current+Number(b.dataset.move)))
function schedule(){
 clearTimeout(tick)
 toggle.textContent=auto?'Ⅱ':'▶'
 toggle.setAttribute('aria-label',auto?(EN?'Pause samples':'事例を一時停止'):(EN?'Play samples':'事例を自動再生'))
 panel.classList.remove('counting')
 if(auto&&visible&&!document.hidden){void panel.offsetWidth;panel.classList.add('counting');tick=setTimeout(()=>show(current+1),8500)}
}
function show(n){
 const dir=n<current?-1:1
 current=(n+cases.length)%cases.length
 dots.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===current))
 slider.querySelector('output').textContent='0'+(current+1)+' / 06'
 const [type,title,source,result,detail]=cases[current]
 panel.innerHTML='<div><small>SAMPLE DATA　/　'+type+'</small><h3>'+title+'</h3><p>'+source+'</p></div><article><small>'+(EN?'FOR JAPAN':'AIの提案')+'</small><strong>'+result+'</strong><p>'+detail+'</p></article>'
 if(!reduce)panel.animate([{transform:'translateX('+dir*7+'%)',opacity:.25},{transform:'none',opacity:1}],440)
 schedule()
}
function manual(n){auto=false;show(n)}
toggle.onclick=()=>{auto=!auto;schedule()}
slider.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();manual(current+(e.key==='ArrowRight'?1:-1))}}
panel.ontouchstart=e=>touch=e.touches[0]
panel.ontouchend=e=>{if(!touch)return;const dx=touch.clientX-e.changedTouches[0].clientX,dy=touch.clientY-e.changedTouches[0].clientY;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.35)manual(current+Math.sign(dx));touch=null}
watch(new IntersectionObserver(([e])=>{visible=e.isIntersecting;schedule()},{threshold:.25}),panel)
document.addEventListener('visibilitychange',schedule)
show(0)
}
const scenes=(EN ? [
['01 / LOCALIZATION','An app that feels<br>made for Japan.','We translate menus, onboarding and error messages from your language into Japanese, checking each line in context.'],
['02 / COMMERCE','Make buying<br>feel familiar.','We adapt product descriptions, checkout instructions and support copy to the way customers in Japan shop.'],
['03 / NATIVE REVIEW','Clear instructions.<br>Even on the go.','A native Japanese reviewer checks technical terms, tone and button labels against your product screens.'],
['04 / SOCIAL MEDIA','Meet your first<br>Japanese users.','We write and share Japanese social posts that show your product in action, with examples that fit local audiences.']] : [
['08:30　OFFICE','現場に入って、<br>仕組みまで作る。','無料点検で見えた課題を起点に、<br>業務フローを現場に合わせて構築します。'],
['10:00　RETAIL','集計を任せて、<br>売場に立つ。','AIが昨日の売上と粗利の変化を整理。<br>店長は、今日の売場づくりに集中できます。'],
['13:30　CONSTRUCTION','現場にいても、<br>見積もりは進む。','AIが依頼内容を読み取り、概算を下書き。<br>担当者は現場で確認し、お客様に返答できます。'],
['16:00　TEAM','記録はAIに。<br>対話は、人に。','会議の内容から、決定事項と次の担当をAIが整理。<br>顔を上げて、仲間のアイデアに耳を傾けられます。'],
['09:00　MANUFACTURING','検査記録から、<br>不良の傾向を。','AIが工程別に不良の種類と件数を集計。<br>品質担当者は、増加した工程から原因を調べられます。'],
['15:00　HOSPITALITY','言葉の壁を越えて、<br>お迎えを。','AIが海外からの問い合わせを翻訳し、返信を下書き。<br>スタッフは送迎時刻や予約内容を確認して送信できます。'],
['11:00　LOGISTICS','出荷の前に、<br>差異を見つける。','AIが注文書と出荷リストを照合。<br>品番や数量が合わない行から、優先して確認できます。'],
['06:00　AGRICULTURE','畑で話すだけで、<br>作業日誌に。','AIが音声メモを畑ごとに整理し、作業日誌を作成。<br>帰ってからの転記を減らし、翌日の準備に移れます。']])
const q=x=>root.querySelector(x),tabs=[...root.querySelectorAll('.tabs button')],photos=root.querySelectorAll('.photo')
let index=0,timer,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches
if(tabs.length&&photos.length&&q('#worktitle')){
function render(i){
index=i;root.classList.toggle("paused",!playing)
photos.forEach((p,j)=>{p.classList.toggle('active',i===j);tabs[j].setAttribute('aria-pressed',i===j)})
let [label,title,copy]=scenes[i]
q('#clock').textContent=(EN?'':'AI活用例　/　')+label;q('#worktitle').innerHTML=title;q('#copy').innerHTML=copy
if(playing)q('.story').animate([{opacity:.25,transform:'translateY(12px)'},{opacity:1,transform:'none'}],600)
clearTimeout(timer)
q('#pause').textContent=playing?'Ⅱ':'▶'
q('#pause').ariaLabel=EN?(playing?'Pause slides':'Play slides'):(playing?'自動切替を停止':'自動切替を開始')
if(playing)timer=setTimeout(()=>render((index+1)%scenes.length),5800)}
tabs.forEach((b,i)=>b.onclick=()=>render(i))
q('#pause').onclick=()=>{playing=!playing;render(index)}
render(0)
}
if(EN){
q('#brief').onsubmit=async e=>{
e.preventDefault()
const f=e.currentTarget,btn=f.querySelector('button'),status=q('#response')
if(btn.disabled)return
btn.disabled=true
status.textContent='Sending…'
try{
 const body=new FormData(f)
 body.set('_subject','Japan localization inquiry')
 const res=await fetch('https://formspree.io/f/mqegppnz',{method:'POST',headers:{Accept:'application/json'},body})
 if(!res.ok)throw Error()
 f.reset()
 window.dispatchEvent(new CustomEvent('ais:success',{detail:'en_contact'}));
 status.textContent='Thank you. Your inquiry has been submitted.'
}catch{status.textContent='Unable to send your inquiry. Please try again.'}
finally{btn.disabled=false}
}

}else if(q('#draftForm')){
const form=q('#draftForm'),send=form.querySelector('button'),msg=q('#msg'),fields=q('#fields')
const contact=q('#proposalContact'),ask=q('#requestEngineer'),status=q('#requestResult')
let proposalId=''
const track=name=>window.dispatchEvent(new CustomEvent('ais:proposal',{detail:name}))
form.onsubmit=async e=>{
 e.preventDefault()
 if(send.disabled)return
 const url=new URL(form.querySelector('input').value)
 if(!/^https?:$/.test(url.protocol)||url.username||url.password){msg.textContent='公開サイトのURLを入力してください。';return}
 send.disabled=true;send.textContent='生成中…';q('.lab').classList.add('busy')
 q('#error').hidden=q('#out').hidden=true;msg.textContent='企業ページをもとに業務改善案を作成しています…'
 try{
 const res=await fetch('/api/ais-draft',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({url:url.href,saveDraft:true})})
 if(!res.ok)throw Error()
 const d=await res.json()
 proposalId=d.id
 contact.value='';contact.disabled=false;ask.disabled=false;ask.textContent='AIエンジニアに依頼する';status.textContent=''
 fields.replaceChildren()
 for(const [key,name,rows] of [['targetWorkflow','提案テーマ',2],['rawProblem','想定される課題',4],['currentProcess','現在の業務フロー（推定）',4],['desiredOutcome','改善の方向性',4]]){
 let l=document.createElement('label'),t=document.createElement('textarea')
 l.textContent=name;t.value=d[key]||'';t.rows=rows;l.append(t);fields.append(l)}
 window.dispatchEvent(new CustomEvent('ais:success',{detail:'url_diagnosis'}));
 msg.textContent='提案の下書きができました。';q('#out').hidden=false;q('#copyDraft').textContent='提案をコピー';msg.scrollIntoView({block:'start'})
 }catch{msg.textContent='生成できませんでした。公開URLを確認して再度お試しください。';q('#error').hidden=false}
 finally{send.disabled=false;send.textContent='提案を作る　→';q('.lab').classList.remove('busy')}
}
ask.onclick=async()=>{
 if(!proposalId||ask.disabled||send.disabled)return
 const items=[...fields.querySelectorAll('textarea')]
 const values=items.map(el=>el.value.trim())
 if(!values.some(Boolean)||values.some(v=>v.length>8000)){status.textContent='提案内容を入力し、各欄を8,000文字以内にしてください。';return}
 ask.disabled=send.disabled=contact.disabled=true
 items.forEach(el=>el.readOnly=true)
 status.textContent='依頼を送信中です…'
 try{
 const response=await fetch('/api/ais-draft',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'request',id:proposalId,contact:contact.value.trim(),values})})
 const result=await response.json().catch(()=>({}))
 if(!response.ok||!result.ok){
 status.textContent=response.status===409?'この提案は別の内容で受付済みです。':'送信を確認できませんでした。同じ内容で再試行してください。'
 ask.disabled=false;return
 }
 ask.textContent='依頼済み'
 status.textContent='依頼を受け付けました。受付番号 '+proposalId.slice(0,8)+(contact.value.trim()?'':'（連絡先未入力のため返信はありません）')
 if(result.pending)status.textContent+=' 担当者へのメール通知は保留中です。再送は不要です。'
 track('engineer_request')
 }catch{status.textContent='通信状況をご確認のうえ再試行してください。';ask.disabled=false}
 finally{send.disabled=false;if(!ask.disabled){contact.disabled=false;items.forEach(el=>el.readOnly=false)}}
}
q('#copyDraft').onclick=async function(){track('proposal_copy_click');try{await navigator.clipboard.writeText([...fields.children].map(l=>l.firstChild.data+'\n'+l.lastChild.value).join('\n\n'));this.textContent='コピーしました';track('proposal_copy_success')}catch{this.textContent='各欄から手動でコピーしてください'}}

}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('reveal');observer.unobserve(e.target)}}))
root.querySelectorAll('.lab,.service,#demo h2,#contact h2').forEach(el=>observer.observe(el))

;(()=>{
const stage=q('#evolution'),canvas=q('#light'),ctx=canvas.getContext('2d'),buttons=[...stage.querySelectorAll('button')],hold=buttons.pop()
const {cos,sin,PI,sqrt,min,max}=Math,TAU=PI*2
let seed=871,rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
const particles=Array.from({length:14500},(_,i)=>({u:rnd(),v:rnd(),j:rnd()-.5,r:rnd(),a:rnd()*TAU,s:i%2?1:-1}))
const palette=['#36b8ff','#5483ff','#83f8ff','#efffff','#aa80ff','#ffac63','#ffdd93']
const sprites=palette.map(color=>{
 let c=document.createElement('canvas');c.width=c.height=48
 let g=c.getContext('2d'),f=g.createRadialGradient(24,24,0,24,24,24)
 for(const [p,a] of [[0,'ff'],[.09,'ef'],[.17,'63'],[.4,'19'],[1,'00']])f.addColorStop(p,color+a)
 g.fillStyle=f;g.fillRect(0,0,48,48);return c
})
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
let w,h,X,Y,R,dpr,small,time=0,active=false,paused=reduced,raf,last=0,mx=0,my=0,px=0,py=0
const smooth=x=>{x=min(1,max(0,x));return x*x*(3-2*x)}
function resize(){
 w=stage.clientWidth;h=stage.clientHeight;small=w<=850
 dpr=min(devicePixelRatio,1.65);canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)
 X=w*(small?.5:.722);Y=small?(q('.intro').offsetTop+q('.intro').offsetHeight+h-100)/2:h*.48
 R=small?min(w*.41,(h-100-Y)*.92):min(w*.226,h*.365)
 draw()
}
function draw(){
 let t=time,phase=Math.floor(t/5)%3,b=t%5
 const blend=smooth((b-3.24)/1.76),burst=sin(PI*blend)
 px+=(mx-px)*.07;py+=(my-py)*.07
 buttons.forEach((btn,i)=>{btn.setAttribute('aria-pressed',i===phase);btn.style.setProperty('--progress',b*20+'%')})
 ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation='lighter'
 let yaw=.35*sin(t*.7)+px*.5,pitch=.27*cos(.81*t)+py*.43
 let cy=cos(yaw),sy=sin(yaw),cp=cos(pitch),sp=sin(pitch)
 const N=small?6700:14500
 for(let i=0;i<N;i++){
 const {u,v,j,r,a,s}=particles[i]
 if(i<420){
 ctx.globalAlpha=.16+.2*r;ctx.drawImage(sprites[i%5],(w*u+t*6*r)%w,h*v+6*sin(t+a),4+10*r,4+10*r);continue}
 let x=0,y=0,z=0
 for(let k=0;k<2;k++){
 const m=k?blend:1-blend;if(!m)continue
 const type=(phase+k)%3
 if(type===0){
 const p=u*TAU+t*.36,l=v*TAU+t*.35
 const rad=.72+.235*cos(3*p+l)+.12*sin(2*p-t)+j*.048
 x+=m*rad*cos(p);y+=m*(rad*sin(p)+.19*sin(2*p+l));z+=m*(.34*sin(3*p+l)+.21*cos(p*2))
 }else if(type===1){
 const p=9.6*u-1.9*t,rad=(i%7===0?j*2:s)*(.39+.07*cos(v*TAU))
 x+=m*((u-.5)*2.16+.055*j);y+=m*(rad*cos(p)+.06*sin(a)-.59*(u-.5));z+=m*rad*sin(p)
 }else{
 const f=Math.pow(u,.7),feather=Math.floor(v*22)/22,flap=sin(2.6*t-f*1.6)
 const d=.1+.95*f*(1-.39*feather)
 x+=m*s*d;y+=m*(.18-.8*f+.62*feather*(1-f*.48)+.26*f*flap+.018*j);z+=m*(.53*f*cos(2.6*t-f*1.6)+.16*sin(a)*v)
 if(i%9===0){x+=m*(s*.06*j-s*d);y+=m*((u-.5)*1.08-.18+.8*f-.62*feather*(1-f*.48)-.26*f*flap)}
 }
 }
 const spray=burst*(.055+r*r*r*.69)
 x+=spray*cos(a);y+=spray*sin(a);z+=spray*j
 let xx=x*cy-z*sy,zz=x*sy+z*cy,yy=y*cp-zz*sp;zz=zz*cp+y*sp
 const scale=3/(3-zz),dx=X+R*xx*scale,dy=Y+R*yy*scale
 let size=(i%41===0?22:5+6*r)*scale*(small?.75:1)
 const color=(v>.8?5+i%2:(i%19===0?3:Math.abs(Math.floor(2.2*u+1.5*sin(t*.5+a*.12)))%5))
 ctx.globalAlpha=min(1,(.25+.53*r)*scale)
 ctx.drawImage(sprites[color],dx-size/2,dy-size/2,size,size)
 }
 ctx.globalAlpha=1
}
function loop(now){if(now-last>32){time+=last?min(.08,(now-last)/1000):0;last=now;draw()}raf=requestAnimationFrame(loop)}
function sync(){cancelAnimationFrame(raf);last=0;hold.textContent=paused?'▶':'Ⅱ';hold.setAttribute('aria-label',EN?(paused?'Play animation':'Pause animation'):(paused?'演出を再生':'演出を停止'));if(active&&!paused)raf=requestAnimationFrame(loop)}
buttons.forEach((btn,i)=>btn.onclick=()=>{time=5*i;draw()})
hold.onclick=()=>{paused=!paused;sync()}
stage.onpointermove=e=>{const box=stage.getBoundingClientRect();mx=(e.clientX-box.left)/w-.5;my=(e.clientY-box.top)/h-.5}
stage.onpointerleave=()=>{mx=my=0}
watch(new ResizeObserver(resize),stage)
watch(new IntersectionObserver(([e])=>{active=e.isIntersecting;sync()}),stage)
disposers.push(()=>{active=false;cancelAnimationFrame(raf)})
resize();sync()
})()

return ()=>{clearTimeout(timer);clearTimeout(tick);document.removeEventListener('visibilitychange',schedule);observer.disconnect();disposers.forEach(fn=>fn())}
}
