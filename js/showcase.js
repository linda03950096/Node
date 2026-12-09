(function () {
  const cfg = window.SHOWCASE || { playVideo: "", list: [] };
  const body = document.body;
  const tabs = document.querySelectorAll(".sc-tab");
  const playView = document.getElementById("playView");
  const playVideo = document.getElementById("playVideo");
  const listView = document.getElementById("listView");
  const listInner = document.getElementById("listInner");
  const isVideo = (f) => /\.(mp4|webm|mov|m4v)$/i.test(f);
  const src = (f) => "media/" + f;

  // ---------- ▶ 메인 영상 (소리와 함께 반복 재생) ----------
  // 후보 파일 이름을 차례로 시도해서 처음으로 열리는 영상을 사용
  const soundBtn = document.getElementById("soundBtn");
  const candidates = [].concat(cfg.playVideo || []).filter(Boolean);
  let hasMain = false;

  function updateSoundBtn() {
    soundBtn.hidden = !hasMain || body.dataset.mode !== "play";
    soundBtn.classList.toggle("is-muted", playVideo.muted);
    soundBtn.setAttribute("aria-label", playVideo.muted ? "소리 켜기" : "소리 끄기");
  }

  // 브라우저는 '사용자가 누르기 전' 소리 자동재생을 막기 때문에:
  // 소리 켜고 재생 시도 → 막히면 소리 없이 재생 + '소리 켜기' 버튼 표시 → 아무 곳이나 누르면 소리 켜짐
  function playMain(withSound) {
    if (!hasMain) return;
    playVideo.muted = !withSound;
    playVideo.play().catch(() => {
      playVideo.muted = true;
      playVideo.play().catch(() => {});
    }).finally(updateSoundBtn);
    updateSoundBtn();
  }

  function tryCandidate(i) {
    if (i >= candidates.length) return; // 영상 없음 → 로고만
    playVideo.src = src(candidates[i]);
    playVideo.onerror = () => tryCandidate(i + 1);
    playVideo.onloadeddata = () => {
      playVideo.onerror = null;
      hasMain = true;
      playView.classList.add("has-video");
      playVideo.classList.add("ready");
      if (body.dataset.mode === "play") playMain(true);
    };
    playVideo.load();
  }
  tryCandidate(0);

  let userMuted = false;   // 사용자가 직접 소리를 끈 경우엔 자동으로 다시 켜지 않음
  let firstTouch = true;
  soundBtn.addEventListener("click", () => {
    firstTouch = false;
    playVideo.muted = !playVideo.muted;
    userMuted = playVideo.muted;
    if (playVideo.paused) playVideo.play().catch(() => {});
    updateSoundBtn();
  });
  // 페이지 어디든 처음 누르면 (▶ 모드일 때) 소리 켜기
  document.addEventListener("pointerdown", (e) => {
    if (!firstTouch || e.target.closest("#soundBtn")) return;
    firstTouch = false;
    if (hasMain && body.dataset.mode === "play" && playVideo.muted && !userMuted) {
      playVideo.muted = false;
      updateSoundBtn();
    }
  });

  // ---------- ☰ 목록 (넣은 순서대로) ----------
  const items = (cfg.list || []).filter(Boolean);
  listView.classList.toggle("is-empty", items.length === 0 && !cfg.prototype);
  // 설명 장면(영어+한글) 만들기
  const h = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };
  const textBlock = (o) => {
    const t = h("div", "st-text");
    if (o.label) t.appendChild(h("p", "st-label", o.label));
    if (o.title) t.appendChild(h("h2", "st-title", o.title));
    const body = h("div", "st-body");
    if (o.en) body.appendChild(h("p", "st-en", o.en));
    if (o.ko) body.appendChild(h("p", "st-ko", o.ko));
    t.appendChild(body);
    return t;
  };
  const pic = (f) => {
    const im = document.createElement("img");
    im.src = src(f); im.alt = ""; im.loading = "lazy"; im.decoding = "async";
    return im;
  };
  function buildStory(o) {
    const sec = h("section", "sc-item st st--" + (o.layout || "split") + (o.flip ? " st-flip" : ""));
    if (o.layout === "center") {
      if (o.label) sec.appendChild(h("p", "st-label", o.label));
      if (o.logo) { const l = document.createElement("img"); l.src = o.logo; l.alt = "Node"; l.className = "st-logo"; sec.appendChild(l); }
      const body = h("div", "st-body");
      if (o.en) body.appendChild(h("p", "st-en", o.en));
      if (o.ko) body.appendChild(h("p", "st-ko", o.ko));
      sec.appendChild(body);
      return sec;
    }
    sec.appendChild(textBlock(o));
    if (o.layout === "steps") {
      const row = h("ol", "st-steps");
      (o.steps || []).forEach((s, i) => {
        const li = h("li", "st-step");
        li.appendChild(h("span", "st-num", String(i + 1)));
        li.appendChild(h("p", "st-en", s.en));
        li.appendChild(h("p", "st-ko", s.ko));
        const fig = h("div", "st-step-pic"); fig.appendChild(pic(s.image));
        li.appendChild(fig);
        row.appendChild(li);
      });
      sec.appendChild(row);
      return sec;
    }
    const card = h("figure", "st-card");
    if (o.bg) card.style.background = o.bg;            // 그림 배경색과 카드 색을 맞춤
    if (o.fill) card.classList.add("st-card--fill");    // 그림이 카드를 꽉 채움
    if (o.image) card.appendChild(pic(o.image));
    if (o.caption) {
      const cap = h("figcaption", "st-cap");
      cap.appendChild(h("span", "st-en", o.caption.en));
      cap.appendChild(h("span", "st-ko", o.caption.ko));
      card.appendChild(cap);
    }
    if (o.plus) {
      const plus = h("div", "st-plus");
      plus.appendChild(h("span", "st-plus-mark", "+"));
      const w = h("div", "st-plus-words");
      w.appendChild(h("strong", "", o.plus.en));
      w.appendChild(h("span", "", o.plus.ko));
      plus.appendChild(w);
      card.appendChild(plus);
    }
    sec.appendChild(card);
    return sec;
  }

  items.forEach((f, i) => {
    if (typeof f === "object") { listInner.appendChild(buildStory(f)); return; }
    const wrap = document.createElement("div");
    wrap.className = "sc-item";
    let el;
    if (isVideo(f)) {
      el = document.createElement("video");
      el.muted = true;
      el.loop = true;
      el.playsInline = true;
      el.preload = "metadata";
      el.setAttribute("muted", "");
      el.setAttribute("playsinline", "");
      el.dataset.autoplay = "1";
    } else {
      el = document.createElement("img");
      el.alt = "";
      el.decoding = "async";
      el.loading = i < 2 ? "eager" : "lazy";
    }
    el.src = src(f);
    wrap.appendChild(el);
    listInner.appendChild(wrap);
  });

  // 맨 아래: 직접 눌러볼 수 있는 프로토타입
  if (cfg.prototype) {
    const sec = document.createElement("section");
    sec.className = "sc-item sc-proto";
    const frame = document.createElement("iframe");
    frame.src = cfg.prototype;
    frame.title = "산디종 인터랙티브 프로토타입";
    frame.loading = "lazy";
    frame.setAttribute("allowtransparency", "true");
    sec.appendChild(frame);
    listInner.appendChild(sec);
  }

  // 화면에 들어오면 등장 + 영상 재생, 나가면 영상 일시정지
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const v = e.target.querySelector("video");
      if (e.isIntersecting) {
        e.target.classList.add("in");
        if (v && body.dataset.mode === "list") v.play().catch(() => {});
      } else if (v) {
        v.pause();
      }
    });
  }, { threshold: 0.15 });
  listInner.querySelectorAll(".sc-item").forEach((n) => io.observe(n));

  // ---------- 탭 전환 ----------
  function setMode(mode) {
    body.dataset.mode = mode;
    tabs.forEach((t) => t.setAttribute("aria-selected", String(t.dataset.target === mode)));
    if (mode === "play") {
      listInner.querySelectorAll("video").forEach((v) => v.pause());
      // ▶ 탭을 누른 건 사용자 동작이라 소리와 함께 처음부터 재생 가능
      if (hasMain) { playVideo.currentTime = 0; playMain(!userMuted); }
    } else {
      playVideo.pause();
      window.scrollTo(0, 0);
      listInner.querySelectorAll(".sc-item.in video").forEach((v) => v.play().catch(() => {}));
    }
    updateSoundBtn();
    try { history.replaceState(null, "", "#" + mode); } catch (_) {}
  }
  tabs.forEach((t) => t.addEventListener("click", () => setMode(t.dataset.target)));

  // 주소 끝이 #list 면 목록으로 시작
  setMode(location.hash === "#list" ? "list" : "play");
})();
