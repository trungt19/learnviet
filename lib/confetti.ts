import confetti from "canvas-confetti";

export function celebrationBurst(): void {
  const duration = 2000;
  const end = Date.now() + duration;

  const frame = () => {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.7 },
      colors: ["#C62828", "#2E7D32", "#F9A825", "#F48FB1"],
    });
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.7 },
      colors: ["#C62828", "#2E7D32", "#F9A825", "#F48FB1"],
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  };

  frame();
}

export function smallBurst(): void {
  confetti({
    particleCount: 30,
    spread: 60,
    origin: { y: 0.7 },
    colors: ["#C62828", "#2E7D32", "#F9A825"],
  });
}
