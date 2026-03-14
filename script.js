// Wait until page loads
document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("startBtn");
  const candlesSection = document.getElementById("candles");
  const gallery = document.getElementById("gallery");
  const spell = document.getElementById("spell");
  const final = document.getElementById("final");

  const candles = document.querySelectorAll(".candle");
  const candleMessage = document.getElementById("candleMessage");

  const sealBtn = document.getElementById("sealBtn");
  const loveMessage = document.getElementById("loveMessage");

  let litCount = 0;

  // Messages for each candle
  const candleTexts = {
    1: "✨ The first flame to remembers the moment we first met.",
    2: "💜 The second flame for every laugh, joy, and tear we shared.",
    3: "🔮 The third flame shines for the future we will create together and forever baby.",
  };

  // Begin ritual button
  if (startBtn) {
    startBtn.addEventListener("click", () => {
      candlesSection.classList.remove("hidden");

      candlesSection.scrollIntoView({
        behavior: "smooth",
      });
    });
  }

  // Candle click events
  candles.forEach((candle) => {
    candle.addEventListener("click", () => {
      const id = candle.dataset.id;

      // prevent relighting same candle
      if (!candle.classList.contains("lit")) {
        candle.classList.add("lit");

        litCount++;

        // show message
        candleMessage.innerText = candleTexts[id];
        candleMessage.classList.add("show");
      }

      // if all candles lit unlock rest
      if (litCount === 3) {
        setTimeout(() => {
          // reveal sections
          gallery.classList.remove("hidden");
          spell.classList.remove("hidden");
          final.classList.remove("hidden");

          // trigger gallery animation
          setTimeout(() => {
            gallery.classList.add("show");
          }, 50);

          // smooth scroll to gallery
          gallery.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 2000);
      }
    });
  });

  // Final seal spell button
  if (sealBtn) {
    sealBtn.addEventListener("click", () => {
      loveMessage.innerText =
        "Happy 3 months baby, and counting on endlessly...forever ❤️";
    });
  }
});
