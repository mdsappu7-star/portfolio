// src/usePortfolioEffects.js
import { useEffect } from "react";

export default function usePortfolioEffects() {
  useEffect(() => {
    const ac = new AbortController();
    const { signal } = ac;
    let revealTimer;

    // ⬇ unga <script>-la irukkura ellam (particles, tilt, flip reveal, fitCard) appadiye ingae
    /* Space particles */
    const canvas = document.getElementById("particles");
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let particles = [],
      w = 0,
      h = 0,
      frame = null;
    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(85, Math.floor((w * h) / 15000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.5 + 0.4,
        speed: Math.random() * 0.3 + 0.08,
        alpha: Math.random() * 0.45 + 0.12,
        drift: (Math.random() - 0.5) * 0.2,
      }));
    }
    function drawParticles() {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,211,75,${p.alpha})`;
        ctx.fill();
        if (!reduceMotion) {
          p.y -= p.speed;
          p.x += p.drift;
          if (p.y < -5) {
            p.y = h + 5;
            p.x = Math.random() * w;
          }
          if (p.x < 0) p.x = w;
          if (p.x > w) p.x = 0;
        }
      }
      if (!reduceMotion) frame = requestAnimationFrame(drawParticles);
    }
    resizeCanvas();
    drawParticles();
    let resizeTimer;
    window.addEventListener(
      "resize",
      () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          if (frame !== null) cancelAnimationFrame(frame);
          resizeCanvas();
          drawParticles();
        }, 120);
      },
      { signal },
    );

    /* Cursor-following gold light and subtle card tilt */
    const card = document.getElementById("portfolio");
    const canTilt =
      matchMedia("(hover: hover) and (pointer: fine)").matches && !reduceMotion;
    if (canTilt) {
      card.addEventListener(
        "pointermove",
        (event) => {
          const rect = card.getBoundingClientRect();
          const x = event.clientX - rect.left,
            y = event.clientY - rect.top;
          const rotateX = (y / rect.height - 0.5) * -24,
            rotateY = (x / rect.width - 0.5) * 22;

          card.style.setProperty("--mx", `${(x / rect.width) * 100}%`);
          card.style.setProperty("--my", `${(y / rect.height) * 100}%`);
          card.style.transform = `perspective(1500px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        },
        { signal },
      );

      card.addEventListener(
        "pointerleave",
        () => {
          card.style.transform = "";
          card.style.setProperty("--mx", "50%");
          card.style.setProperty("--my", "50%");
        },
        { signal },
      );
    }

    /* Reveal the portfolio card by flipping it down into place. */
    (function () {
      const portfolioCard = document.getElementById("portfolio");
      if (!portfolioCard) return;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      function revealPortfolio() {
        portfolioCard.classList.remove("flip-hidden");
        if (reduced) {
          portfolioCard.style.opacity = "1";
          portfolioCard.style.visibility = "visible";
          portfolioCard.style.transform = "none";
          return;
        }
        portfolioCard.classList.remove("flip-enter");
        void portfolioCard.offsetWidth;
        portfolioCard.classList.add("flip-enter");
        portfolioCard.addEventListener(
          "animationend",
          () => {
            portfolioCard.classList.remove("flip-enter");
            portfolioCard.style.opacity = "1";
            portfolioCard.style.visibility = "visible";
            portfolioCard.style.transform = "none";
          },
          { once: true, signal },
        );
      }
      if (document.readyState === "complete") {
        revealTimer = setTimeout(revealPortfolio, 450);
      } else {
        window.addEventListener(
          "load",
          () => {
            revealTimer = setTimeout(revealPortfolio, 450);
          },
          {
            once: true,
            signal,
          },
        );
      }
      let flipping = false;
      portfolioCard.addEventListener(
        "click",
        (event) => {
          /* Don't flip while using links, buttons, forms or the projects scroll */
          if (event.target.closest("a, button, form, .project-scroll")) return;
          if (
            flipping ||
            reduced ||
            portfolioCard.classList.contains("flip-hidden")
          )
            return;
          flipping = true;
          portfolioCard.classList.add("is-click-flipping");
          portfolioCard.addEventListener(
            "animationend",
            () => {
              portfolioCard.classList.remove("is-click-flipping");
              portfolioCard.style.transform = "";
              flipping = false;
            },
            { once: true, signal },
          );
        },
        { signal },
      );
    })();

    /* Default view size: card shows at 170% (same as browser zoom 170%).
         Change DEFAULT_ZOOM to make it bigger / smaller. It shrinks
         automatically on small screens so the card always fits. */
    (function () {
      const DEFAULT_ZOOM = 1.3;
      const CARD_W = 760;
      const CARD_H = 479;
      const GAP_W = 40;
      const GAP_H = 56;
      function fitCard() {
        let zoom = 1;
        if (window.innerWidth > 600) {
          zoom = Math.min(
            DEFAULT_ZOOM,
            (window.innerWidth - GAP_W) / CARD_W,
            (window.innerHeight - GAP_H) / CARD_H,
          );
          zoom = Math.max(1, zoom);
        }
        document.documentElement.style.setProperty(
          "--ui-zoom",
          zoom.toFixed(3),
        );
      }
      fitCard();
      window.addEventListener("resize", fitCard, { signal });
    })();

    return () => {
      ac.abort(); // { signal } potta ellaa listeners-um remove aagum
      cancelAnimationFrame(frame);
      clearTimeout(resizeTimer);
      clearTimeout(revealTimer);
    };
  }, []);
}
