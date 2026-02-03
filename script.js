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
const songTitleEl = document.getElementById("songTitle");
const songStatusEl = document.getElementById("songStatus");
const audio = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const audioCard = document.querySelector(".audio-card");
const messageInput = document.getElementById("messageInput");
const saveMessageBtn = document.getElementById("saveMessage");
const messageHint = document.getElementById("messageHint");
const promiseList = document.getElementById("promiseList");
const starsGame = document.getElementById("starsGame");
const gameResult = document.getElementById("gameResult");
let audioReady = false;

const config = {
  personName: "刘颖",
  knownSince: "2010-10-01",
  nextMeet: "2026-02-07T00:00:00",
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
  gameWords: ["多年", "克制", "深情", "回家", "见你", "以后"],
  gameResult: "我会回到老家，见你。"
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

const createSnow = (count = 90) => {
  if (!snowContainer || snowContainer.children.length) {
    return;
  }

  for (let i = 0; i < count; i += 1) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    const size = 2 + Math.random() * 5;
    flake.style.width = `${size}px`;
    flake.style.height = `${size}px`;
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.opacity = `${0.4 + Math.random() * 0.6}`;
    flake.style.animationDuration = `${6 + Math.random() * 8}s, ${3 + Math.random() * 4}s`;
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
  countdownEl.textContent = `${days}天 ${hours}小时 ${minutes}分`;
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

const setupGame = () => {
  if (!starsGame || !gameResult) {
    return;
  }
  starsGame.innerHTML = "";
  const revealed = new Set();
  config.gameWords.forEach((word, index) => {
    const btn = document.createElement("button");
    btn.className = "star-btn";
    btn.textContent = "点亮一颗星";
    btn.addEventListener("click", () => {
      if (revealed.has(index)) {
        return;
      }
      revealed.add(index);
      btn.classList.add("revealed");
      btn.textContent = word;
      if (revealed.size === config.gameWords.length) {
        gameResult.textContent = config.gameResult;
      } else {
        gameResult.textContent = "还差一点点";
      }
    });
    starsGame.appendChild(btn);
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
updateCountdown();
renderTimeline();
renderGallery();
setupAudio();
setupMessage();
renderPromises();
setupGame();
observeSections();
setInterval(updateCountdown, 60000);
