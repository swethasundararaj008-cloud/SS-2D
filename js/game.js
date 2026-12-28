(() => {
  "use strict";

  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");
  const startScreen = document.getElementById("startScreen");
  const gameOverScreen = document.getElementById("gameOverScreen");
  const instructionsScreen = document.getElementById("instructionsScreen");
  const exitScreen = document.getElementById("exitScreen");
  const startButton = document.getElementById("startButton");
  const instructionsButton = document.getElementById("instructionsButton");
  const backButton = document.getElementById("backButton");
  const exitButton = document.getElementById("exitButton");
  const backFromExitButton = document.getElementById("backFromExitButton");
  const restartButton = document.getElementById("restartButton");
  const soundButton = document.getElementById("soundButton");
  const soundIcon = document.getElementById("soundIcon");
  const soundLabel = document.getElementById("soundLabel");
  const healthBar = document.getElementById("healthBar");
  const staminaBar = document.getElementById("staminaBar");
  const timerElement = document.getElementById("timer");
  const footerTimer = document.getElementById("footerTimer");
  const suppliesElement = document.getElementById("supplies");
  const resultEyebrow = document.getElementById("resultEyebrow");
  const resultTitle = document.getElementById("resultTitle");
  const resultMessage = document.getElementById("resultMessage");

  const WORLD = { width: 960, height: 540 };
  const GAME_DURATION = 90;
  const SUPPLY_GOAL = 5;
  const keys = new Set();
  let state = "menu";
  let lastTime = 0;
  let elapsed = 0;
  let health = 100;
  let stamina = 100;
  let supplies = 0;
  let soundEnabled = true;
  let audioContext;
  let player;
  let enemies = [];
  let pickups = [];
  let particles = [];
  let ripples = [];

  const random = (min, max) => Math.random() * (max - min) + min;
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

  function resizeCanvas() {
    const ratio = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.round(rect.width * ratio);
    canvas.height = Math.round(rect.height * ratio);
    ctx.setTransform(canvas.width / WORLD.width, 0, 0, canvas.height / WORLD.height, 0, 0);
  }

  function resetGame() {
    elapsed = 0;
    health = 100;
    stamina = 100;
    supplies = 0;
    particles = [];
    ripples = [];
    player = {
      x: WORLD.width / 2,
      y: WORLD.height / 2,
      radius: 15,
      speed: 155,
      angle: 0,
      invulnerable: 0,
    };
    enemies = [
      createEnemy(120, 120, "gator"),
      createEnemy(810, 420, "gator"),
      createEnemy(780, 100, "snake"),
      createEnemy(150, 440, "snake"),
    ];
    pickups = Array.from({ length: 8 }, (_, index) => createPickup(index));
    updateHud();
  }

  function createEnemy(x, y, type) {
    return {
      x,
      y,
      radius: type === "gator" ? 23 : 12,
      type,
      angle: random(0, Math.PI * 2),
      wanderAngle: random(0, Math.PI * 2),
      speed: type === "gator" ? 42 : 58,
      phase: random(0, 10),
    };
  }

  function createPickup(index) {
    let x;
    let y;
    do {
      x = random(60, WORLD.width - 60);
      y = random(70, WORLD.height - 60);
    } while (Math.hypot(x - WORLD.width / 2, y - WORLD.height / 2) < 160);

    return {
      x,
      y,
      radius: 11,
      type: index % 3 === 0 ? "medkit" : "crate",
      phase: random(0, Math.PI * 2),
      collected: false,
    };
  }

  function startGame() {
    resetGame();
    state = "playing";
    startScreen.classList.add("hidden");
    gameOverScreen.classList.add("hidden");
    lastTime = performance.now();
    tone(220, 0.08, "square");
  }

  function finishGame(won) {
    if (state !== "playing") return;
    state = "ended";
    resultEyebrow.textContent = won ? "RESCUE CONFIRMED" : "THE SWAMP WON";
    resultTitle.textContent = won ? "You survived" : "You didn't make it";
    resultMessage.textContent = won
      ? `You escaped with ${supplies} supply${supplies === 1 ? "" : "ies"} collected.`
      : "The swamp keeps its secrets. Try another route.";
    gameOverScreen.classList.remove("hidden");
    tone(won ? 440 : 110, won ? 0.25 : 0.45, won ? "sine" : "sawtooth");
  }

  function tone(frequency, duration, type) {
    if (!soundEnabled) return;
    try {
      audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = type;
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.045, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
      oscillator.connect(gain).connect(audioContext.destination);
      oscillator.start();
      oscillator.stop(audioContext.currentTime + duration);
    } catch {
      soundEnabled = false;
    }
  }

  function update(dt) {
    elapsed += dt;
    const remaining = Math.max(0, GAME_DURATION - elapsed);
    if (remaining <= 0) {
      finishGame(supplies >= SUPPLY_GOAL);
      return;
    }

    player.invulnerable = Math.max(0, player.invulnerable - dt);
    const left = keys.has("ArrowLeft") || keys.has("KeyA");
    const right = keys.has("ArrowRight") || keys.has("KeyD");
    const up = keys.has("ArrowUp") || keys.has("KeyW");
    const down = keys.has("ArrowDown") || keys.has("KeyS");
    const sprinting = (keys.has("ShiftLeft") || keys.has("ShiftRight")) && stamina > 2;
    let dx = (right ? 1 : 0) - (left ? 1 : 0);
    let dy = (down ? 1 : 0) - (up ? 1 : 0);

    if (dx || dy) {
      const magnitude = Math.hypot(dx, dy);
      dx /= magnitude;
      dy /= magnitude;
      const speed = player.speed * (sprinting ? 1.75 : 1);
      player.x = clamp(player.x + dx * speed * dt, 20, WORLD.width - 20);
      player.y = clamp(player.y + dy * speed * dt, 62, WORLD.height - 20);
      player.angle = Math.atan2(dy, dx);
      stamina = clamp(stamina - (sprinting ? 34 : -17) * dt, 0, 100);
    } else {
      stamina = clamp(stamina + 17 * dt, 0, 100);
    }

    for (const enemy of enemies) updateEnemy(enemy, dt);
    for (const pickup of pickups) {
      if (!pickup.collected && distance(player, pickup) < player.radius + pickup.radius + 5) {
        pickup.collected = true;
        supplies++;
        health = clamp(health + (pickup.type === "medkit" ? 24 : 8), 0, 100);
        burst(pickup.x, pickup.y, pickup.type === "medkit" ? "#df5c45" : "#b9ef45", 14);
        tone(pickup.type === "medkit" ? 520 : 380, 0.12, "sine");
      }
    }

    for (const enemy of enemies) {
      if (distance(player, enemy) < player.radius + enemy.radius && player.invulnerable <= 0) {
        health = clamp(health - (enemy.type === "gator" ? 28 : 15), 0, 100);
        player.invulnerable = 1.1;
        const pushAngle = Math.atan2(player.y - enemy.y, player.x - enemy.x);
        player.x = clamp(player.x + Math.cos(pushAngle) * 35, 20, WORLD.width - 20);
        player.y = clamp(player.y + Math.sin(pushAngle) * 35, 62, WORLD.height - 20);
        burst(player.x, player.y, "#f06a43", 10);
        tone(95, 0.18, "sawtooth");
      }
    }

    if (health <= 0) finishGame(false);
    updateParticles(dt);
    updateHud();
  }

  function updateEnemy(enemy, dt) {
    const toPlayer = distance(enemy, player);
    const alertRange = enemy.type === "gator" ? 215 : 175;
    if (toPlayer < alertRange) {
      enemy.angle = Math.atan2(player.y - enemy.y, player.x - enemy.x);
    } else {
      enemy.wanderAngle += random(-1.1, 1.1) * dt;
      enemy.angle += Math.sin(enemy.wanderAngle) * dt * 0.7;
    }

    enemy.x += Math.cos(enemy.angle) * enemy.speed * dt;
    enemy.y += Math.sin(enemy.angle) * enemy.speed * dt;
    if (enemy.x < 24 || enemy.x > WORLD.width - 24) {
      enemy.angle = Math.PI - enemy.angle;
      enemy.x = clamp(enemy.x, 24, WORLD.width - 24);
    }
    if (enemy.y < 64 || enemy.y > WORLD.height - 24) {
      enemy.angle = -enemy.angle;
      enemy.y = clamp(enemy.y, 64, WORLD.height - 24);
    }
  }

  function burst(x, y, color, count) {
    for (let i = 0; i < count; i++) {
      particles.push({
        x,
        y,
        vx: random(-55, 55),
        vy: random(-55, 55),
        life: random(0.25, 0.7),
        maxLife: 0.7,
        color,
      });
    }
  }

  function updateParticles(dt) {
    particles.forEach((particle) => {
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.life -= dt;
    });
    particles = particles.filter((particle) => particle.life > 0);
  }

  function updateHud() {
    healthBar.style.width = `${health}%`;
    staminaBar.style.width = `${stamina}%`;
    const remaining = Math.max(0, Math.ceil(GAME_DURATION - elapsed));
    const minutes = Math.floor(remaining / 60);
    const seconds = remaining % 60;
    const formatted = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    timerElement.textContent = formatted;
    footerTimer.textContent = formatted;
    suppliesElement.textContent = `${supplies} / ${SUPPLY_GOAL}`;
  }

  function draw() {
    ctx.clearRect(0, 0, WORLD.width, WORLD.height);
    drawSwamp();
    drawRipples();
    pickups.forEach(drawPickup);
    enemies.forEach(drawEnemy);
    drawPlayer();
    particles.forEach(drawParticle);
    drawVignette();
  }

  function drawSwamp() {
    const gradient = ctx.createLinearGradient(0, 0, 0, WORLD.height);
    gradient.addColorStop(0, "#173b2b");
    gradient.addColorStop(1, "#091912");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, WORLD.width, WORLD.height);

    ctx.globalAlpha = 0.16;
    ctx.fillStyle = "#76a566";
    for (let i = 0; i < 160; i++) {
      const x = (i * 97) % WORLD.width;
      const y = (i * 53) % WORLD.height;
      ctx.beginPath();
      ctx.arc(x, y, 1 + (i % 3), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.strokeStyle = "rgba(5, 18, 12, 0.75)";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(-20, 120);
    ctx.bezierCurveTo(240, 55, 310, 210, 540, 130);
    ctx.bezierCurveTo(760, 55, 820, 175, 990, 105);
    ctx.stroke();

    ctx.strokeStyle = "rgba(185, 239, 69, 0.09)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-20, 122);
    ctx.bezierCurveTo(240, 57, 310, 212, 540, 132);
    ctx.bezierCurveTo(760, 57, 820, 177, 990, 107);
    ctx.stroke();

    for (let i = 0; i < 22; i++) {
      const x = (i * 83 + 34) % WORLD.width;
      const y = 55 + ((i * 131) % (WORLD.height - 85));
      drawReed(x, y, i % 3);
    }
  }

  function drawReed(x, y, variant) {
    ctx.strokeStyle = variant === 0 ? "#4d7949" : "#355d3d";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 4, y - 15, x - 3, y - 32);
    ctx.moveTo(x + 3, y);
    ctx.quadraticCurveTo(x + 11, y - 13, x + 9, y - 27);
    ctx.stroke();
  }

  function drawRipples() {
    ripples.forEach((ripple) => {
      ctx.strokeStyle = `rgba(185, 239, 69, ${ripple.life * 0.16})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(ripple.x, ripple.y, ripple.radius, ripple.radius * 0.4, 0, 0, Math.PI * 2);
      ctx.stroke();
    });
  }

  function drawPickup(pickup) {
    if (pickup.collected) return;
    const bob = Math.sin(performance.now() / 300 + pickup.phase) * 3;
    ctx.save();
    ctx.translate(pickup.x, pickup.y + bob);
    ctx.shadowBlur = 18;
    ctx.shadowColor = pickup.type === "medkit" ? "#f06a43" : "#b9ef45";
    ctx.fillStyle = pickup.type === "medkit" ? "#d95d43" : "#b9ef45";
    ctx.fillRect(-9, -9, 18, 18);
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#07120c";
    if (pickup.type === "medkit") {
      ctx.fillRect(-2, -6, 4, 12);
      ctx.fillRect(-6, -2, 12, 4);
    } else {
      ctx.fillRect(-5, -3, 10, 6);
    }
    ctx.restore();
  }

  function drawEnemy(enemy) {
    ctx.save();
    ctx.translate(enemy.x, enemy.y);
    ctx.rotate(enemy.angle);
    ctx.fillStyle = enemy.type === "gator" ? "#3d5f3f" : "#7b8b3e";
    ctx.beginPath();
    if (enemy.type === "gator") {
      ctx.ellipse(0, 0, enemy.radius * 1.25, enemy.radius * 0.62, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#9aaf54";
      ctx.beginPath();
      ctx.moveTo(20, -8);
      ctx.lineTo(37, 0);
      ctx.lineTo(20, 8);
      ctx.fill();
      ctx.fillStyle = "#e8efc8";
      ctx.fillRect(8, -7, 4, 3);
      ctx.fillRect(8, 4, 4, 3);
    } else {
      ctx.ellipse(0, 0, enemy.radius * 1.5, enemy.radius * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#d6de86";
      ctx.fillRect(8, -2, 5, 4);
    }
    ctx.restore();
  }

  function drawPlayer() {
    ctx.save();
    ctx.translate(player.x, player.y);
    ctx.rotate(player.angle);
    ctx.globalAlpha = player.invulnerable > 0 && Math.floor(player.invulnerable * 10) % 2 ? 0.45 : 1;
    ctx.fillStyle = "#d9e5da";
    ctx.beginPath();
    ctx.arc(0, 0, player.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1b3326";
    ctx.beginPath();
    ctx.arc(5, 0, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#b9ef45";
    ctx.fillRect(10, -3, 13, 6);
    ctx.restore();
  }

  function drawParticle(particle) {
    ctx.globalAlpha = clamp(particle.life / particle.maxLife, 0, 1);
    ctx.fillStyle = particle.color;
    ctx.fillRect(particle.x - 2, particle.y - 2, 4, 4);
    ctx.globalAlpha = 1;
  }

  function drawVignette() {
    const vignette = ctx.createRadialGradient(
      WORLD.width / 2,
      WORLD.height / 2,
      WORLD.height * 0.18,
      WORLD.width / 2,
      WORLD.height / 2,
      WORLD.width * 0.65
    );
    vignette.addColorStop(0, "rgba(0,0,0,0)");
    vignette.addColorStop(1, "rgba(0,0,0,0.48)");
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, WORLD.width, WORLD.height);
  }

  function frame(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.033);
    lastTime = now;
    if (state === "playing") update(dt);
    draw();
    requestAnimationFrame(frame);
  }

  function setKey(code, pressed) {
    if (pressed) keys.add(code);
    else keys.delete(code);
  }

  window.addEventListener("keydown", (event) => {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(event.code)) {
      event.preventDefault();
    }
    setKey(event.code, true);
  });
  window.addEventListener("keyup", (event) => setKey(event.code, false));
  window.addEventListener("blur", () => keys.clear());
  window.addEventListener("resize", resizeCanvas);

  document.querySelectorAll("[data-key]").forEach((button) => {
    const code = button.dataset.key;
    const press = (event) => {
      event.preventDefault();
      setKey(code, true);
    };
    const release = (event) => {
      event.preventDefault();
      setKey(code, false);
    };
    button.addEventListener("pointerdown", press);
    button.addEventListener("pointerup", release);
    button.addEventListener("pointercancel", release);
    button.addEventListener("pointerleave", release);
  });

  startButton.addEventListener("click", startGame);
  instructionsButton.addEventListener("click", () => {
    startScreen.classList.add("hidden");
    instructionsScreen.classList.remove("hidden");
    tone(280, 0.06, "sine");
  });
  backButton.addEventListener("click", () => {
    instructionsScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
  });
  exitButton.addEventListener("click", () => {
    window.close();
    window.setTimeout(() => {
      startScreen.classList.add("hidden");
      exitScreen.classList.remove("hidden");
    }, 250);
  });
  backFromExitButton.addEventListener("click", () => {
    exitScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
  });
  restartButton.addEventListener("click", startGame);
  soundButton.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundIcon.textContent = soundEnabled ? "♪" : "×";
    soundLabel.textContent = soundEnabled ? "ON" : "OFF";
    soundButton.setAttribute("aria-label", soundEnabled ? "Mute sound" : "Enable sound");
    if (soundEnabled) tone(320, 0.08, "sine");
  });

  resizeCanvas();
  resetGame();
  requestAnimationFrame(frame);
})();
