const rooms = {
  throne:{n:"اتاق شماره ۰۱",t:"عرش راشین",p:"در مرکز عمارت، تختی از سنگ سیاه قرار دارد. اینجا محل تصمیم‌گیری راشین و جایی است که رازهای قلمرو نگهداری می‌شوند.",extra:"روی دیوار نوشته شده: «هیچ‌کس این قلمرو را بهتر از صاحبش نمی‌شناسد.»"},
  dungeon:{n:"اتاق شماره ۰۲",t:"سیاه‌چال سایه‌ها",p:"راهرویی پیچ‌درپیچ با درهای قفل‌شده، صدای قدم‌های دور و معماهایی که فقط با دقت حل می‌شوند. هر در بخشی از گذشته‌ی عمارت را آشکار می‌کند.",extra:"معمای در: چیزی که هرچه بیشتر از آن برداری، بزرگ‌تر می‌شود چیست؟ پاسخ را در ذهن خودت پیدا کن."},
  chamber:{n:"اتاق شماره ۰۳",t:"اتاق کابوس",p:"برای این اتاق می‌توانی نام یک شخصیت داستانی وارد کنی و یک پرونده‌ی وحشت خیالی بسازی. نام‌ها فقط در همین مرورگر پردازش می‌شوند و جایی ارسال نمی‌شوند.",form:true},
  lab:{n:"اتاق شماره ۰۴",t:"آزمایشگاه ممنوعه",p:"شیشه‌های مات، یادداشت‌های رمزگذاری‌شده و پدیده‌هایی که هنوز توضیحی برایشان پیدا نشده است. اینجا همه‌چیز در مرز علم و افسانه قرار دارد.",extra:"پرونده‌ی باز: آزمایش شماره ۱۳ — صدایی که از هیچ دستگاهی پخش نمی‌شود."},
  mirror:{n:"اتاق شماره ۰۵",t:"اتاق آینه‌ها",p:"آینه‌ها تصویر تو را نشان نمی‌دهند؛ هرکدام خاطره‌ای متفاوت از عمارت را منعکس می‌کنند.",extra:"پیام آینه: «گاهی ترسناک‌ترین راز، همان چیزی است که از دیدنش فرار می‌کنی.»"},
  archive:{n:"اتاق شماره ۰۶",t:"دفتر پرونده‌ها",p:"اینجا پرونده‌ی شخصیت‌های خیالی و پایان‌های انتخاب‌شده نگهداری می‌شود. هیچ اطلاعاتی از افراد واقعی جمع‌آوری یا منتشر نمی‌شود.",extra:"بایگانی فعلاً خالی است. یک داستان در اتاق کابوس بساز تا پرونده‌ی خیالی‌اش را ببینی."}
};
const detail=document.getElementById('detail');
const roomsSection=document.getElementById('rooms');
document.querySelectorAll('.room-card').forEach(btn=>btn.addEventListener('click',()=>{
  const r=rooms[btn.dataset.room];
  document.getElementById('detailKicker').textContent=r.n;
  document.getElementById('detailTitle').textContent=r.t;
  document.getElementById('detailText').textContent=r.p;
  const extra=document.getElementById('detailExtra');
  extra.innerHTML='';
  if(r.form){
    const form=document.createElement('div'); form.className='name-form';
    form.innerHTML='<label for="charName">نام شخصیت خیالی را وارد کن</label><input id="charName" maxlength="35" placeholder="مثلاً: سایه‌ی سرگردان"><label for="scenario">نوع کابوس</label><select id="scenario"><option value="عمارت بی‌انتها">عمارت بی‌انتها</option><option value="راهروی آینه‌ها">راهروی آینه‌ها</option><option value="شهر خاموش">شهر خاموش</option><option value="راز اتاق سیزدهم">راز اتاق سیزدهم</option></select><button id="makeStory">ساخت پرونده‌ی داستانی</button><div id="storyResult"></div><p class="muted">این ابزار فقط برای شخصیت‌های خیالی و داستان‌های غیرگرافیکی است؛ نام و اطلاعات واردشده ذخیره یا ارسال نمی‌شوند.</p>';
    extra.appendChild(form);
    form.querySelector('#makeStory').addEventListener('click',()=>{
      const name=form.querySelector('#charName').value.trim();
      const scenario=form.querySelector('#scenario').value;
      const out=form.querySelector('#storyResult');
      if(!name){out.textContent='اول نام یک شخصیت خیالی را وارد کن.';return;}
      const endings=[
        `پرونده‌ی «${name}» در ${scenario} آغاز شد. چراغ‌ها یکی‌یکی خاموش شدند و روی دیوار، نشانی از یک در مخفی پدیدار شد. ${name} باید تصمیم بگیرد: دنبال صدا برود یا راز نوشته‌شده روی دیوار را حل کند؟`,
        `نام «${name}» در دفتر قدیمی عمارت پیدا شد. در ${scenario} ساعت‌ها از حرکت ایستاده‌اند. تنها راه خروج، پیدا کردن سه نشانه‌ی پنهان است؛ اما هیچ‌کدام در جایی که انتظارش را داری نیستند.`,
        `در ${scenario} صدای آرامی نام «${name}» را صدا زد. پشت آینه، راهرویی تازه ظاهر شده است. یک انتخاب باقی مانده: حقیقت را دنبال کند یا برای همیشه در افسانه‌ی عمارت ناپدید شود؟`
      ];
      out.className='result';out.textContent=endings[Math.floor(Math.random()*endings.length)];
    });
  } else {
    const box=document.createElement('div');box.className='result';box.textContent=r.extra;extra.appendChild(box);
  }
  detail.hidden=false;roomsSection.hidden=true;detail.scrollIntoView({behavior:'smooth'});
}));
document.getElementById('backBtn').addEventListener('click',()=>{detail.hidden=true;roomsSection.hidden=false;roomsSection.scrollIntoView({behavior:'smooth'});});
document.getElementById('soundBtn').addEventListener('click',()=>{
  const b=document.getElementById('soundBtn');const span=b.querySelector('span');
  span.textContent=span.textContent.includes('خاموش')?'صدا: روشن‌نما':'صدا: خاموش';
  if(span.textContent.includes('روشن‌نما')) alert('برای این نسخه موسیقی خودکار فعال نشده است. می‌توانی بعداً فایل صوتی دلخواهت را اضافه کنی.');
});
