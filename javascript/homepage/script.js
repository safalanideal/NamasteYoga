let currentPlaying = null;
let touchMoved = false;

const videoSection = document.querySelector(".video-learning-grid");

function stopPreview(card) {
  if (!card) return;

  const video = card.querySelector(".preview-video");
  if (!video) return;

  video.pause();
  video.currentTime = 0;
  card.classList.remove("playing");

  if (currentPlaying === card) {
    currentPlaying = null;
  }
}

function startPreview(card) {
  if (!card || currentPlaying === card) return;

  if (currentPlaying) {
    stopPreview(currentPlaying);
  }

  const video = card.querySelector(".preview-video");
  if (!video) return;

  video.muted = true;
  if (video.readyState === 0) {
    video.load();
  }

  card.classList.add("playing");
  video.play().catch(() => {});
  currentPlaying = card;
}

/* desktop hover delegation */
videoSection.addEventListener("mouseover", (e) => {
  if (window.innerWidth <= 768) return;

  const card = e.target.closest(".video-card");
  if (!card) return;

  startPreview(card);
});

videoSection.addEventListener("mouseout", (e) => {
  if (window.innerWidth <= 768) return;

  const card = e.target.closest(".video-card");
  if (!card) return;

  if (card.contains(e.relatedTarget)) return;

  stopPreview(card);
});

/* mobile: play the card that scrolls into view, no tap needed */
const mobileObserver = new IntersectionObserver(
  (entries) => {
    if (window.innerWidth > 768) return;

    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        startPreview(entry.target);
      } else if (currentPlaying === entry.target) {
        stopPreview(entry.target);
      }
    });
  },
  { threshold: 0.6 }
);

function observeCards() {
  videoSection
    .querySelectorAll(".video-card")
    .forEach((card) => mobileObserver.observe(card));
}

/* cards are rendered by videos.js on DOMContentLoaded,
   and re-rendered when the page changes */
document.addEventListener("DOMContentLoaded", observeCards);

new MutationObserver(observeCards).observe(videoSection, {
  childList: true,
  subtree: true,
});

/* mobile touch */
videoSection.addEventListener("touchstart", (e) => {
  if (window.innerWidth > 768) return;

  const card = e.target.closest(".video-card");
  if (!card) return;

  touchMoved = false;
  startPreview(card);
}, { passive: true });

videoSection.addEventListener("touchmove", () => {
  if (window.innerWidth > 768) return;
  touchMoved = true;
}, { passive: true });

videoSection.addEventListener("click", (e) => {
  if (window.innerWidth > 768) return;

  const card = e.target.closest(".video-card");
  if (!card) return;

  if (touchMoved) {
    e.preventDefault();
  }
});

/* stop when offscreen */
window.addEventListener("scroll", () => {
  if (window.innerWidth > 768) return;

  const rect = videoSection.getBoundingClientRect();

  const visible =
    rect.top < window.innerHeight &&
    rect.bottom > 0;

  if (!visible && currentPlaying) {
    stopPreview(currentPlaying);
  }
});
