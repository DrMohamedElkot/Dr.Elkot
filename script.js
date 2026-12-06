(function () {
  "use strict";

  /* ---------- Publications data ---------- */
  var DOI = "https://doi.org/";
  var pubs = [
    { y: 2026, t: "Supervised Machine Learning Techniques for Detecting and Mitigating SQLi Attacks: A Systematic Review", a: "Elkot, M. A., & Alhalangy, A.", v: "Journal of Modern Business and Technology, 1(2), 94–120", l: DOI + "10.21608/jmbt.2026.494327.1029" },
    { y: 2026, t: "Smart Virtual Assistant: Generating Pedagogical Activities to Enhance Perceived Self-Efficacy and Learning Performance", a: "Ali, R., Al Mahmud, F., AbdAlgane, M., & Elkot, M. A.", v: "Journal of Educational and Social Research, 16(3), 97", l: DOI + "10.36941/jesr-2026-0323", b: "Scopus Q2", q: "Q2" },
    { y: 2026, t: "Enhancing Generative Thinking Skills in University Students through Online Peer-Review: From Anonymous to Partially Anonymous Identities", a: "Elkot, M. A., AbdAlgane, M., Alhalangy, A., Allehyani, F. S., Alhaj, M. K. M., Osman, W. E., & Ali, R.", v: "Journal of Educational and Social Research, 16(1), 252", l: DOI + "10.36941/jesr-2026-0249", b: "Scopus Q2", q: "Q2" },
    { y: 2025, t: "Pedagogical Influence of AI Chatbots on Learning Outcomes: A Systematic Review", a: "Elkot, M. A., AbdAlgane, M., Ali, R., & Alhalangy, A.", v: "International Journal of Educational Methodology, 11(4), 527–540", l: DOI + "10.12973/ijem.11.4.527", b: "EBSCO" },
    { y: 2025, t: "Exploring the Influence of Management Patterns and Pedagogical Strategies via Asynchronous Online Discussions on Student Engagement and Reflective Thinking", a: "Elkot, M. A.", v: "Journal of the Faculty of Arts and Humanities, King Abdulaziz University", b: "Accepted" },
    { y: 2025, t: "Embracing Mobile-Based Spaced Learning to Enhance English Scientific Vocabulary Mastery and Academic Performance among ESP Students", a: "AbdAlgane, M., Elkot, M. A., & Ali, R.", v: "International Journal of Interactive Mobile Technologies (iJIM), 19(12), 103–120", l: DOI + "10.3991/ijim.v19i12.54815", b: "Scopus Q2", q: "Q2" },
    { y: 2025, t: "Generative Conversational AI: Active Practices for Fostering Students with Mild Intellectual Disabilities to Improve English Communication Skills", a: "Elkot, M. A., Ali, R., AbdAlgane, M., Youssif, E., & Hago, O. E.", v: "Contemporary Educational Technology, 17(1), ep549", l: DOI + "10.30935/cedtech/15688", b: "WoS Q1 · Scopus Q1", q: "Q1" },
    { y: 2024, t: "The Correlation of Podcast Storytelling Duration with Discussion Timing in Enhancing EFL Learners' Listening Skills", a: "Elkot, M. A., Ali, R., AbdAlgane, M., Youssif, E., & Aboraya, W.", v: "International Journal of Modern Education and Computer Science (IJMECS), 16(6), 80–93", l: DOI + "10.5815/ijmecs.2024.06.06", b: "Scopus Q1", q: "Q1" },
    { y: 2024, t: "Elevating English Reading Comprehension: The Synergy of Dialogic Teaching and Technology Integration in ESP Learning Environments", a: "Ali, R., AbdAlgane, M., Youssif, E., Elkot, M. A., & Abbass, D.", v: "International Journal of Information and Education Technology, 14(8), 1109–1118", l: DOI + "10.18178/ijiet.2024.14.8.2139", b: "Scopus Q2", q: "Q2" },
    { y: 2024, t: "Leveraging Problem-Based Learning via Virtual Environments to Enhance Business Students' English and Motivation", a: "AbdAlgane, M., Youssif, E., Ali, R., & Elkot, M. A.", v: "International Journal of Interactive Mobile Technologies (iJIM), 18(13), 179–194", l: DOI + "10.3991/ijim.v18i13.48109", b: "Scopus Q2", q: "Q2" },
    { y: 2024, t: "Exploring Self-Efficacy in Special Education: A Comparative Study of Teachers for Intellectual Disabilities and Autism Spectrum Disorder", a: "Youssif, E., AbdAlgane, M., Ali, R., & Elkot, M. A.", v: "Kurdish Studies, 12(1), 4234–4248", l: "https://kurdishstudies.net/menuscript/index.php/KS/article/view/1907", b: "Scopus Q1", q: "Q1" },
    { y: 2024, t: "Development of a Virtual Laboratory Based on the Interaction Between the Level of Educational Support Density and Motivation for Achievement in Accordance with the Flipped Classroom Strategy and its Impact on the Development of Mathematics Problem-Solving Skills of Primary Students", a: "Mahin, E., & Elkot, M. A.", v: "Arab Society for Educational Technology, 1(15)", l: DOI + "10.21608/tessj.2024.354199" },
    { y: 2024, t: "Designing of Digital Storytelling Based on Varied Narration Types (Single Narrator – Multi Narrators), and its Impact on Innovative Thinking Skills and Motivation Towards Learning Among Primary Students", a: "Fahd, N., & Elkot, M. A.", v: "Journal of Educational Technology and Digital Learning, 15(5)", l: "https://jetdl.journals.ekb.eg/article_361036.html" },
    { y: 2024, t: "The Effect of Different Digital Storytelling (Case-Based / Scenario-Based) on Computational Thinking Skills and Attitudes Towards Elementary School Students", a: "Alaqeel, M., & Elkot, M. A.", v: "International Journal of E-Learning, 3(12)", l: DOI + "10.21608/ijel.2024.353623" },
    { y: 2024, t: "The Effect of the Different Timing of Presenting the Digital Story on the Development of the Visual Thinking Skills of the Kindergarten Child", a: "Al-Rashidi, M., & Elkot, M. A.", v: "Journal of Specific Educational Sciences, 27, 135–181", l: "https://jeor.journals.ekb.eg/article_382085.html" },
    { y: 2023, t: "The Effectiveness of a Virtual Environment Based on Gamification in Developing the Achievement of the Sixth Grader", a: "Alhikan, H. E., & Elkot, M. A.", v: "Journal of Specific Educational Sciences, 18, 97–128", l: DOI + "10.21608/sjsep.2023.329375" },
    { y: 2022, t: "The Effect of Using (2D-3D) Augmented Reality Visuals on the Development of Science Fiction for Second-Grade Secondary Students in Physics Course", a: "Dosan, M., & Elkot, M. A.", v: "Journal of Specific Educational Sciences, Tanta University, 15(1–36)", l: DOI + "10.21608/sjsep.2022.257148" },
    { y: 2020, t: "Using Gamification Based on Problem-Solving Strategies to Promote Students' Performance in the Network Security Course", a: "Elkot, M. A.", v: "International Journal of Advanced Science and Technology, 29(04)", l: "http://sersc.org/journals/index.php/IJAST/article/view/28082", b: "Scopus Q4", q: "Q4" },
    { y: 2020, t: "The Effect of a Flipped Learning Pedagogical Model Enhanced with a Mobile Application on Students' Performance and Motivation", a: "Aboraya, W. A., & Elkot, M. A.", v: "International Journal of Scientific & Technology Research, 9(07), 50–56", b: "Scopus Q3", q: "Q3" },
    { y: 2020, t: "Enhancing Self-Regulated Learning Strategy via Handheld Devices for Improving English Writing Skills and Motivation", a: "Elkot, M. A., & Ali, R.", v: "International Journal of Information and Education Technology, 10(11), 805–812", l: DOI + "10.18178/ijiet.2020.10.11.1462", b: "Scopus Q2", q: "Q2" },
    { y: 2019, t: "Embedding Adaptation Levels within Intelligent Tutoring Systems for Developing Programming Skills and Improving Learning Efficiency", a: "Elkot, M. A.", v: "International Journal of Advanced Computer Science and Applications (IJACSA), 10(12), 82–87", l: DOI + "10.14569/IJACSA.2019.0101211", b: "Scopus Q3 · ISI", q: "Q3" },
    { y: 2017, t: "A Network-Based Peer Evaluation Strategy", a: "Alket, M. A.", v: "International Journal of Modern Education and Computer Science (IJMECS), 9(4), 32", l: DOI + "10.5815/ijmecs.2017.04.04", b: "Scopus Q1", q: "Q1" },
    { y: 2016, t: "Developing a Mobile Application to Support Students' Learning within the Flipped Learning Pedagogical Model", a: "Aboraya, W. A., & Alket, M. A.", v: "2016 WEI International Academic Conference, Barcelona University, Spain, 7–9 March 2016", b: "Conference" },
    { y: 2015, t: "A Framework for Developing and Designing Network-Based Electronic Assessments", a: "Alket, M. A.", v: "The First International Conference of the Faculty of Education, University of Al-Baha, 12–15 April 2015", b: "Conference" }
  ];

  var list = document.getElementById("pubList");
  var countEl = document.getElementById("pubCount");

  function matches(p, f) {
    if (f === "all") return true;
    if (f === "Q1" || f === "Q2") return p.q === f;
    if (f === "Q3Q4") return p.q === "Q3" || p.q === "Q4";
    if (f === "other") return !p.q;
    return true;
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function render(filter) {
    var shown = pubs.filter(function (p) { return matches(p, filter); });
    list.textContent = "";
    shown.forEach(function (p) {
      var li = el("li", "pub");
      li.appendChild(el("div", "yr", String(p.y)));
      var body = el("div");
      body.appendChild(el("div", "ttl", p.t));
      body.appendChild(el("div", "aut", p.a));
      body.appendChild(el("div", "ven", p.v));
      if (p.b || p.l) {
        var row = el("div", "row");
        if (p.b) row.appendChild(el("span", "badge", p.b));
        if (p.l) {
          var a = el("a", "lnk", "View article ↗");
          a.href = p.l;
          a.target = "_blank";
          a.rel = "noopener";
          row.appendChild(a);
        }
        body.appendChild(row);
      }
      li.appendChild(body);
      list.appendChild(li);
    });
    countEl.textContent = shown.length + " of " + pubs.length;
  }

  var chips = document.querySelectorAll(".chip-btn");
  chips.forEach(function (btn) {
    btn.addEventListener("click", function () {
      chips.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      render(btn.getAttribute("data-filter"));
    });
  });
  render("all");

  /* ---------- Theme toggle ---------- */
  var root = document.documentElement;
  var toggle = document.getElementById("themeToggle");
  function isDark() {
    var t = root.getAttribute("data-theme");
    if (t) return t === "dark";
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  toggle.addEventListener("click", function () {
    var next = isDark() ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  /* ---------- Mobile menu ---------- */
  var nav = document.getElementById("nav");
  var menuBtn = document.getElementById("menuToggle");
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- Active nav link on scroll ---------- */
  var links = Array.prototype.slice.call(nav.querySelectorAll("a"));
  var map = {};
  links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          links.forEach(function (l) { l.classList.remove("active"); });
          map[en.target.id].classList.add("active");
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    Object.keys(map).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) io.observe(s);
    });
  }

  /* ---------- Footer year ---------- */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
