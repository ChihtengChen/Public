/* 影音節錄：特別單元與全書導覽（Cloudflare Stream） */
(function () {
  const HOST = "https://customer-a0y7846gpz552jlp.cloudflarestream.com/";
  const UNITS = [
    { g: "陳慧娟執行長分享", id: "special", no: "★", t: "陳慧娟執行長專題：物流雙軸轉型", sp: "陳慧娟執行長", d: "8:34", uid: "57a2f2ebef1688176de63100b2be0a6f" },
    { g: "全書架構導覽", id: "guide", no: "00", t: "作者對全書架構導覽（以系統思維邁向雙軸轉型）", sp: "作者 Allen 老師（陳志騰）", d: "8:01", uid: "8b65245fd324d00b2b3dd67b85b9525d" }
  ];
  const PLAY = UNITS.filter(u => u.uid);
  const $ = id => document.getElementById(id);
  if (!$("video-list")) return;
  let cur = null;

  function build() {
    let html = "", g = "";
    for (const u of UNITS) {
      if (u.g !== g) { g = u.g; html += `<div class="video-grp">${g}</div>`; }
      html += `<button type="button" class="video-item" data-id="${u.id}"><span class="no">${u.no}</span><span class="t">${u.t}</span><span class="d">${u.d}</span></button>`;
    }
    $("video-list").innerHTML = html;
    $("video-list").addEventListener("click", e => {
      const b = e.target.closest("button.video-item");
      if (b) go(b.dataset.id, true);
    });
  }

  function go(id, user) {
    const u = PLAY.find(x => x.id === id) || PLAY[0];
    if (cur === u.id) return;
    cur = u.id;
    $("video-frame").src = HOST + u.uid + "/iframe?poster=" +
      encodeURIComponent(HOST + u.uid + "/thumbnails/thumbnail.jpg?time=3s") + (user ? "&autoplay=true" : "");
    $("video-part").textContent = u.g;
    $("video-title").textContent = u.t;
    $("video-meta").textContent = "講者：" + u.sp + "　·　片長 " + u.d;
    if (user) history.replaceState(null, "", "#video-" + u.id);
    document.querySelectorAll("button.video-item").forEach(b => b.setAttribute("aria-current", b.dataset.id === u.id));
    const i = PLAY.indexOf(u);
    $("video-prev").disabled = i === 0;
    $("video-next").disabled = i === PLAY.length - 1;
  }

  function step(n) {
    const i = PLAY.findIndex(x => x.id === cur) + n;
    if (PLAY[i]) go(PLAY[i].id, true);
  }

  // 「影音節錄」連結：切回首頁頁籤並捲動到影音區
  function gotoVideos(e) {
    e.preventDefault();
    const home = document.querySelector('.nav-tab[data-tab="home"]');
    if (home && !home.classList.contains("active")) home.click();
    setTimeout(() => {
      $("home-videos").scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", "#home-videos");
    }, 50);
  }

  // 首屏「看全書導覽影片」：選好全書導覽單元，再捲到影音區（不自動播放）
  function gotoGuide(e) {
    e.preventDefault();
    go("guide", false);
    $("home-videos").scrollIntoView({ behavior: "smooth" });
    history.replaceState(null, "", "#video");
  }

  build();
  $("video-prev").onclick = () => step(-1);
  $("video-next").onclick = () => step(1);
  document.querySelectorAll(".js-goto-videos").forEach(a => a.addEventListener("click", gotoVideos));
  document.querySelectorAll(".js-goto-guide").forEach(a => a.addEventListener("click", gotoGuide));
  // 分享連結：#video（影音區）、#video-special、#video-guide 直接開啟對應單元
  const m = location.hash.match(/^#video-(\w+)$/);
  go(m ? m[1] : PLAY[0].id, false);
  if (m || location.hash === "#home-videos" || location.hash === "#video") setTimeout(() => $("home-videos").scrollIntoView(), 200);
})();
