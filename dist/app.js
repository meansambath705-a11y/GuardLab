const $ = (s) => document.querySelector(s),
  ic = (n) => icons[n],
  btn = (href, t, i = "play", g = "") =>
    `<a class="btn ${g}" href="#${href}">${ic(i)}${t}</a>`;
const ref =
  '<a href="https://github.com/advisories/GHSA-9wx4-h78v-vm56" target="_blank" rel="noopener">GitHub Advisory · CVE-2024-35195</a>';
const { groups, levels, lessons, questions, steps, legacy } = course;
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const N = lessons.length,
  group = (i) => Math.floor(i / 6),
  number = (i) => String(i + 1).padStart(2, "0");
let done =
  JSON.parse(localStorage.guardV2 || "null") ??
  JSON.parse(localStorage.guardDone || "[]")
    .map((i) => legacy[i])
    .filter(Number.isInteger);
let selected = 0,
  worker,
  timer,
  filter = -1,
  q = 0,
  score = 0,
  round = [],
  mistakes = [],
  saved = JSON.parse(localStorage.guardScores || "{}");
const nextLesson = () =>
  Math.max(
    0,
    lessons.findIndex((_, i) => !done.includes(i)),
  );
const navs = [
  ["", "book-open", "មេរៀន"],
  ["lab", "terminal", "Live Lab"],
  ["quiz", "circle-help", "Quiz"],
  ["gloss", "layers", "ពាក្យគន្លឹះ"],
];
$("#brand").innerHTML = ic("shield-check") + "<span>Guard<em>Lab</em></span>";
function progress() {
  $("#progress").innerHTML = ic("trophy") + done.length + " / " + N;
}
function home() {
  let i = nextLesson();
  return `<section class="hero"><div class="label">GUARDLAB ACADEMY</div><h1>Cyber<em>security</em></h1><p>រៀនសន្តិសុខសាយប័រជាភាសាខ្មែរ ពីការការពារគណនី រហូតដល់ការវិភាគហានិភ័យ និងការស្ដារសេវា។</p><div class="meta"><span>${ic("book-open")} ៤៨ មេរៀន</span><span>${ic("layers")} ៨ ជំពូក</span><span>${ic("terminal")} Python Lab</span></div><div class="actions">${btn("lesson" + i, done.length === N ? "រៀនឡើងវិញ" : done.length ? "បន្តរៀន" : "ចាប់ផ្ដើមរៀន")}${btn("lab" + i, "ចូល Live Lab", "terminal", "ghost")}</div></section>
<section class="grid"><div class="panel"><div class="line"><h2>ផ្លូវសិក្សា</h2><small>${done.length} / ${N} បានបញ្ចប់</small></div><div class="track"><div style="width:${(done.length / N) * 100}%"></div></div>
<input type="search" id="search" placeholder="ស្វែងរកមេរៀន • Python, Cloud, DNS…" oninput="catalog()" aria-label="ស្វែងរកមេរៀន"><div id="catalog"></div></div><div class="side"><div class="panel"><div class="line"><h2>${ic("terminal")}Live Lab</h2><span class="live">PYTHON</span></div><p>សាកគណនាភាគរយនៃពេលដែលសេវាដំណើរការ។</p><div class="terminal"><div class="bar"><i></i><i></i><i></i>uptime.py</div><pre><span style="color:#8799af"># Minutes in one hour</span>
total = <em>60</em>
down = <em>6</em>
up = total - down
<span style="color:#c8a4ff">print</span>(up / total * 100)</pre><div class="out" id="quick" aria-live="polite">$ Ready</div></div><button class="btn wide" onclick="run(this,document.querySelector('pre').innerText,'quick')">${ic("play")} Run Code</button><p>${btn("lab2", "កែតម្លៃក្នុងមេរៀនទី ៣", "code-xml", "ghost")}</p></div>
<div class="panel"><h2>${ic("graduation-cap")} តេស្តចំណេះដឹង</h2><p>ជ្រើសជំពូកមួយ ឬសាកល្បងទាំង ៤៨ សំណួរ។</p>${btn("quiz", "ចាប់ផ្ដើម Quiz", "circle-help", "ghost")}</div>
<div class="panel"><h2>គម្រោងអនុវត្ត</h2><p>ផ្សំការពិនិត្យ Version និងការចាត់ក្រុមដោយ AI។</p>${btn("lesson35", "AI Security Scanner", "brain-circuit", "ghost")}<p>សម្រេចថាតើហាងអាចបើកដំណើរការវិញបានឬនៅ។</p>${btn("lesson47", "គម្រោងបញ្ចប់", "trophy", "ghost")}</div></div></section>`;
}
function catalog() {
  let term = $("#search").value.trim().toLowerCase();
  $("#catalog").innerHTML =
    groups
      .map((title, g) => {
        let rows = lessons
          .map(([icon, t, en, min, color, a], i) =>
            group(i) !== g ||
            ![title, levels[g], t, en, a, number(i)]
              .join(" ")
              .toLowerCase()
              .includes(term)
              ? ""
              : `<a class="row" href="#lesson${i}"><span class="ico" style="color:${color}">${done.includes(i) ? ic("check") : number(i)}</span><span><strong>${t}</strong><small>${en} · ${min} នាទី</small></span>${ic("chevron-right")}</a>`,
          )
          .join("");
        return rows
          ? `<details class="chapter" ${term || group(nextLesson()) === g ? "open" : ""}><summary><span style="color:${lessons[g * 6][4]}">${ic(lessons[g * 6][0])}</span><span>${title}<small>${levels[g]}</small></span><small>${done.filter((i) => group(i) === g).length}/6</small></summary>${rows}${btn("quiz" + g, "Quiz · " + levels[g], "circle-help", "ghost")}</details>`
          : "";
      })
      .join("") || "<p>រកមិនឃើញមេរៀន។ សាកពាក្យផ្សេង។</p>";
}
function diagram(i, quiz = false) {
  let [labels, vals] = lessons[i].slice(8, 10);
  if (quiz) {
    labels = [...labels];
    vals = [...vals];
    vals[i === 25 ? 1 : 2] = "?";
    if (i === 35) vals = ["Match", "2.32.0", "?"];
    if (i === 32) vals = ["demo", "requests only", "?"];
  }
  return `<svg class="diagram" viewBox="0 0 600 158" role="img" aria-label="${labels.join(" / ")}: ${vals.join(" / ")}"><path stroke="#45e7b3" stroke-dasharray="5 4" d="M60 80H540"/>${vals.map((v, j) => `<g transform="translate(${12 + j * 199} 23)"><rect width="178" height="112" rx="13" fill="#101f30" stroke="#375168"/><g transform="translate(77 9)" color="#50efba">${ic([lessons[i][0], "cpu", "scan-line"][j])}</g><text x="89" y="58" fill="#bfd1e3" text-anchor="middle" font-size="18">${labels[j]}</text><text x="89" y="91" fill="#58f5c1" text-anchor="middle" font-weight="bold" font-size="21">${v.replace("<", "&lt;")}</text></g>`).join("")}</svg>`;
}
function page(body) {
  return (
    '<div class="content"><a class="back" href="#">' +
    ic("book-open") +
    ' មាតិកាមេរៀន</a><section class="panel">' +
    body +
    "</section></div>"
  );
}
const practice = [
  [
    "អ្នកគ្រប់គ្រងផ្ញើសារសំឡេងសុំ OTP ដើម្បីបញ្ជាក់ការបើកប្រាក់ខែ។ តើអ្នកគួរផ្ទៀងផ្ទាត់ដោយរបៀបណា?",
    "មិនចែករំលែក OTP។ ផ្អាកការឆ្លើយតប រួចទាក់ទងផ្នែកប្រាក់ខែតាមលេខផ្លូវការដែលអ្នកមានស្រាប់។ រាយការណ៍សារទៅផ្នែក IT។ សំឡេងស្គាល់មិនគ្រប់គ្រាន់សម្រាប់បញ្ជាក់អត្តសញ្ញាណទេ។",
  ],
  [
    "គេហទំព័រហាងបង្ហាញការព្រមានវិញ្ញាបនបត្រ ប៉ុន្តែ Port ជា 443។ តើអាចបញ្ចូលទិន្នន័យអតិថិជនបានទេ?",
    "ផ្អាកការបញ្ចូល។ ពិនិត្យដែនតាមប្រភពដែលទុកចិត្តបាន និងម៉ោងឧបករណ៍។ បើការព្រមាននៅតែមាន ស្នើក្រុមគ្រប់គ្រងពិនិត្យវិញ្ញាបនបត្រ។ លេខ Port គ្រាន់តែជាទម្លាប់ប្រើប្រាស់។",
  ],
  [
    "អ្នករៀបចំ Windows ១០០ គ្រឿង។ ៨០ គ្រឿងបានផ្ទៀងផ្ទាត់ ១៥ កំពុងរង់ចាំ និង ៥ គ្មានទិន្នន័យ។ តើរបាយការណ៍គួរសរសេរយ៉ាងដូចម្ដេច?",
    "រាយការណ៍ថាបានផ្ទៀងផ្ទាត់ ៨០%។ ដាក់បញ្ជី ១៥ គ្រឿងឱ្យក្រុមដំឡើងបន្ត និង ៥ គ្រឿងឱ្យក្រុមគ្រប់គ្រងពិនិត្យទិន្នន័យ។ កុំដកគ្រឿងគ្មានទិន្នន័យចេញពីភាគបែង។",
  ],
  [
    "ទំព័រវិក្កយបត្របង្ហាញតែឈ្មោះ និងតម្លៃ ប៉ុន្តែ API ផ្ញើលេខទូរស័ព្ទផង។ តើក្រុមណាត្រូវកែតម្រូវ?",
    "ក្រុមម៉ាស៊ីនមេគួរពិនិត្យម្ចាស់វិក្កយបត្រ រួចជ្រើសតែវាលត្រូវការ។ សរសេរតេស្តដោយប្រើគណនីគំរូពីរ ដើម្បីបញ្ជាក់ថាម្ចាស់អានបាន អ្នកផ្សេងអានមិនបាន ហើយគ្មានវាលទូរស័ព្ទក្នុងចម្លើយ។",
  ],
  [
    "ទិន្នន័យកំណែមាន 2.9.0, 2.32.0 និង 2.32.0rc1។ តើឧទាហរណ៍ប្រៀបធៀបលេខបីផ្នែកគួរទទួលទាំងអស់ឬទេ?",
    "ប្រៀបធៀបពីរដំបូងជាលេខ។ ទីបីមាន rc1 ដែលទាមទារច្បាប់កំណែពិសេស។ ដាក់ Review ឬប្រើឧបករណ៍ដែលយល់ទម្រង់នេះ។ កុំកាត់ rc1 ចោល។",
  ],
  [
    "AI ស្នើក្រុម Network តែកញ្ចប់មិនមានក្នុងទិន្នន័យ CVE។ តើអាចសរសេរ Match បានទេ?",
    "រក្សា Unknown សម្រាប់ស្ថានភាពកញ្ចប់។ Network គ្រាន់តែជាក្រុមស្នើឱ្យពិនិត្យអត្ថបទ។ ស្វែងរកប្រភពផ្លូវការ ផ្ទៀងផ្ទាត់ប្រព័ន្ធកញ្ចប់ និងកំណែ មុនប្ដូរស្ថានភាព។",
  ],
  [
    "ក្រុម A ព្រមានត្រូវ ៩ ព្រមានខុស ១ និងខកខាន ៩។ ក្រុម B ព្រមានត្រូវ ១៥ ព្រមានខុស ៥ និងខកខាន ៣។ បើការខកខានមានតម្លៃខ្ពស់ តើជ្រើសមួយណា?",
    "A មាន Precision ៩០% និង Recall ៥០%។ B មាន Precision ៧៥% និង Recall ប្រហែល ៨៣%។ B ខកខានតិចជាង ប៉ុន្តែក្រុមត្រូវអាចទទួលបន្ទុកការព្រមានបន្ថែម។",
  ],
  [
    "ម្ចាស់ហាងចង់បើកសេវាភ្លាម ព្រោះឃើញទំព័រដើមដំណើរការ។ តើនៅខ្វះភស្តុតាងអ្វី?",
    "ពិនិត្យការបញ្ជាទិញគំរូ ភាពត្រឹមត្រូវនៃទិន្នន័យ ការព្រមាននៅសល់ និងការអនុម័តម្ចាស់សេវា។ កំណត់អ្នកតាមដានក្រោយបើក និងលក្ខខណ្ឌផ្អាកសេវាឡើងវិញ។",
  ],
];
function scenario(g) {
  return `<div class="mini"><h3>ស្ថានការណ៍អនុវត្ត</h3><p>${practice[g][0]}</p><details><summary>ផ្ទៀងផ្ទាត់ការសម្រេចចិត្ត</summary><p>${practice[g][1]}</p></details></div>`;
}

function task(i) {
  let [hint, why, out, solution, target] = steps[i];
  return `<div class="mini"><h3>លំហាត់អនុវត្ត</h3><p>${esc(lessons[i][7])}</p><details><summary>គន្លឹះ</summary><p>${esc(hint)}</p><small>លទ្ធផលគោលដៅ</small><pre>${esc(target)}</pre></details><details><summary>ដំណោះស្រាយ និងលទ្ធផល</summary><pre>${esc(solution)}</pre><pre class="out">${esc(target)}</pre></details></div>`;
}
function footer(i) {
  return `<div class="actions">${i ? btn("lesson" + (i - 1), "មេរៀនមុន", "book-open", "ghost") : ""}<button class="btn" onclick="complete(${i})">${ic("check")}${i % 6 === 5 ? "បញ្ចប់ និងធ្វើ Quiz" : "បញ្ចប់ និងបន្ត"}</button></div>`;
}
const refs = [
  ["CISA · Secure Our World", "https://www.cisa.gov/secure-our-world"],
  ["Python · ipaddress", "https://docs.python.org/3/library/ipaddress.html"],
  ["NIST · Cybersecurity Framework", "https://www.nist.gov/cyberframework"],
  [
    "OWASP · Authorization",
    "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
  ],
  ["Python · Tutorial", "https://docs.python.org/3/tutorial/"],
  [
    "GitHub · CVE-2024-35195",
    "https://github.com/advisories/GHSA-9wx4-h78v-vm56",
  ],
  [
    "OWASP · Logging",
    "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html",
  ],
  ["NIST · Incident Response", "https://csrc.nist.gov/pubs/sp/800/61/r3/final"],
];
function lesson(i) {
  let [icon, t, en, min, color, a, b, c, labels, values, code] = lessons[i],
    g = group(i),
    [hint, why, out] = steps[i];
  return page(
    `<div class="label">${number(i)} / 48 · ${en.toUpperCase()}</div><h2>${t}</h2><p>${a}</p>${diagram(i)}<p>${b}</p><h3>អានកូដ និងទាយលទ្ធផល</h3><pre>${esc(code)}</pre><ol><li>${esc(hint)}</li><li>${esc(why)}</li></ol><small>លទ្ធផលឧទាហរណ៍</small><pre class="out">${esc(out)}</pre>${task(i)}${btn("lab" + i, "អនុវត្តក្នុង Live Lab", "terminal")}<p><a target="_blank" rel="noopener" href="${refs[g][1]}">ឯកសារអានបន្ថែម · ${refs[g][0]}</a></p>${i % 6 === 5 ? scenario(g) : ""}${i === 47 ? capstone() : ""}${footer(i)}`,
  );
}
function complete(i) {
  if (!done.includes(i)) done.push(i);
  localStorage.guardV2 = JSON.stringify(done);
  location.hash = i % 6 === 5 ? "quiz" + group(i) : "lesson" + (i + 1);
}
function capstone() {
  return `<h3>កិច្ចការសម្រាប់អ្នកដឹកនាំក្រុម</h3><p>សរសេរកំណត់ហេតុខ្លីមួយ។ បញ្ជាក់ថាតើគួរបើកសេវាឬនៅ មូលហេតុ អ្នកទទួលខុសត្រូវ និងភស្តុតាងដែលអ្នកត្រូវការមុនសម្រេចជាថ្មី។ ប្រើទិន្នន័យប្រឌិតតែប៉ុណ្ណោះ។</p><textarea id="report" aria-label="របាយការណ៍" placeholder="សេចក្ដីសម្រេច និងមូលហេតុ…" oninput="localStorage.guardReport=this.value">${esc(localStorage.guardReport || "")}</textarea><small>រក្សាទុកក្នុង Browser នេះ។</small><details><summary>គំរូចម្លើយ និងការដាក់ពិន្ទុ</summary><p>ផ្អាកការបើកសេវាសិន។ ពេលស្ដារ ៤៥ នាទីស្របគោលដៅ ប៉ុន្តែទិន្នន័យខ្វះលើសគោលដៅ ៥ នាទី។ ក្រុមទិន្នន័យត្រូវផ្ទៀងផ្ទាត់បញ្ជាទិញដែលបាត់ ហើយក្រុមសន្តិសុខត្រូវពិនិត្យការព្រមានមួយ។ វាយតម្លៃឡើងវិញក្នុង ៣០ នាទីជាមួយម្ចាស់សេវា ដោយប្រើបញ្ជីប្រតិបត្តិការដែលបានផ្ទៀងផ្ទាត់ និងកំណត់ហេតុលទ្ធផលស៊ើបអង្កេត។</p><p>ដាក់មួយពិន្ទុសម្រាប់ផ្នែកនីមួយៗដែលមានក្នុងចម្លើយរបស់អ្នក គឺសេចក្ដីសម្រេច លេខគាំទ្រ ម្ចាស់ការងារ ភស្តុតាង និងពេលវេលា។ សរុប ៥ ពិន្ទុ។</p></details>`;
}
function model() {
  return `<div class="stage"><div class="tower">${["Inventory", "CVE rules", "AI labels"].map((t, j) => `<div class="unit" style="transform:translateY(${(j - 1) * 40}px)">${[0, 90, 180, 270].map((a) => `<div class="face" style="transform:rotateY(${a}deg) translateZ(86px)"><i></i>${t}<b>••</b></div>`).join("")}<div class="face" style="height:172px;top:-68px;transform:rotateX(90deg) translateZ(18px);background:linear-gradient(145deg,#526c80,#162235)">GUARDLAB</div></div>`).join("")}</div></div><input aria-label="បង្វិល Server" type="range" min="-180" max="180" value="-32" oninput="rotate(this.value)">`;
}
function rotate(v) {
  $(".tower").style.transform = "rotateX(-19deg) rotateY(" + v + "deg)";
}
function lab(i) {
  selected = i;
  return page(
    `<div class="line"><h2>Live Lab</h2><span class="live">PYTHON</span></div><select class="wide" aria-label="មេរៀន" onchange="location.hash='lab'+this.value">${lessons.map((l, j) => `<option ${j === i ? "selected" : ""} value="${j}">${number(j)}. ${l[2]}</option>`).join("")}</select>${task(i)}<div class="line"><em>lesson_${number(i)}.py</em><button onclick="resetCode()">${ic("rotate-ccw")} Reset</button></div><textarea spellcheck="false" autocapitalize="off" autocorrect="off" aria-label="Python code" oninput="localStorage['draft'+selected]=this.value;$('#grade').textContent=''"></textarea><div class="actions"><button class="btn" onclick="run(this,$('textarea').value,'result')">${ic("play")} Run Code</button><button class="btn ghost" onclick="downloadCode()">${ic("download")} Download .py</button></div><pre class="out" id="result" aria-live="polite">$ Ready</pre><p id="grade" role="status"></p><small>វាយតម្លៃតាមអត្ថបទលទ្ធផល។ កូដរក្សាទុកក្នុង Browser។ ប្រើទិន្នន័យគំរូ និងកូដដែលអ្នកយល់ប៉ុណ្ណោះ។</small><div class="actions">${btn("lesson" + i, "អានមេរៀន", "book-open", "ghost")}</div>${footer(i)}<h3>គំរូ Server 3D</h3><p>អូសដើម្បីបង្វិលគំរូគម្រោងក្នុងជំពូកទី ៦។</p>${model()}`,
  );
}
function resetCode() {
  delete localStorage["draft" + selected];
  $("textarea").value = lessons[selected][10];
  $("#result").textContent = "$ Ready";
  $("#grade").textContent = "";
}
function downloadCode() {
  let a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([$("textarea").value], { type: "text/plain" }),
  );
  a.download = "lesson_" + number(selected) + ".py";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function run(b, code, id) {
  let out = document.getElementById(id);
  b.disabled = true;
  out.textContent = "កំពុងដំណើរការ Python…";
  function finish(text) {
    if (id === "result" && code === $("textarea").value) {
      let s = steps[selected];
      $("#grade").textContent =
        text.trim() === s[4]
          ? "✓ លទ្ធផលត្រូវនឹងគោលដៅលំហាត់។"
          : text.trim() === s[2]
            ? "លទ្ធផលដូចឧទាហរណ៍។ សាកកែតម្លៃតាមលំហាត់ខាងលើ។"
            : "លទ្ធផលខុសពីគោលដៅ។ បើកគន្លឹះ និងផ្ទៀងផ្ទាត់តម្លៃ។";
    }
    out.textContent = text;
    b.disabled = false;
    clearTimeout(timer);
  }
  try {
    worker ||= new Worker("worker.js");
    worker.onmessage = (e) => finish(e.data);
    worker.onerror = () => {
      worker.terminate();
      worker = null;
      finish("Python មិនអាចបើកបាន។ សាកម្ដងទៀត ឬទាញយក .py។");
    };
    timer = setTimeout(() => {
      worker.terminate();
      worker = null;
      finish("Timeout · សូមពិនិត្យកូដ រួចសាកម្ដងទៀត។");
    }, 30000);
    worker.postMessage(code);
  } catch (e) {
    finish(String(e));
  }
}
function quizMenu() {
  return page(
    "<h2>តេស្តតាមជំពូក</h2><p>ក្នុងជំពូកនីមួយៗមាន ៦ សំណួរ។ អ្នកអាចពិនិត្យមេរៀនដែលឆ្លើយខុសក្រោយបញ្ចប់។</p>" +
      groups
        .map(
          (t, g) =>
            `<a class="row" href="#quiz${g}"><span class="ico">${g + 1}</span><span><strong>${t}</strong><small>${levels[g]} · ${saved[g] || "៦ សំណួរ"}</small></span>${ic("chevron-right")}</a>`,
        )
        .join("") +
      btn("quiz8", "តេស្តសរុប · " + (saved[8] || "៤៨ សំណួរ"), "trophy"),
  );
}
function startQuiz(g) {
  filter = g;
  round = questions.map((_, i) => i).filter((i) => g === 8 || group(i) === g);
  q = score = 0;
  mistakes = [];
  return quiz();
}
function quiz() {
  if (q === round.length) {
    saved[filter] = score + " / " + q;
    localStorage.guardScores = JSON.stringify(saved);
    return page(
      `<h2>ពិន្ទុ ${score} / ${q}</h2><p>${mistakes.length ? "សូមរំឭកមេរៀនខាងក្រោម។" : "អ្នកឆ្លើយត្រូវទាំងអស់។"}</p>${mistakes.map((i) => `<a class="row" href="#lesson${i}">${number(i)} · ${lessons[i][1]}${ic("book-open")}</a>`).join("")}<div class="actions"><button class="btn ghost" onclick="startAgain()">ធ្វើម្ដងទៀត</button>${filter < 7 ? btn("lesson" + (filter + 1) * 6, "ចូលជំពូកបន្ទាប់", "book-open") : btn("quiz", "តេស្តផ្សេងទៀត", "trophy")}</div>`,
    );
  }
  let i = round[q],
    [title, opts] = questions[i];
  return page(
    `<div class="line"><em>Quiz · ${q + 1} / ${round.length}</em><small>ពិន្ទុ ${score}</small></div><h2>${lessons[i][1]}</h2>${diagram(i, true)}${legacy.includes(i) ? "" : "<pre>" + esc(lessons[i][10]) + "</pre>"}<h3>${title}</h3>${opts.map((a, j) => `<button class="choice" onclick="answer(${j})">${"ABC"[j]}. &nbsp;${esc(a)}</button>`).join("")}<div id="feedback" aria-live="polite"></div>`,
  );
}
function startAgain() {
  $("main").innerHTML = startQuiz(filter);
  scrollTo(0, 0);
}
function advance() {
  q++;
  $("main").innerHTML = quiz();
  scrollTo(0, 0);
}
function answer(i) {
  let [, , key, why] = questions[round[q]];
  if (i === key) score++;
  else mistakes.push(round[q]);
  document.querySelectorAll(".choice").forEach((b, j) => {
    b.disabled = true;
    b.classList.add(j === key ? "correct" : j === i ? "wrong" : "other");
  });
  $("#feedback").innerHTML =
    `<p>${i === key ? "ត្រឹមត្រូវ!" : "ចម្លើយត្រឹមត្រូវគឺ " + "ABC"[key] + "។"} ${why}</p><button class="btn" onclick="advance()">${q === round.length - 1 ? "មើលលទ្ធផល" : "សំណួរបន្ទាប់"}</button>`;
  $("#feedback").scrollIntoView({ block: "nearest" });
}
function render() {
  worker?.terminate();
  worker = null;
  clearTimeout(timer);
  progress();
  let h = location.hash.slice(1),
    i = Number(h.match(/[0-9]+$/)?.[0] ?? nextLesson()),
    section = h.startsWith("lab")
      ? "lab"
      : h.startsWith("quiz")
        ? "quiz"
        : h === "gloss"
          ? "gloss"
          : "";
  if (!lessons[i]) i = nextLesson();
  $("nav").innerHTML = navs
    .map(
      ([url, icon, t]) =>
        `<a href="#${url}" class="${url === section ? "active" : ""}">${ic(icon)}${t}</a>`,
    )
    .join("");
  $("main").innerHTML = /^lesson[0-9]+$/.test(h)
    ? lesson(i)
    : section === "lab"
      ? lab(lessons[i] ? i : 5)
      : section === "quiz"
        ? /^quiz[0-8]$/.test(h)
          ? startQuiz(i)
          : quizMenu()
        : h === "gloss"
          ? page(
              "<h2>ពាក្យគន្លឹះ</h2>" +
                [
                  ["MFA", "ការផ្ទៀងផ្ទាត់ដោយប្រើកត្តាច្រើនប្រភេទ។"],
                  ["DNS", "ប្រព័ន្ធរកព័ត៌មានដូចជា IP តាមឈ្មោះដែន។"],
                  ["TLS", "ពិធីការការពារទិន្នន័យក្នុងពេលបញ្ជូន។"],
                  ["API", "ចំណុចប្រទាក់សម្រាប់កម្មវិធីទាក់ទងគ្នា។"],
                  ["IAM", "ការគ្រប់គ្រងអត្តសញ្ញាណ និងសិទ្ធិចូលប្រើ។"],
                  ["Log", "កំណត់ហេតុសកម្មភាព ឬព្រឹត្តិការណ៍។"],
                  ["RTO", "រយៈពេលគោលដៅសម្រាប់ស្ដារសេវា។"],
                  ["RPO", "គោលដៅពេលវេលាដែលទិន្នន័យត្រូវស្ដារត្រឡប់ទៅដល់។"],
                  ["Inventory", "បញ្ជីកម្មវិធី ប្រភព និងកំណែ។"],
                  ["Vulnerability", "ចន្លោះប្រហោងដែលអាចប៉ះពាល់សុវត្ថិភាព។"],
                  ["Advisory", "សេចក្ដីជូនដំណឹងអំពីបញ្ហា កំណែរងផលប៉ះពាល់ និងវិធីកែតម្រូវ។"],
                  ["CVE", "លេខសម្គាល់ចន្លោះប្រហោងដែលបានកត់ត្រា។"],
                  ["CVSS", "ប្រព័ន្ធពិន្ទុវាស់ភាពធ្ងន់ធ្ងរនៃចន្លោះប្រហោង។"],
                  ["Patch", "ការកែប្រែកម្មវិធីដើម្បីដោះស្រាយបញ្ហា។"],
                  ["Classifier", "គំរូដែលជ្រើសស្លាកឱ្យទិន្នន័យថ្មី។"],
                  [
                    "False positive",
                    "លទ្ធផលព្រមានថាមានបញ្ហា ប៉ុន្តែក្រោយផ្ទៀងផ្ទាត់រកឃើញថាគ្មានបញ្ហានោះ។",
                  ],
                ]
                  .map(([t, v]) => "<h3>" + t + "</h3><p>" + v + "</p>")
                  .join("") +
                ref,
            )
          : home();
  if ($("#catalog")) catalog();
  if ($(".stage")) {
    $("textarea").value = localStorage["draft" + i] ?? lessons[i][10];
    let stage = $(".stage");
    stage.onpointerdown = (e) => {
      stage.setPointerCapture(e.pointerId);
      let start = e.clientX,
        v = +$(".stage+input").value;
      stage.onpointermove = (m) => {
        let a = v + m.clientX - start;
        rotate(a);
        $(".stage+input").value = a;
      };
    };
    stage.onlostpointercapture = () => (stage.onpointermove = null);
  }
  scrollTo(0, 0);
}
onhashchange = render;
render();
