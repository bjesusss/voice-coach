(function(){
var K='rvc3';
function load(){try{return JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){return{}}}
function pad(n){return String(n).padStart(2,'0')}
function decorate(){
var cal=document.getElementById('cal'),title=document.getElementById('cTitle');if(!cal||!title)return;
var m=title.textContent.match(/(\d+)년\s*(\d+)월/);if(!m)return;
var y=m[1],mo=pad(m[2]),S=load(),goal=S.goal||20,cnt={};
(S.sessions||[]).forEach(function(s){cnt[s.d]=(cnt[s.d]||0)+1});
obs.disconnect();
cal.querySelectorAll('.d:not(.e)').forEach(function(el){
var f=el.querySelector('.dn');var d=parseInt(f?f.textContent:el.childNodes[0]&&el.childNodes[0].textContent,10);if(!d)return;
var n=cnt[y+'-'+mo+'-'+pad(d)]||0;
el.style.setProperty('--p',Math.min(1,n/goal));
el.classList.toggle('has',n>0);
el.innerHTML='<span class="dn">'+d+'</span>'+(n?'<span class="dc">'+n+'회</span>':'');
});
obs.observe(cal,{childList:true});
}
var obs=new MutationObserver(decorate);
function goalBar(){
var g=document.querySelector('.goal');if(!g||document.getElementById('goalQuick'))return;
var w=document.createElement('div');w.id='goalQuick';w.className='seg';
w.innerHTML='<button data-q="10">10회</button><button data-q="15">15회</button><button data-q="20">20회</button>';
g.parentNode.insertBefore(w,g);
function paint(){var goal=load().goal||20;w.querySelectorAll('button').forEach(function(b){b.classList.toggle('on',+b.dataset.q===goal)})}
w.addEventListener('click',function(e){var b=e.target.closest('[data-q]');if(!b)return;var t=document.querySelector('#goalSeg [data-g="'+b.dataset.q+'"]');if(t)t.click();paint();decorate()});
paint();
}
function todayKey(){var d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function todayReset(){
var row=document.getElementById('rstRow');if(!row||document.getElementById('todayRst'))return;
var b=document.createElement('button');b.className='btn ghost';b.id='todayRst';b.textContent='오늘 기록 초기화';
row.insertBefore(b,row.firstChild);
var ask=document.createElement('div');ask.className='btns';ask.hidden=true;
ask.innerHTML='<span style="align-self:center;font-size:14px;color:var(--bad)">오늘 낭독 기록과 달력의 오늘 칸을 지울까요?</span><button class="btn warn" id="tYes">지우기</button><button class="btn ghost" id="tNo">취소</button>';
row.parentNode.insertBefore(ask,row.nextSibling);
b.onclick=function(){ask.hidden=false;row.hidden=true};
ask.querySelector('#tNo').onclick=function(){ask.hidden=true;row.hidden=false};
ask.querySelector('#tYes').onclick=function(){var S=load(),k=todayKey();S.sessions=(S.sessions||[]).filter(function(x){return x.d!==k});try{localStorage.setItem(K,JSON.stringify(S));sessionStorage.setItem('rvcTab','log')}catch(e){}location.reload()};
var g=document.querySelector('.goal');
if(g&&!document.getElementById('todayRst2')){var l=document.createElement('button');l.id='todayRst2';l.textContent='오늘 기록 초기화';l.style.cssText='font-size:13px;font-weight:600;color:var(--bad);white-space:nowrap';g.appendChild(l);
l.onclick=function(){var t=document.querySelector('.tabs [data-v="log"]');if(t)t.click();b.click();ask.scrollIntoView({block:'center'})}}
try{if(sessionStorage.getItem('rvcTab')==='log'){sessionStorage.removeItem('rvcTab');var t=document.querySelector('.tabs [data-v="log"]');if(t)t.click()}}catch(e){}
}
var RULES=[
[/\b(he|she|it|this|that|everyone|everybody|nobody|someone|each) (don't|dont|do not)\b/,'[수일치] 3인칭 단수 주어에는 don\'t가 아니라 doesn\'t를 씁니다.'],
[/\b(people|children|police) (is|was|has)\b/,'[수일치] people·children·police는 복수 취급합니다 → are / were / have.'],
[/\b(informations|advices|furnitures|equipments|knowledges|researches|homeworks|evidences|feedbacks|luggages|traffics|vocabularies)\b/,'[불가산 명사] information·advice·research·knowledge 같은 단어는 -s를 붙이지 않습니다. IELTS에서 자주 감점되는 실수입니다.'],
[/\b(discuss|mention|emphasi[sz]e|marry|reach|approach|contact|attend) (about|on|with|to)\b/,'[동사 + 전치사] discuss·mention·emphasise·marry·reach·approach·contact는 전치사 없이 바로 목적어를 씁니다 (discuss the issue).'],
[/\bexplain (me|us|him|her|them)\b/,'[동사 패턴] explain 뒤에 사람을 바로 쓰지 않습니다 → explain it to me.'],
[/\b(i|we|they|you) (am|are|'m|'re) agree\b|\bam agree\b/,'[동사] agree는 동사입니다 → I agree (be동사 없이).'],
[/\b(can|could|will|would|should|must|may|might) to \w+/,'[조동사] 조동사 뒤에는 to 없이 동사원형이 옵니다 (must go).'],
[/\bmore (better|worse|bigger|easier|happier|faster|larger|smaller|higher|lower|cheaper|older|younger)\b/,'[비교급] 이중 비교입니다 → more를 빼세요 (better, bigger).'],
[/\bthe most \w+est\b|\bmost (best|biggest|easiest)\b/,'[최상급] 이중 최상급입니다 → the best / the biggest.'],
[/\bmuch (people|students|cars|books|problems|things|friends|countries|jobs|ideas)\b/,'[수량 표현] 셀 수 있는 복수 명사 앞에는 much가 아니라 many를 씁니다.'],
[/\bless (people|students|cars|books|problems|things|friends|jobs|mistakes)\b/,'[수량 표현] 셀 수 있는 명사에는 less가 아니라 fewer를 씁니다.'],
[/\bone of (the|my|our|his|her|their) (\w+ )?(person|student|thing|problem|reason|country|city|friend|place|book|way|factor|issue|example)\b/,'[수일치] one of the 뒤에는 복수 명사가 옵니다 (one of the reasons).'],
[/\bthere (is|was|'s) (many|several|a lot of|lots of|two|three|four|some \w+s\b)/,'[수일치] 뒤에 복수 명사가 오면 there are / there were를 씁니다.'],
[/\bthe number of \w+ (are|were)\b/,'[수일치] the number of ~는 단수 취급 → is / was.'],
[/\ba number of \w+ (is|was)\b/,'[수일치] a number of ~는 복수 취급 → are / were.'],
[/\b(look forward to|looking forward to|be used to|am used to|is used to|object to|when it comes to) (?!\w+ing\b)(\w+)\b/,'[동명사] 이 표현의 to는 전치사라서 뒤에 -ing가 옵니다 (look forward to meeting).'],
[/\b(enjoy|enjoyed|avoid|finish|finished|consider|suggest|mind|keep|practise|practice|recommend|deny|admit|miss|quit) to \w+/,'[동명사] enjoy·avoid·finish·consider·suggest·mind·keep 뒤에는 to부정사가 아니라 -ing를 씁니다.'],
[/\b(want|wanted|decide|decided|plan|planned|hope|hoped|expect|refuse|refused|would like|manage|managed) (\w+ing)\b/,'[to부정사] want·decide·plan·hope·expect·refuse 뒤에는 to + 동사원형을 씁니다.'],
[/\bdespite of\b/,'[전치사] despite 뒤에는 of를 쓰지 않습니다 → despite the rain (또는 in spite of).'],
[/\b(in|on) the other side\b|\bin the other hand\b/,'[연결어] on the other hand가 맞는 표현입니다.'],
[/\baccording to me\b/,'[표현] according to me는 어색합니다 → In my opinion / From my perspective.'],
[/\bif [^,.]*\bwill\b/,'[조건문] if 절(조건)에는 will을 쓰지 않습니다 → If it rains, I will stay home.'],
[/\b(i am|i'm|he is|he's|she is|she's|my \w+ is) (student|teacher|doctor|nurse|engineer|lawyer|designer|developer|manager|worker)\b/,'[관사] 직업 앞에는 a/an이 필요합니다 → I am a student.'],
[/\bmost of (people|students|children|countries|things)\b/,'[수량 표현] most people 또는 most of the people로 씁니다.'],
[/\balthough\b[^.]*\bbut\b/,'[접속사] although와 but을 한 문장에 같이 쓰지 않습니다. 둘 중 하나만 쓰세요.'],
[/\bbecause\b[^.]*,? so\b/,'[접속사] because와 so를 한 문장에 같이 쓰지 않습니다.'],
[/\b(don't|doesn't|didn't|can't|won't|never)\b[^.]*\b(nothing|nobody|no one|nowhere)\b/,'[부정] 이중 부정입니다 → I don\'t know anything.'],
[/\b(a|an) (information|advice|research|news|furniture|equipment|homework)\b/,'[관사] 불가산 명사 앞에는 a/an을 쓰지 않습니다 → a piece of advice.'],
[/\b(i|we|they|you) (was)\b/,'[수일치] we·they·you 뒤에는 were를 씁니다.'],
[/\b(he|she|it) (were)\b(?! to)/,'[수일치] he·she·it 뒤 과거 be동사는 was입니다 (가정법 제외).']
];
var PAST=/\b(yesterday|last (week|year|month|night|weekend|summer|winter)|\d+ (years|days|months) ago|ago|in (19|20)\d\d)\b/;
var PERF=/\b(since (19|20)\d\d|since i was|for \d+ years|for (many|several|a few) years)\b/;
function ieltsCheck(txt){
var t=' '+txt.toLowerCase().replace(/[’]/g,"'")+' ',out=[];
RULES.forEach(function(r){if(r[0].test(t))out.push(r[1])});
if(PAST.test(t)&&/\b(is|are|am|go|goes|have|has|do|does|live|lives|study|studies|work|works)\b/.test(t)&&!/\b(was|were|had|did)\b/.test(t))out.push('[시제] 과거 시점(yesterday, last ~, ago)이 있는데 현재형 동사가 쓰였습니다 → 과거형으로 바꾸세요.');
if(PERF.test(t)&&!/\b(have|has|had|'ve|'s been)\b/.test(t))out.push('[시제] since / for + 기간은 보통 현재완료(have + p.p.)와 씁니다 → I have lived here for 5 years.');
var and=(t.match(/\band\b/g)||[]).length;if(and>=3)out.push('[일관성] and를 '+and+'번 이어 썼습니다. 문장을 나누거나 however, moreover, as a result 같은 연결어를 쓰면 Coherence 점수가 올라갑니다.');
['very','good','bad','thing','things','nice','big'].forEach(function(w){var n=(t.match(new RegExp('\\b'+w+'\\b','g'))||[]).length;if(n>=2)out.push('[어휘] "'+w+'"를 '+n+'번 반복했습니다. '+({very:'extremely, highly, remarkably',good:'beneficial, valuable, impressive',bad:'harmful, detrimental, poor',thing:'aspect, factor, issue',things:'aspects, factors, issues',nice:'pleasant, appealing',big:'significant, substantial, considerable'})[w]+' 같은 표현으로 바꾸면 Lexical Resource 점수에 유리합니다.')});
return out;
}
function enhanceStruct(){
var box=document.getElementById('sOut');if(!box)return;
sobs.disconnect();
var all=[];
box.querySelectorAll('.st').forEach(function(st){
if(st.dataset.ie)return;st.dataset.ie='1';
var sent=[].map.call(st.querySelectorAll('.ck'),function(c){return c.firstChild?c.firstChild.textContent:''}).join(' ');
var have=[].map.call(st.querySelectorAll('.warn'),function(p){return p.textContent}).join('|');
var add=ieltsCheck(sent).filter(function(m){return have.indexOf(m)<0});
if(add.length){var ok=st.querySelector('p.muted');if(ok)ok.remove();add.forEach(function(m){var p=document.createElement('p');p.className='warn';p.textContent=m;st.appendChild(p)})}
all=all.concat([].map.call(st.querySelectorAll('.warn'),function(p){return p.textContent}));
});
var sum=document.getElementById('ieltsSum');
if(!sum){sum=document.createElement('div');sum.id='ieltsSum';box.parentNode.insertBefore(sum,box)}
var cnt={};all.forEach(function(m){var k=(m.match(/^\[([^\]]+)\]/)||[0,'구조'])[1];cnt[k]=(cnt[k]||0)+1});
var keys=Object.keys(cnt);
sum.innerHTML=keys.length?'<div style="background:var(--bads);border-radius:12px;padding:12px 14px;margin-bottom:12px"><b style="color:var(--bad)">IELTS 문법 체크 · 지적 '+all.length+'개</b><div style="font-size:14px;margin-top:4px">'+keys.map(function(k){return k+' '+cnt[k]}).join(' · ')+'</div></div>':'<div style="background:var(--oks);border-radius:12px;padding:12px 14px;margin-bottom:12px;color:var(--ok);font-weight:600">IELTS 문법 체크 · 눈에 띄는 오류가 없습니다</div>';
sobs.observe(box,{childList:true});
}
var sobs=new MutationObserver(enhanceStruct);
function recTips(){
var c=document.getElementById('recSt');if(!c||document.getElementById('recTip'))return;
var p=document.createElement('p');p.id='recTip';p.className='muted';
p.textContent='인식이 잘 안 될 때: 문장 단위로 끊어서 또박또박 읽고, 휴대폰을 입에서 한 뼘 거리에 두세요. iPhone 설정 → 일반 → 키보드 → 받아쓰기 언어에 English(US)를 추가하면 더 잘 알아듣습니다. 원문 칸에 지문을 넣으면 비슷하게 들린 단어는 맞은 것으로 처리합니다.';
var card=c.closest('.card');if(card)card.appendChild(p);
}
function init(){
var cal=document.getElementById('cal');if(cal)obs.observe(cal,{childList:true});
goalBar();todayReset();recTips();decorate();var so=document.getElementById('sOut');if(so)sobs.observe(so,{childList:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
(function(){
function toast(m){var t=document.getElementById('toast');if(!t)return;t.textContent=m;t.classList.add('on');clearTimeout(window.__tt2);window.__tt2=setTimeout(function(){t.classList.remove('on')},3000)}
var syn=window.speechSynthesis||null;
function pickV(){if(!syn)return null;var en=syn.getVoices().filter(function(v){return /^en[-_]US/i.test(v.lang)});var p=en.filter(function(v){return /Samantha|Alex|Aaron|Nicky|Fred|Google US English|Aria|Jenny|Guy/i.test(v.name)&&v.localService!==false});return p[0]||en.filter(function(v){return v.default})[0]||en[0]||null}
if(syn){syn.getVoices();try{syn.addEventListener('voiceschanged',function(){})}catch(e){}}
function speak(text,rate){
if(!syn){toast('이 브라우저는 음성 재생을 지원하지 않습니다');return}
text=(text||'').trim();if(!text)return;
var u=new SpeechSynthesisUtterance(text);u.lang='en-US';var v=pickV();if(v)u.voice=v;u.rate=rate||0.9;u.volume=1;u.pitch=1;
var started=false;u.onstart=function(){started=true};
var busy=syn.speaking||syn.pending;
if(busy){syn.cancel();setTimeout(function(){syn.speak(u)},150)}else{try{syn.resume()}catch(e){}syn.speak(u)}
setTimeout(function(){if(!started&&!syn.speaking)toast('소리가 안 나면 iPhone 옆 무음 스위치를 끄고 음량을 올린 뒤 다시 눌러 주세요.')},1800);
}
function recOn(){var b=document.getElementById('recBtn');return b&&b.classList.contains('on')}
document.addEventListener('click',function(e){
if(recOn())return;
var t=e.target,el;
if(el=t.closest('[data-say]'))speak(el.dataset.say,0.8);
else if(t.closest('[data-say-fixed]')){var f=document.getElementById('fixedT');if(f)speak(f.textContent,0.9)}
else if(el=t.closest('#tx .w'))speak(el.textContent.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9']+$/g,''),0.8);
else if(t.closest('#sayBtn')){var tx=document.getElementById('tx');if(tx)speak(tx.textContent,0.9)}
else return;
e.stopImmediatePropagation();
},true);
function claudeBtn(){
var g=document.getElementById('gBtn');if(!g||document.getElementById('claudeBtn'))return;
var w=document.createElement('div');w.className='btns';
w.innerHTML='<button class="btn main" id="claudeBtn" style="flex:1">Claude에게 IELTS 첨삭 받기</button>';
g.parentNode.insertBefore(w,g.nextSibling);
var p=document.createElement('p');p.className='muted';p.textContent='규칙 검사는 정해진 실수만 잡습니다. 의미가 어색한 문장, 어순, 표현까지 채점관처럼 보려면 위 버튼을 누르세요. 말한 문장이 Claude에 바로 들어갑니다.';
w.parentNode.insertBefore(p,w.nextSibling);
document.getElementById('claudeBtn').addEventListener('click',function(){
var tx=document.getElementById('tx'),text=tx?tx.textContent.trim():'';
if(!text||/녹음하면|듣고 있습니다/.test(text)){toast('먼저 낭독을 녹음해 주세요');return}
var ref=(document.getElementById('refTxt')||{}).value||'';
var q='너는 IELTS Speaking 공식 채점관이야. 아래는 내가 영어로 말한 내용을 음성 인식으로 받아 적은 거야 (인식 오류가 섞여 있을 수 있어).\n\n'+
'1) 문장마다 문법·어휘·어순·연결어 오류를 하나도 빠짐없이 지적하고, 왜 틀렸는지 한국어로 설명한 뒤 고친 문장을 줘.\n'+
'2) 의미가 통하지 않는 부분은 내가 하려던 말을 추측해서 자연스러운 영어로 다시 써 줘.\n'+
'3) Fluency & Coherence, Lexical Resource, Grammatical Range & Accuracy 각각의 예상 밴드 점수와 근거를 줘.\n'+
'4) 같은 내용을 밴드 7.5 수준으로 다시 말한 모범 답안을 줘.\n'+
'5) 내가 반복해서 틀리는 패턴 3가지를 정리해 줘.\n\n'+
(ref.trim()?'[내가 읽으려던 원문]\n'+ref.trim()+'\n\n':'')+
'[내가 말한 내용]\n'+text;
try{navigator.clipboard&&navigator.clipboard.writeText(q)}catch(e){}
location.href='https://claude.ai/new?q='+encodeURIComponent(q);
});
}
function sayHint(){
var b=document.getElementById('sayBtn');if(!b||document.getElementById('sayHint'))return;
var p=document.createElement('p');p.id='sayHint';p.className='muted';p.textContent='소리가 안 나면 iPhone 옆 무음 스위치를 끄고 음량을 올려 주세요. 녹음 중에는 재생되지 않습니다.';
b.parentNode.parentNode.appendChild(p);
}
function init(){claudeBtn();sayHint()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
