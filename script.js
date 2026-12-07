const KEY = "rashin_fictional_victims_v3";

const $ = id => document.getElementById(id);

let victims = [];
let selectedTool = "چاقو";

try {
  victims = JSON.parse(localStorage.getItem(KEY) || "[]");
} catch {
  victims = [];
}

function save() {
  localStorage.setItem(KEY, JSON.stringify(victims));
  render();
}

function render() {
  $("victimList").innerHTML = "";

  $("victimCount").textContent =
    `${victims.length.toLocaleString("fa-IR")} پرونده`;

  $("emptyState").classList.toggle(
    "hidden",
    victims.length > 0
  );

  victims.forEach((name, index) => {
    const li = document.createElement("li");
    const label = document.createElement("span");
    const del = document.createElement("button");

    label.textContent = name;
    del.className = "remove";
    del.textContent = "حذف";

    del.addEventListener("click", () => {
      victims.splice(index, 1);
      save();
    });

    li.append(label, del);
    $("victimList").append(li);
  });

  const select = $("victimSelect");
  const previous = select.value;

  select.innerHTML = "";

  if (!victims.length) {
    const opt = document.createElement("option");
    opt.value = "";
    opt.textContent = "ابتدا یک پرونده ثبت کن";
    select.append(opt);
  } else {
    victims.forEach(name => {
      const opt = document.createElement("option");
      opt.value = name;
      opt.textContent = name;
      select.append(opt);
    });

    if (victims.includes(previous)) {
      select.value = previous;
    }
  }
}

// ثبت پرونده
$("addVictim").addEventListener("click", () => {
  const value = $("victimInput").value.trim();

  if (!value) {
    $("victimInput").focus();
    return;
  }

  if (victims.some(v => v === value)) {
    alert("این اسم قبلاً ثبت شده است.");
    return;
  }

  victims.push(value);
  $("victimInput").value = "";
  save();
});

$("victimInput").addEventListener("keydown", e => {
  if (e.key === "Enter") {
    $("addVictim").click();
  }
});

// جابه‌جایی بین بخش‌ها
document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".screen").forEach(screen => {
      screen.classList.add("hidden");
    });

    $(button.dataset.go).classList.remove("hidden");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});

// انتخاب وسیله نمایشی
document.querySelectorAll(".choice").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".choice").forEach(item => {
      item.classList.remove("selected");
    });

    button.classList.add("selected");
    selectedTool = button.dataset.value;
  });
});

// سناریوهای داستانی
const stories = {
  locked: {
    title: "اتاقی که قفل نمی‌شود",
    text: name =>
      `چراغ سقف یک‌بار خاموش و روشن می‌شود.
      ${name} صدای چرخیدن کلید را از پشت در می‌شنود؛
      اما دستگیره از سمت داخل هم آرام پایین می‌رود.
      روی دیوار جمله‌ای تازه ظاهر شده:
      «تو تنها کسی نیستی که اینجاست.»`
  },

  corridor: {
    title: "راهروی بی‌پایان",
    text: name =>
      `${name} از کنار چراغ‌های کم‌نور عبور می‌کند.
      هر بار که به انتهای راهرو می‌رسد،
      همان در قدیمی روبه‌رویش پدیدار می‌شود.
      صدایی آرام از بلندگو می‌گوید:
      «این بار نوبت تو نیست که راه را انتخاب کنی.»`
  },

  mirror: {
    title: "آینه خاموش",
    text: name =>
      `آینه تصویر اتاق را نشان می‌دهد،
      اما بازتاب ${name} چند ثانیه دیرتر حرکت می‌کند.
      بعد، بازتاب سرش را به سمت دری می‌چرخاند
      که در اتاق واقعی وجود ندارد.`
  },

  wall: {
    title: "صدای پشت دیوار",
    text: name =>
      `سه ضربه از پشت دیوار شنیده می‌شود.
      ${name} نزدیک‌تر می‌رود؛
      صدا درست با قدم‌هایش هماهنگ می‌شود.
      ناگهان سکوت برقرار می‌شود و پیامی روشن می‌شود:
      «من صدای تو را هم می‌شنوم.»`
  }
};

// اجرای سناریو
$("startStory").addEventListener("click", () => {
  const name = $("victimSelect").value;

  if (!name) {
    alert("ابتدا یک پرونده از سیاه‌چال انتخاب کن.");
    return;
  }

  const scenario = $("scenarioSelect").value;
  const story = stories[scenario];

  $("storyTitle").textContent = story.title;
  $("storyText").textContent = story.text(name);

  $("storyCharacter").textContent =
    `شخصیت: ${name}`;

  $("storyProp").textContent =
    `عنصر نمایشی: ${selectedTool}`;

  const number = victims.indexOf(name) + 1;

  $("storyCode").textContent =
    `FILE / ${String(number).padStart(3, "0")}`;

  $("storyResult").classList.remove("hidden");

  $("storyResult").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

// بستن پرونده داستان
$("closeStory").addEventListener("click", () => {
  $("storyResult").classList.add("hidden");
});

render();
