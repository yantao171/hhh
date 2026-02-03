document.body.classList.add("has-js");

const igniteButton = document.getElementById("ignite");
const snowContainer = document.querySelector(".snow");
const starsContainer = document.querySelector(".stars");
const knownDurationEl = document.getElementById("knownDuration");
const distanceEl = document.getElementById("distance");
const countdownEl = document.getElementById("countdown");
const memoryCountEl = document.getElementById("memoryCount");
const timelineEl = document.getElementById("timeline");
const galleryEl = document.getElementById("gallery");
const modal = document.getElementById("modal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalNote = document.getElementById("modalNote");
const modalClose = document.getElementById("modalClose");
const flash = document.querySelector(".flash");
const songTitleEl = document.getElementById("songTitle");
const songStatusEl = document.getElementById("songStatus");
const audio = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const audioCard = document.querySelector(".audio-card");
const messageInput = document.getElementById("messageInput");
const saveMessageBtn = document.getElementById("saveMessage");
const messageHint = document.getElementById("messageHint");
const promiseList = document.getElementById("promiseList");
const treeStage = document.getElementById("treeStage");
const treeMessage = document.getElementById("treeMessage");
const clearTree = document.getElementById("clearTree");
const trailLayer = document.querySelector(".trail-layer");
let audioReady = false;

const config = {
  personName: "刘颖",
  knownSince: "2010-10-01",
  nextMeet: "2026-02-07T12:00:00",
  distanceKm: "2702",
  songTitle: "I LOVE YOU",
  songSrc: "assets/I%20LOVE%20YOU-43.mp3",
  timeline: [
    { date: "相识那年", title: "第一次记住你的名字", text: "那一刻开始，很多事情都不再一样。" },
    { date: "多年后", title: "克制的想念", text: "不打扰，却一直在心里。" },
    { date: "回家路上", title: "只想见你", text: "把南方的风，带到北方给你。" }
  ],
  gallery: [
    { title: "刚认识的时候", note: "最初的笑意，仍在眼里。", image: "assets/刚认识时候的照片.jpg" },
    { title: "现在", note: "时间把温柔留下。", image: "assets/现在的照片.jpg" },
    { title: "书页边", note: "翻到的那一页，刚好是你。", bg: "linear-gradient(160deg, rgba(255, 211, 107, 0.6), rgba(17, 24, 45, 0.2))" },
    { title: "老照片", note: "时间很久，但依旧清晰。", bg: "linear-gradient(160deg, rgba(181, 143, 255, 0.55), rgba(17, 24, 45, 0.2))" },
    { title: "风里的话", note: "没说出口，也都懂。", bg: "linear-gradient(160deg, rgba(255, 164, 120, 0.6), rgba(17, 24, 45, 0.2))" },
    { title: "北方夜", note: "天很冷，心很热。", bg: "linear-gradient(160deg, rgba(120, 200, 255, 0.55), rgba(17, 24, 45, 0.2))" }
  ],
  promises: [
    { title: "第一眼就见到你", text: "落地后的第一条消息，只给你。" },
    { title: "陪你看北方的风", text: "把南方的温度带过去。" },
    { title: "把故事慢慢讲完", text: "一起把未来写成日常。" }
  ],
  defaultMessage: "简单的思维，淡定的心境，不含物欲的理念，满足的心态。拥有就是幸福。放慢脚步，让幸福跟上。",
  treeOrnaments: [
    { tree: "left", x: "48%", y: "22%", note: "南方的风，替我先到你身边。" },
    { tree: "left", x: "35%", y: "35%", note: "我们认识很久，心意却更稳。" },
    { tree: "left", x: "60%", y: "46%", note: "回家的路，会有我走过的痕迹。" },
    { tree: "left", x: "44%", y: "60%", note: "克制不是冷淡，是想把最好留给你。" },
    { tree: "right", x: "52%", y: "24%", note: "北方的雪，落在你的城市。" },
    { tree: "right", x: "38%", y: "38%", note: "等我到临河，我们慢慢说话。" },
    { tree: "right", x: "62%", y: "48%", note: "灯光亮起时，我也在路上。" },
    { tree: "right", x: "46%", y: "62%", note: "愿你点亮的每一颗，都回到你。" }
  ],
  treePhotos: [
    { tree: "left", x: "26%", y: "52%", rotate: "-8deg", title: "最初的我们", note: "第一次相识的那年。", image: "assets/刚认识时候的照片.jpg" },
    { tree: "right", x: "72%", y: "50%", rotate: "8deg", title: "现在", note: "走过很多年，心意更笃定。", image: "assets/现在的照片.jpg" }
  ],
  treeFinalMessage: "你点亮了两座城市之间的冬夜。"
};

const addSparkles = () => {
  if (document.querySelector(".sparkle")) {
    return;
  }

  for (let i = 0; i < 18; i += 1) {
    const sparkle = document.createElement("span");
    sparkle.className = "sparkle";
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.top = `${Math.random() * 100}%`;
    sparkle.style.animationDelay = `${Math.random() * 3}s`;
    sparkle.style.animationDuration = `${3 + Math.random() * 3}s`;
    document.body.appendChild(sparkle);
  }
};

const triggerFlash = () => {
  if (!flash) {
    return;
  }
  flash.classList.remove("flash-on");
  // Force reflow to restart animation
  void flash.offsetWidth;
  flash.classList.add("flash-on");
};

const createSnow = (count = 90) => {
  if (!snowContainer || snowContainer.children.length) {
    return;
  }

  for (let i = 0; i < count; i += 1) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = "❄";
    const size = 10 + Math.random() * 14;
    flake.style.setProperty("--size", `${size}px`);
    flake.style.fontSize = `${size}px`;
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.top = `${Math.random() * 100}%`;
    flake.style.opacity = `${0.5 + Math.random() * 0.5}`;
    flake.style.animationDuration = `${7 + Math.random() * 10}s, ${4 + Math.random() * 5}s`;
    flake.style.animationDelay = `${Math.random() * 6}s, ${Math.random() * 3}s`;
    snowContainer.appendChild(flake);
  }
};

const createStars = (count = 60) => {
  if (!starsContainer || starsContainer.children.length) {
    return;
  }

  for (let i = 0; i < count; i += 1) {
    const star = document.createElement("span");
    star.className = "star";
    const size = 1 + Math.random() * 2.5;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 4}s`;
    starsContainer.appendChild(star);
  }
};

const formatKnownDuration = (dateStr) => {
  if (!dateStr) {
    return "待设置";
  }
  const start = new Date(dateStr);
  if (Number.isNaN(start.getTime())) {
    return "待设置";
  }
  const now = new Date();
  let years = now.getFullYear() - start.getFullYear();
  const anniversary = new Date(start);
  anniversary.setFullYear(now.getFullYear());
  if (now < anniversary) {
    years -= 1;
  }
  const lastAnniversary = new Date(start);
  lastAnniversary.setFullYear(start.getFullYear() + Math.max(years, 0));
  const days = Math.max(0, Math.floor((now - lastAnniversary) / 86400000));
  return `${Math.max(years, 0)}年${days}天`;
};

const updateStats = () => {
  if (knownDurationEl) {
    knownDurationEl.textContent = formatKnownDuration(config.knownSince);
  }
  if (distanceEl) {
    distanceEl.textContent = config.distanceKm ? `约 ${config.distanceKm} km` : "待设置";
  }
  if (memoryCountEl) {
    memoryCountEl.textContent = String(config.gallery.length).padStart(2, "0");
  }
};

const updateCountdown = () => {
  if (!countdownEl) {
    return;
  }
  if (!config.nextMeet) {
    countdownEl.textContent = "待设置";
    return;
  }
  const target = new Date(config.nextMeet);
  if (Number.isNaN(target.getTime())) {
    countdownEl.textContent = "待设置";
    return;
  }
  const now = new Date();
  const diff = target - now;
  if (diff <= 0) {
    countdownEl.textContent = "正在靠近";
    return;
  }
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  const pad = (value) => String(value).padStart(2, "0");
  countdownEl.textContent = `${days}天 ${pad(hours)}小时 ${pad(minutes)}分 ${pad(seconds)}秒`;
};

const renderTimeline = () => {
  if (!timelineEl) {
    return;
  }
  timelineEl.innerHTML = "";
  config.timeline.forEach((item) => {
    const node = document.createElement("div");
    node.className = "timeline-item";
    node.innerHTML = `
      <span>${item.date}</span>
      <h4>${item.title}</h4>
      <p>${item.text}</p>
    `;
    timelineEl.appendChild(node);
  });
};

const openModal = (item) => {
  if (!modal || !modalImage || !modalTitle || !modalNote) {
    return;
  }
  if (item.image) {
    modalImage.src = item.image;
    modalImage.style.display = "block";
  } else {
    modalImage.src = "";
    modalImage.style.display = "none";
  }
  modalTitle.textContent = item.title;
  modalNote.textContent = item.note;
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
};

const closeModal = () => {
  if (!modal) {
    return;
  }
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
};

const renderGallery = () => {
  if (!galleryEl) {
    return;
  }
  galleryEl.innerHTML = "";
  config.gallery.forEach((item) => {
    const card = document.createElement("div");
    card.className = "gallery-item";
    const bg = item.image
      ? `linear-gradient(160deg, rgba(12, 18, 38, 0.2), rgba(12, 18, 38, 0.45)), url('${item.image}')`
      : item.bg;
    card.style.setProperty("--bg", bg);
    card.innerHTML = `
      <div class="gallery-item-content">
        <h4>${item.title}</h4>
        <p>${item.note}</p>
      </div>
    `;
    card.addEventListener("click", () => openModal(item));
    galleryEl.appendChild(card);
  });
};

const setupAudio = () => {
  if (!audio || !playBtn || !audioCard || !songTitleEl || !songStatusEl) {
    return;
  }
  audio.src = config.songSrc;
  audio.loop = true;
  songTitleEl.textContent = config.songTitle;

  audio.addEventListener("canplay", () => {
    audioReady = true;
    songStatusEl.textContent = "点击播放";
  });

  audio.addEventListener("error", () => {
    audioReady = false;
    songStatusEl.textContent = "未找到音乐文件";
  });

  playBtn.addEventListener("click", toggleAudio);

  audio.addEventListener("ended", () => {
    playBtn.textContent = "播放";
    audioCard.classList.remove("playing");
  });
};

const startAudio = async (source = "manual") => {
  if (!audio || !playBtn || !audioCard || !songStatusEl) {
    return;
  }
  if (!audioReady) {
    songStatusEl.textContent = "音乐加载中...";
  }
  if (!audio.paused) {
    return;
  }
  try {
    await audio.play();
    playBtn.textContent = "暂停";
    audioCard.classList.add("playing");
    if (source === "auto") {
      songStatusEl.textContent = "音乐已开启";
    }
  } catch (error) {
    songStatusEl.textContent = source === "auto"
      ? "浏览器阻止自动播放，请手动点击播放"
      : "无法播放，请检查文件";
  }
};

const toggleAudio = async () => {
  if (!audio || !playBtn || !audioCard) {
    return;
  }
  if (audio.paused) {
    await startAudio("manual");
  } else {
    audio.pause();
    playBtn.textContent = "播放";
    audioCard.classList.remove("playing");
  }
};

const setupMessage = () => {
  if (!messageInput || !saveMessageBtn || !messageHint) {
    return;
  }
  const saved = localStorage.getItem("loveMessage");
  if (saved) {
    messageInput.value = saved;
    messageHint.textContent = "已保存";
  } else if (config.defaultMessage) {
    messageInput.value = config.defaultMessage;
    messageHint.textContent = "已预置";
  }
  saveMessageBtn.addEventListener("click", () => {
    const value = messageInput.value.trim();
    if (!value) {
      messageHint.textContent = "先写一句话";
      return;
    }
    localStorage.setItem("loveMessage", value);
    messageHint.textContent = "已悄悄收好";
  });
};

const renderPromises = () => {
  if (!promiseList) {
    return;
  }
  promiseList.innerHTML = "";
  const saved = JSON.parse(localStorage.getItem("promiseState") || "{}");
  config.promises.forEach((item, index) => {
    const wrapper = document.createElement("label");
    wrapper.className = "promise-item";
    const checked = Boolean(saved[index]);
    wrapper.innerHTML = `
      <input type="checkbox" ${checked ? "checked" : ""} />
      <div>
        <h4>${item.title}</h4>
        <p>${item.text}</p>
      </div>
    `;
    const checkbox = wrapper.querySelector("input");
    checkbox.addEventListener("change", () => {
      saved[index] = checkbox.checked;
      localStorage.setItem("promiseState", JSON.stringify(saved));
    });
    promiseList.appendChild(wrapper);
  });
};

const renderTree = () => {
  if (!treeStage || !treeMessage) {
    return;
  }
  const left = treeStage.querySelector('[data-tree="left"]');
  const right = treeStage.querySelector('[data-tree="right"]');
  const leftPhotos = treeStage.querySelector('[data-tree-photo="left"]');
  const rightPhotos = treeStage.querySelector('[data-tree-photo="right"]');
  if (!left || !right) {
    return;
  }
  left.innerHTML = "";
  right.innerHTML = "";
  if (leftPhotos) {
    leftPhotos.innerHTML = "";
  }
  if (rightPhotos) {
    rightPhotos.innerHTML = "";
  }
  const active = new Set();
  const total = config.treeOrnaments.length;

  config.treeOrnaments.forEach((item, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ornament";
    btn.style.setProperty("--x", item.x);
    btn.style.setProperty("--y", item.y);
    btn.setAttribute("aria-label", "雪花球");
    btn.addEventListener("click", () => {
      if (!document.body.classList.contains("lit")) {
        treeMessage.textContent = "先点亮思念，雪树才会回应。";
        return;
      }
      btn.classList.toggle("active");
      if (btn.classList.contains("active")) {
        active.add(index);
      } else {
        active.delete(index);
      }
      treeMessage.textContent = active.size === total
        ? config.treeFinalMessage
        : item.note;
    });
    (item.tree === "right" ? right : left).appendChild(btn);
  });

  config.treePhotos.forEach((item) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "photo-ornament";
    card.style.setProperty("--x", item.x);
    card.style.setProperty("--y", item.y);
    card.style.setProperty("--r", item.rotate || "0deg");
    card.style.setProperty("--img", `url('${item.image}')`);
    card.setAttribute("aria-label", item.title);
    card.addEventListener("click", () => {
      if (!document.body.classList.contains("lit")) {
        treeMessage.textContent = "先点亮思念，雪树才会回应。";
        return;
      }
      openModal(item);
    });
    const target = item.tree === "right" ? rightPhotos : leftPhotos;
    target?.appendChild(card);
  });

  clearTree?.addEventListener("click", () => {
    active.clear();
    treeStage.querySelectorAll(".ornament").forEach((btn) => btn.classList.remove("active"));
    treeMessage.textContent = "移动鼠标让光跟随，点击雪花球读取心愿。";
  });
};

const setupTreeStage = () => {
  if (!treeStage) {
    return;
  }
  const trees = treeStage.querySelectorAll(".tree-wrap");
  let lastTrail = 0;
  const spawnTrail = (x, y) => {
    if (!trailLayer) {
      return;
    }
    const dot = document.createElement("span");
    dot.className = "trail-dot";
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
    trailLayer.appendChild(dot);
    dot.addEventListener("animationend", () => dot.remove());
  };
  const update = (event) => {
    if (!document.body.classList.contains("lit")) {
      return;
    }
    const rect = treeStage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const mx = Math.max(0, Math.min(1, x));
    const my = Math.max(0, Math.min(1, y));
    treeStage.style.setProperty("--mx", `${mx * 100}%`);
    treeStage.style.setProperty("--my", `${my * 100}%`);
    const tilt = (mx - 0.5) * 8;
    const lift = (0.5 - my) * 8;
    trees.forEach((tree, index) => {
      const dir = index % 2 === 0 ? 1 : -1;
      tree.style.setProperty("--tilt", `${tilt * dir}deg`);
      tree.style.setProperty("--lift", `${lift}px`);
    });

    const now = performance.now();
    if (now - lastTrail > 40) {
      lastTrail = now;
      spawnTrail(event.clientX - rect.left, event.clientY - rect.top);
    }
  };

  treeStage.addEventListener("mousemove", update);
  treeStage.addEventListener("mouseleave", () => {
    treeStage.style.setProperty("--mx", "50%");
    treeStage.style.setProperty("--my", "35%");
    trees.forEach((tree) => {
      tree.style.setProperty("--tilt", "0deg");
      tree.style.setProperty("--lift", "0px");
    });
  });
};

const observeSections = () => {
  const sections = document.querySelectorAll(".section");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { threshold: 0.15 }
  );
  sections.forEach((section) => observer.observe(section));
};

igniteButton?.addEventListener("click", () => {
  document.body.classList.add("lit");
  triggerFlash();
  addSparkles();
  igniteButton.textContent = "思念已送达";
  igniteButton.disabled = true;
  startAudio("auto");
});

modalClose?.addEventListener("click", closeModal);
modal?.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

createSnow();
createStars();
updateStats();
renderTimeline();
renderGallery();
setupAudio();
setupMessage();
renderPromises();
renderTree();
setupTreeStage();
observeSections();
setInterval(updateCountdown, 1000);
