(function () {
  "use strict";

  var videos = window.VIDEOS || [];
  var grid = document.getElementById("grid");
  var player = document.getElementById("player");
  var playerVideo = document.getElementById("player-video");
  var playerCaption = document.getElementById("player-caption");
  var canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var lastFocus = null;

  document.getElementById("year").textContent = new Date().getFullYear();

  // ----- Build the video grid -----
  videos.forEach(function (v, i) {
    var card = document.createElement("button");
    card.type = "button";
    card.className = "card";
    card.setAttribute("data-open", String(i));
    card.setAttribute("aria-label", "Play: " + v.title);
    card.innerHTML =
      '<span class="card__media">' +
        '<video muted loop playsinline preload="none" poster="' + v.poster + '" aria-hidden="true"></video>' +
        '<span class="card__play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>' +
      "</span>" +
      '<span class="card__info">' +
        '<span class="card__tag">' + v.category + "</span>" +
        '<span class="card__title">' + v.title + "</span>" +
        '<span class="card__hook">' + v.hook + "</span>" +
      "</span>";
    grid.appendChild(card);

    // Hover preview on desktop only (muted, loads on first hover)
    if (canHover) {
      var preview = card.querySelector("video");
      card.addEventListener("mouseenter", function () {
        if (!preview.getAttribute("src")) preview.src = v.src;
        preview.play().catch(function () {});
        card.classList.add("is-playing");
      });
      card.addEventListener("mouseleave", function () {
        preview.pause();
        card.classList.remove("is-playing");
      });
    }
  });

  // ----- Video player (dialog) -----
  function openPlayer(i) {
    var v = videos[i];
    if (!v) return;
    lastFocus = document.activeElement;
    playerVideo.src = v.src;
    playerVideo.poster = v.poster;
    playerCaption.textContent = v.category + " · " + v.title;
    player.showModal();
    playerVideo.muted = false;
    playerVideo.play().catch(function () {});
  }

  function closePlayer() {
    playerVideo.pause();
    playerVideo.removeAttribute("src");
    playerVideo.load();
    if (player.open) player.close();
  }

  document.addEventListener("click", function (e) {
    var opener = e.target.closest("[data-open]");
    if (opener) openPlayer(Number(opener.getAttribute("data-open")));
  });

  document.getElementById("player-close").addEventListener("click", closePlayer);

  // Click on the backdrop closes
  player.addEventListener("click", function (e) {
    if (e.target === player) closePlayer();
  });

  // Esc closes (native), make sure video stops and focus returns
  player.addEventListener("close", function () {
    playerVideo.pause();
    if (lastFocus) lastFocus.focus();
  });

  // ----- Gentle fade-in on scroll -----
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var items = document.querySelectorAll(".section__head, .card, .niche, .perks, .contact");
    items.forEach(function (el) { el.classList.add("reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    items.forEach(function (el) { io.observe(el); });
  }
})();
