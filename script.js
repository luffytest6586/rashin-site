(() => {
const KEY="rashin_fictional_victims_v2", $=id=>document.getElementById(id);
const fa=n=>String(n).replace(/\\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[+d]);
let names=[];try{const x=JSON.parse(localStorage.getItem(KEY)||"[]");if(Array.isArray(x))names=x.filter(v=>typeof v==="string").slice(0,100)}catch(e){}
function render(){
 const list=$("victimList");list.replaceChildren();$("count").textContent=fa(names.length)+" پرونده";
 if(!names.length){const e=document.createElement("div");e.className="empty";e.textContent="هنوز پرونده‌ای ثبت نشده است.";list.append(e)}
 names.forEach((name,i)=>{const row=document.createElement("div");row.className="victim";const text=document.createElement("span");text.textContent=name;const acts=document.createElement("div");acts.className="actions";
 const choose=document.createElement("button");choose.textContent="انتخاب در اتاق";choose.onclick=()=>{open("chamber");$("targetSelect").value=name};
 const del=document.createElement("button");del.className="delete";del.textContent="حذف";del.onclick=()=>{names.splice(i,1);save()};
 acts.append(choose,del);row.append(text,acts);list.append(row)});
 const sel=$("targetSelect"),old=sel.value;sel.replaceChildren();const ph=document.createElement("option");ph.value="";ph.textContent=names.length?"یک نام را انتخاب کن":"ابتدا یک نام در سیاه‌چال ثبت کن";sel.append(ph);
 names.forEach(n=>{const o=document.createElement("option");o.value=n;o.textContent=n;sel.append(o)});if(names.includes(old))sel.value=old;
}
function save(){try{localStorage.setItem(KEY,JSON.stringify(names))}catch(e){alert("ذخیره‌سازی مرورگر در دسترس نیست.")}render()}
function open(id){$("doors").hidden=true;$("dungeon").hidden=id!=="dungeon";$("chamber").hidden=id!=="chamber";$(id).scrollIntoView({behavior:"smooth"})}
document.querySelectorAll("[data-open]").forEach(b=>b.onclick=()=>open(b.dataset.open));
document.querySelectorAll("[data-back]").forEach(b=>b.onclick=()=>{$("dungeon").hidden=true;$("chamber").hidden=true;$("doors").hidden=false;$("doors").scrollIntoView({behavior:"smooth"})});
$("addVictim").onclick=()=>{const input=$("victimName"),n=input.value.trim();if(!n){input.focus();return}if(names.some(x=>x.toLowerCase()===n.toLowerCase())){alert("این نام قبلاً ثبت شده است.");return}if(names.length>=100){alert("فهرست به حداکثر ۱۰۰ پرونده رسیده است.");return}names.push(n);input.value="";save();input.focus()};
$("victimName").onkeydown=e=>{if(e.key==="Enter")$("addVictim").click()};
$("startStory").onclick=()=>{const name=$("targetSelect").value,scenario=$("scenarioSelect").value,out=$("storyOutput");out.replaceChildren();const mark=document.createElement("strong"),p=document.createElement("p");mark.textContent="R";
const stories={
"راهروی بی‌پایان":`پرونده‌ی «${name}» آغاز شد. در راهروی بی‌پایان، چراغ‌ها یکی‌یکی روشن می‌شوند؛ اما سایه‌ی پشت سر هرگز کوتاه‌تر نمی‌شود. روی دیوار، دری با نشان راشین پدیدار شده است. برای ادامه باید رمز روی قاب را پیدا کنی.`,
"اتاق قفل‌شده":`«${name}» وارد اتاق قفل‌شده شد. صدای ساعت از پشت دیوار می‌آید، درحالی‌که هیچ ساعتی در اتاق نیست. یادداشتی روی میز می‌گوید: «کلید همیشه نزدیک‌ترین چیز به حقیقت است.»`,
"آینه‌ی خاموش":`در پرونده‌ی «${name}»، آینه‌ی خاموش تصویری متفاوت نشان می‌دهد. انعکاس پیش از حرکت، سرش را برمی‌گرداند و به گوشه‌ای تاریک اشاره می‌کند. آنجا نشانی از راز بعدی عمارت است.`,
"صدای پشت دیوار":`«${name}» سه ضربه از پشت دیوار می‌شنود. هر بار که پاسخ می‌دهد، صدا از نقطه‌ای دورتر برمی‌گردد. ناگهان زمزمه‌ای نام راشین را تکرار می‌کند و راه مخفی نمایان می‌شود.`
};
p.textContent=name?stories[scenario]:"ابتدا یک نام از لیست قربانی‌ها انتخاب کن.";out.append(mark,p)};
render();
})();