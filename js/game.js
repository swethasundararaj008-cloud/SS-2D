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
  const interactButton = document.getElementById("interactButton");
  const soundButton = document.getElementById("soundButton");
  const soundIcon = document.getElementById("soundIcon");
  const soundLabel = document.getElementById("soundLabel");
  const healthBar = document.getElementById("healthBar");
  const staminaBar = document.getElementById("staminaBar");
  const staminaStatus = document.getElementById("staminaStatus");
  const routeStatusElement = document.getElementById("routeStatus");
  const timerElement = document.getElementById("timer");
  const footerTimer = document.getElementById("footerTimer");
  const suppliesElement = document.getElementById("supplies");
  const scoreElement = document.getElementById("score");
  const resultEyebrow = document.getElementById("resultEyebrow");
  const resultTitle = document.getElementById("resultTitle");
  const resultMessage = document.getElementById("resultMessage");
  const resultSummary = document.getElementById("resultSummary");
  const summarySupplies = document.getElementById("summarySupplies");
  const summaryHealth = document.getElementById("summaryHealth");
  const summaryStamina = document.getElementById("summaryStamina");
  const summaryScore = document.getElementById("summaryScore");
  const progressionText = document.getElementById("progressionText");
  const levelLabel = document.getElementById("levelLabel");
  const objectivePanel = document.getElementById("objectivePanel");
  const objectiveTitle = document.getElementById("objectiveTitle");
  const objectiveSupplies = document.getElementById("objectiveSupplies");
  const objectiveSwitches = document.getElementById("objectiveSwitches");
  const objectiveHazards = document.getElementById("objectiveHazards");
  const objectiveStamina = document.getElementById("objectiveStamina");
  const objectiveExit = document.getElementById("objectiveExit");
  const objectiveSequence = document.getElementById("objectiveSequence");
  const poisonWarningElement = document.getElementById("poisonWarning");

  const WORLD = { width: 960, height: 540 };
  const WORLD_BOUNDS = { left: 26, right: 934, top: 26, bottom: 518 };
  const LEVEL_ONE = {
    name: "FORGOTTEN SWAMP",
    start: { x: 120, y: 270 },
    exit: { x: 845, y: 270, radius: 34 },
    safeRoute: [
      { x: 120, y: 270 },
      { x: 300, y: 330 },
      { x: 520, y: 340 },
      { x: 680, y: 330 },
      { x: 845, y: 270 },
    ],
    dangerRoute: [
      { x: 120, y: 270 },
      { x: 260, y: 180 },
      { x: 450, y: 120 },
      { x: 600, y: 180 },
      { x: 845, y: 270 },
    ],
    recoveryPoints: [
      { x: 365, y: 335, radius: 38, label: "CAMP A" },
      { x: 670, y: 330, radius: 38, label: "CAMP B" },
    ],
    pools: [
      { x: 315, y: 155, rx: 78, ry: 25 },
      { x: 650, y: 365, rx: 92, ry: 31 },
      { x: 520, y: 295, rx: 58, ry: 19 },
    ],
    switches: [
      { id: "level1_bridge", x: 485, y: 430, radius: 24, label: "ACTIVATE BRIDGE" },
      { id: "level1_gate", x: 720, y: 330, radius: 24, label: "OPEN GATE" },
    ],
    bridges: [
      { id: "level1_bridge", switchId: "level1_bridge", x: 360, y: 405, length: 176, width: 34, angle: 0, waterIndex: 0 },
    ],
    gates: [
      { id: "level1_gate", switchId: "level1_gate", x: 620, y: 270, width: 18, height: 86, angle: 0 },
    ],
  };
  const LEVEL_TWO = {
    name: "MIDNIGHT MARSH",
    start: { x: 105, y: 430 },
    exit: { x: 855, y: 105, radius: 34 },
    supplyGoal: 6,
    pickupCount: 10,
    staminaLimit: 72,
    exitHealth: 40,
    exitStamina: 18,
    safeRoute: [
      { x: 105, y: 430 },
      { x: 270, y: 390 },
      { x: 475, y: 315 },
      { x: 665, y: 210 },
      { x: 855, y: 105 },
    ],
    dangerRoute: [
      { x: 105, y: 430 },
      { x: 230, y: 240 },
      { x: 430, y: 150 },
      { x: 650, y: 130 },
      { x: 855, y: 105 },
    ],
    recoveryPoints: [
      { x: 380, y: 285, radius: 38, label: "CAMP C" },
      { x: 690, y: 185, radius: 38, label: "CAMP D" },
    ],
    pools: [
      { x: 300, y: 190, rx: 72, ry: 24 },
      { x: 610, y: 365, rx: 88, ry: 28 },
      { x: 505, y: 245, rx: 52, ry: 17 },
    ],
    switches: [
      { id: "level2_bridge", x: 195, y: 455, radius: 24, label: "ACTIVATE BRIDGE", staminaCost: 14 },
      { id: "level2_gate", x: 690, y: 245, radius: 24, label: "OPEN GATE", staminaCost: 14 },
    ],
    bridges: [
      { id: "level2_bridge", switchId: "level2_bridge", x: 315, y: 455, length: 164, width: 34, angle: 0, waterIndex: 0 },
    ],
    gates: [
      { id: "level2_gate", switchId: "level2_gate", x: 540, y: 315, width: 18, height: 90, angle: 0 },
    ],
  };
  const LEVEL_THREE = {
    name: "TOXIC SANCTUARY",
    start: { x: 100, y: 95 },
    exit: { x: 855, y: 445, radius: 34 },
    supplyGoal: 7,
    pickupCount: 12,
    staminaLimit: 64,
    exitHealth: 45,
    exitStamina: 20,
    safeRoute: [
      { x: 100, y: 95 },
      { x: 280, y: 145 },
      { x: 470, y: 250 },
      { x: 680, y: 330 },
      { x: 855, y: 445 },
    ],
    dangerRoute: [
      { x: 100, y: 95 },
      { x: 240, y: 250 },
      { x: 420, y: 390 },
      { x: 650, y: 420 },
      { x: 855, y: 445 },
    ],
    recoveryPoints: [
      { x: 460, y: 245, radius: 36, label: "CAMP E" },
    ],
    toxicZones: [
      { x: 235, y: 320, rx: 82, ry: 50, drain: 10, damage: 8 },
      { x: 570, y: 180, rx: 95, ry: 55, drain: 13, damage: 10 },
      { x: 745, y: 365, rx: 74, ry: 48, drain: 11, damage: 9 },
    ],
    safeAreas: [
      { x: 460, y: 245, radius: 46, label: "SAFE LIGHT" },
      { x: 105, y: 95, radius: 42, label: "SANCTUARY" },
    ],
    pools: [
      { x: 290, y: 320, rx: 72, ry: 24 },
      { x: 645, y: 120, rx: 82, ry: 27 },
      { x: 545, y: 390, rx: 58, ry: 19 },
    ],
    switches: [
      { id: "level3_bridge", x: 180, y: 385, radius: 24, label: "ACTIVATE BRIDGE", staminaCost: 12 },
      { id: "level3_gate", x: 405, y: 180, radius: 24, label: "OPEN GATE", staminaCost: 10 },
      { id: "level3_final", x: 735, y: 315, radius: 24, label: "UNLOCK EXIT", staminaCost: 15 },
      { id: "level3_exit", x: 795, y: 365, radius: 24, label: "FINAL RELEASE", staminaCost: 12 },
    ],
    bridges: [
      { id: "level3_bridge", switchId: "level3_bridge", requiredSwitches: ["level3_bridge", "level3_gate"], timedBy: "level3_gate", duration: 8, x: 310, y: 405, length: 168, width: 34, angle: 0, waterIndex: 0 },
    ],
    gates: [
      { id: "level3_gate", switchId: "level3_gate", requiredSwitches: ["level3_gate", "level3_final"], timedBy: "level3_final", duration: 7, x: 540, y: 260, width: 18, height: 90, angle: 0 },
      { id: "level3_final", switchId: "level3_final", requiredSwitches: ["level3_final", "level3_exit"], timedBy: "level3_exit", duration: 6, x: 690, y: 415, width: 18, height: 86, angle: 0 },
    ],
    sequence: ["level3_bridge", "level3_gate", "level3_final", "level3_exit"],
    sequenceWindow: 8,
  };
  const GAME_DURATION = 90;
  const SUPPLY_GOAL = 5;
  const keys = new Set();
  let state = "menu";
  let levelNumber = 1;
  let activeLevel = LEVEL_ONE;
  let supplyGoal = SUPPLY_GOAL;
  let staminaLimit = 100;
  let pendingLevelTwo = false;
  let pendingLevelThree = false;
  let progressionTimer = null;
  let lastTime = 0;
  let elapsed = 0;
  let health = 100;
  let stamina = 100;
  let exhausted = false;
  let currentRoute = "wild";
  let lastExitWarning = -1;
  let hazardHits = 0;
  let hazardCooldown = 0;
  let poisonTimer = 0;
  let poisonWarning = "";
  let poisonWarningTimer = 0;
  let poisonFlash = 0;
  let supplies = 0;
  let score = 0;
  let soundEnabled = true;
  let audioContext;
  let ambientNodes = null;
  let player;
  let enemies = [];
  let floatingObstacles = [];
  let currents = [];
  let pickups = [];
  let particles = [];
  let pickupEffects = [];
  let rewardPopups = [];
  let ripples = [];
  let biome = {};
  let mechanismState = {
    switches: {},
    bridges: {},
    gates: {},
    timers: {},
    sequenceIndex: 0,
    sequenceDeadline: 0,
    sequenceLockedUntil: 0,
  };

  const random = (min, max) => Math.random() * (max - min) + min;
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

  function resizeCanvas() {
    const ratio = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.round(rect.width * ratio);
    canvas.height = Math.round(rect.height * ratio);
    ctx.setTransform(canvas.width / WORLD.width, 0, 0, canvas.height / WORLD.height, 0, 0);
    ctx.imageSmoothingEnabled = false;
  }

  function markHazardHit() {
    if (levelNumber < 2 || hazardCooldown > 0) return;
    hazardHits++;
    hazardCooldown = 1.25;
    tone(115, 0.11, "sawtooth");
  }

  function resetGame(level = 1, preserveScore = false) {
    stopAtmosphericSound();
    clearProgression();
    pendingLevelTwo = false;
    pendingLevelThree = false;
    levelNumber = level;
    activeLevel = level === 3 ? LEVEL_THREE : level === 2 ? LEVEL_TWO : LEVEL_ONE;
    supplyGoal = activeLevel.supplyGoal || SUPPLY_GOAL;
    staminaLimit = activeLevel.staminaLimit || 100;
    elapsed = 0;
    health = 100;
    stamina = staminaLimit;
    exhausted = false;
    currentRoute = "wild";
    lastExitWarning = -1;
    hazardHits = 0;
    hazardCooldown = 0;
    poisonTimer = 0;
    poisonWarning = "";
    poisonWarningTimer = 0;
    poisonFlash = 0;
    supplies = 0;
    if (!preserveScore) score = 0;
    particles = [];
    ripples = [];
    pickupEffects = [];
    rewardPopups = [];
    mechanismState = createMechanismState();
    player = {
      x: activeLevel.start.x,
      y: activeLevel.start.y,
      radius: 18,
      speed: 155,
      vx: 0,
      vy: 0,
      facing: "down",
      walkCycle: 0,
      moving: false,
      invulnerable: 0,
    };
    enemies = [
      createEnemy(120, 120, "gator"),
      createEnemy(810, 420, "gator"),
      createEnemy(780, 100, "snake"),
      createEnemy(150, 440, "snake"),
      createEnemy(levelNumber === 2 ? 560 : 490, levelNumber === 2 ? 360 : 445, "frog"),
    ];
    floatingObstacles = createFloatingObstacles();
    currents = createCurrents();
    biome = createBiome();
    pickups = Array.from({ length: activeLevel.pickupCount || 12 }, (_, index) => createPickup(index));
    levelLabel.textContent = `LEVEL 0${levelNumber} // ${activeLevel.name}`;
    objectivePanel.classList.toggle("hidden", levelNumber < 2);
    objectiveTitle.textContent = levelNumber === 3
      ? "TOXIC OBJECTIVES"
      : "MIDNIGHT OBJECTIVES";
    updateHud();
  }

  function createBiome() {
    let seed = levelNumber === 3 ? 14113 : levelNumber === 2 ? 9127 : 7319;
    const seededRandom = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    const range = (min, max) => min + seededRandom() * (max - min);
    const grass = Array.from({ length: 155 }, () => ({
      x: range(8, WORLD.width - 8),
      y: range(58, WORLD.height - 8),
      size: range(3, 9),
      phase: range(0, Math.PI * 2),
      tone: Math.floor(range(0, 3)),
    }));
    const stones = Array.from({ length: 29 }, () => ({
      x: range(20, WORLD.width - 20),
      y: range(68, WORLD.height - 20),
      size: range(4, 13),
      shade: Math.floor(range(0, 3)),
    }));
    const logs = levelNumber === 3
      ? [
          { x: 210, y: 270, length: 72, angle: -0.25, radius: 12 },
          { x: 515, y: 435, length: 82, angle: 0.5, radius: 12 },
          { x: 760, y: 210, length: 72, angle: -0.38, radius: 11 },
        ]
      : levelNumber === 2
      ? [
          { x: 255, y: 285, length: 74, angle: -0.2, radius: 12 },
          { x: 505, y: 420, length: 88, angle: 0.58, radius: 12 },
          { x: 730, y: 255, length: 70, angle: -0.42, radius: 11 },
        ]
      : [
          { x: 225, y: 340, length: 76, angle: 0.38, radius: 12 },
          { x: 565, y: 130, length: 68, angle: -0.52, radius: 11 },
          { x: 735, y: 410, length: 82, angle: 0.18, radius: 12 },
        ];
    const deepWater = levelNumber === 3
      ? [
          { x: 310, y: 405, rx: 90, ry: 45 },
          { x: 705, y: 165, rx: 75, ry: 38 },
        ]
      : levelNumber === 2
      ? [
          { x: 315, y: 455, rx: 82, ry: 42 },
          { x: 755, y: 330, rx: 78, ry: 38 },
        ]
      : [
          { x: 360, y: 405, rx: 92, ry: 45 },
          { x: 705, y: 165, rx: 68, ry: 36 },
        ];
    const mud = Array.from({ length: 13 }, () => ({
      x: range(45, WORLD.width - 45),
      y: range(82, WORLD.height - 35),
      rx: range(18, 48),
      ry: range(8, 21),
      angle: range(-0.5, 0.5),
    }));
    const trees = levelNumber === 3
      ? [
          { x: 55, y: 150, scale: 1.2 },
          { x: 905, y: 490, scale: 1.22 },
          { x: 95, y: 480, scale: 1.12 },
          { x: 870, y: 90, scale: 0.96 },
          { x: 480, y: 75, scale: 0.82 },
          { x: 565, y: 495, scale: 0.78 },
        ]
      : levelNumber === 2
      ? [
          { x: 65, y: 130, scale: 1.2 },
          { x: 895, y: 480, scale: 1.26 },
          { x: 80, y: 475, scale: 1.1 },
          { x: 875, y: 125, scale: 0.92 },
          { x: 450, y: 82, scale: 0.78 },
          { x: 535, y: 488, scale: 0.82 },
        ]
      : [
          { x: 58, y: 105, scale: 1.25 },
          { x: 895, y: 105, scale: 1.05 },
          { x: 75, y: 475, scale: 1.18 },
          { x: 900, y: 470, scale: 1.25 },
          { x: 475, y: 78, scale: 0.82 },
          { x: 512, y: 486, scale: 0.74 },
        ];
    const lilies = Array.from({ length: 24 }, () => ({
      x: range(160, WORLD.width - 160),
      y: range(120, WORLD.height - 90),
      size: range(4, 10),
      phase: range(0, Math.PI * 2),
    }));
    const ruins = levelNumber === 3
      ? [
          { x: 245, y: 220, radius: 30, angle: 0.16 },
          { x: 520, y: 150, radius: 34, angle: -0.12 },
          { x: 760, y: 385, radius: 28, angle: 0.22 },
        ]
      : [];
    const mushrooms = Array.from({ length: levelNumber >= 2 ? (levelNumber === 3 ? 30 : 22) : 0 }, () => ({
      x: range(45, WORLD.width - 45),
      y: range(80, WORLD.height - 45),
      size: range(4, 9),
      phase: range(0, Math.PI * 2),
      tone: Math.floor(range(0, 3)),
    }));
    const motes = Array.from({ length: levelNumber >= 2 ? (levelNumber === 3 ? 56 : 24) : 48 }, () => ({
      x: range(20, WORLD.width - 20),
      y: range(65, WORLD.height - 20),
      size: range(1, 3.2),
      phase: range(0, Math.PI * 2),
      drift: range(5, 16),
      tone: Math.floor(range(0, 3)),
    }));
    return { grass, stones, mud, logs, deepWater, trees, lilies, motes, mushrooms, ruins };
  }

  function createMechanismState() {
    const state = {
      switches: {},
      bridges: {},
      gates: {},
      timers: {},
      sequenceIndex: 0,
      sequenceDeadline: 0,
      sequenceLockedUntil: 0,
    };
    activeLevel.switches.forEach((switchData) => { state.switches[switchData.id] = false; });
    activeLevel.bridges.forEach((bridge) => { state.bridges[bridge.id] = 0; });
    activeLevel.gates.forEach((gate) => { state.gates[gate.id] = 0; });
    return state;
  }

  function createEnemy(x, y, type) {
    return {
      x,
      y,
      radius: type === "gator" ? 23 : type === "frog" ? 9 : 12,
      type,
      angle: random(0, Math.PI * 2),
      wanderAngle: random(0, Math.PI * 2),
      speed: type === "gator" ? 42 : type === "frog" ? 36 : 58,
      phase: random(0, 10),
    };
  }

  function createFloatingObstacles() {
    const data = levelNumber === 3
      ? [
          { x: 310, y: 405, radius: 17, axis: "x", range: 64, speed: 0.92, phase: 0.4 },
          { x: 705, y: 165, radius: 15, axis: "y", range: 52, speed: 0.78, phase: 1.7 },
          { x: 545, y: 390, radius: 12, axis: "x", range: 38, speed: 1.1, phase: 2.2 },
        ]
      : levelNumber === 2
      ? [
          { x: 315, y: 455, radius: 15, axis: "x", range: 70, speed: 0.8, phase: 0.2 },
          { x: 755, y: 330, radius: 18, axis: "y", range: 48, speed: 0.65, phase: 1.4 },
        ]
      : [
          { x: 360, y: 405, radius: 16, axis: "x", range: 58, speed: 0.72, phase: 0 },
          { x: 705, y: 165, radius: 14, axis: "y", range: 42, speed: 0.86, phase: 1.1 },
        ];
    return data.map((obstacle) => ({ ...obstacle, originX: obstacle.x, originY: obstacle.y }));
  }

  function createCurrents() {
    return levelNumber === 3
      ? [
          { x: 310, y: 405, rx: 90, ry: 45, forceX: 38, forceY: -20, label: "CURRENT" },
          { x: 705, y: 165, rx: 75, ry: 38, forceX: -32, forceY: 22, label: "CURRENT" },
        ]
      : levelNumber === 2
      ? [
          { x: 315, y: 455, rx: 82, ry: 42, forceX: 34, forceY: -18, label: "CURRENT" },
          { x: 755, y: 330, rx: 78, ry: 38, forceX: -28, forceY: 24, label: "CURRENT" },
        ]
      : [
          { x: 360, y: 405, rx: 92, ry: 45, forceX: 30, forceY: 16, label: "CURRENT" },
          { x: 705, y: 165, rx: 68, ry: 36, forceX: -26, forceY: 18, label: "CURRENT" },
        ];
  }

  function createPickup(index) {
    let x;
    let y;
    do {
      x = random(60, WORLD.width - 60);
      y = random(70, WORLD.height - 60);
    } while (
      Math.hypot(x - activeLevel.start.x, y - activeLevel.start.y) < 100 ||
      Math.hypot(x - activeLevel.exit.x, y - activeLevel.exit.y) < 90 ||
      !isPickupSpawnSafe(x, y)
    );

    const types = levelNumber === 3
      ? ["crate", "berry", "crate", "ration", "crate", "medkit", "crate", "berry", "crate", "ration", "crate", "crate"]
      : levelNumber === 2
      ? ["crate", "berry", "crate", "ration", "crate", "medkit", "crate", "berry", "crate", "crate"]
      : ["crate", "berry", "medkit", "ration", "berry", "crate", "ration", "berry", "medkit", "crate", "crate", "crate", "berry", "crate"];
    return {
      x,
      y,
      radius: 11,
      type: types[index],
      phase: random(0, Math.PI * 2),
      collected: false,
    };
  }

  function isPickupSpawnSafe(x, y) {
    if (biome.deepWater.some((water) => ellipseContains(water, x, y, 0))) return false;
    if (biome.stones.some((stone) => distance({ x, y }, stone) < stone.size + 18)) return false;
    if (biome.trees.some((tree) => distance({ x, y }, tree) < 40 * tree.scale)) return false;
    return true;
  }

  function startGame() {
    resetGame();
    state = "playing";
    startScreen.classList.add("hidden");
    gameOverScreen.classList.add("hidden");
    lastTime = performance.now();
    playLevelStartJingle();
  }

  function beginLevelTwo() {
    clearProgression();
    pendingLevelTwo = false;
    pendingLevelThree = false;
    resetGame(2, true);
    state = "playing";
    gameOverScreen.classList.add("hidden");
    lastTime = performance.now();
    startAtmosphericSound();
    tone(260, 0.12, "square");
  }

  function beginLevelThree() {
    clearProgression();
    pendingLevelThree = false;
    resetGame(3, true);
    state = "playing";
    gameOverScreen.classList.add("hidden");
    lastTime = performance.now();
    startAtmosphericSound();
    tone(300, 0.14, "square");
  }

  function finishGame(won) {
    if (state !== "playing") return;
    state = "ended";
    if (won) score += 1000 + Math.ceil(GAME_DURATION - elapsed) * 10;
    updateHud();
    resultEyebrow.textContent = won ? "OBJECTIVES COMPLETE" : "THE SWAMP WON";
    resultTitle.textContent = won
      ? levelNumber === 1
        ? "LEVEL 1 COMPLETE"
        : levelNumber === 2
          ? "LEVEL 2 COMPLETE"
          : "LEVEL 3 COMPLETE"
      : "You didn't make it";
    resultMessage.textContent = won
      ? `Exit reached with ${supplies} supplies.`
      : "The swamp keeps its secrets. Try another route.";
    resultSummary.classList.toggle("hidden", !won);
    progressionText.textContent = "";
    restartButton.textContent = won
      ? levelNumber === 1
        ? "CONTINUE NOW"
        : levelNumber === 2
          ? "CONTINUE NOW"
          : "PLAY LEVEL 1"
      : "TRY AGAIN";
    if (won) {
      summarySupplies.textContent = `${supplies} / ${supplyGoal}`;
      summaryHealth.textContent = `${Math.round(health)}%`;
      summaryStamina.textContent = `${Math.round(stamina)}%`;
      summaryScore.textContent = String(score).padStart(6, "0");
    }
    gameOverScreen.classList.remove("hidden");
    tone(won ? 440 : 110, won ? 0.25 : 0.45, won ? "sine" : "sawtooth");
    if (won && levelNumber === 1) scheduleLevelTwo();
    if (won && levelNumber === 2) scheduleLevelThree();
  }

  function scheduleLevelTwo() {
    pendingLevelTwo = true;
    let seconds = 4;
    progressionText.textContent = `LEVEL 2 IN ${seconds}...`;
    progressionTimer = window.setInterval(() => {
      seconds--;
      if (seconds > 0) {
        progressionText.textContent = `LEVEL 2 IN ${seconds}...`;
      } else {
        beginLevelTwo();
      }
    }, 1000);
  }

  function scheduleLevelThree() {
    pendingLevelThree = true;
    let seconds = 4;
    progressionText.textContent = `LEVEL 3 IN ${seconds}...`;
    progressionTimer = window.setInterval(() => {
      seconds--;
      if (seconds > 0) {
        progressionText.textContent = `LEVEL 3 IN ${seconds}...`;
      } else {
        beginLevelThree();
      }
    }, 1000);
  }

  function clearProgression() {
    pendingLevelThree = false;
    if (progressionTimer !== null) {
      window.clearInterval(progressionTimer);
      progressionTimer = null;
    }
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

  function playLevelStartJingle() {
    tone(220, 0.07, "square");
    window.setTimeout(() => tone(330, 0.08, "square"), 90);
    window.setTimeout(() => tone(440, 0.12, "sine"), 190);
  }

  function startAtmosphericSound() {
    if (!soundEnabled || levelNumber < 2) return;
    stopAtmosphericSound();
    try {
      audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const harmonic = audioContext.createOscillator();
      const filter = audioContext.createBiquadFilter();
      const gain = audioContext.createGain();
      oscillator.type = "sine";
      harmonic.type = "triangle";
      oscillator.frequency.value = levelNumber === 3 ? 46 : 58;
      harmonic.frequency.value = levelNumber === 3 ? 92 : 116;
      filter.type = "lowpass";
      filter.frequency.value = levelNumber === 3 ? 280 : 230;
      gain.gain.value = levelNumber === 3 ? 0.014 : 0.011;
      oscillator.connect(filter);
      harmonic.connect(filter);
      filter.connect(gain).connect(audioContext.destination);
      oscillator.start();
      harmonic.start();
      ambientNodes = { oscillator, harmonic, gain };
    } catch {
      soundEnabled = false;
    }
  }

  function stopAtmosphericSound() {
    if (!ambientNodes) return;
    try {
      ambientNodes.oscillator.stop();
      ambientNodes.harmonic.stop();
    } catch {
      // The nodes may already be stopped by the browser.
    }
    ambientNodes = null;
  }

  function update(dt) {
    elapsed += dt;
    const remaining = Math.max(0, GAME_DURATION - elapsed);
    if (remaining <= 0) {
      finishGame(canEscape());
      return;
    }

    updateMechanisms(dt);
    updateMovingHazards();
    updatePoison(dt);
    hazardCooldown = Math.max(0, hazardCooldown - dt);

    player.invulnerable = Math.max(0, player.invulnerable - dt);
    const left = keys.has("ArrowLeft") || keys.has("KeyA");
    const right = keys.has("ArrowRight") || keys.has("KeyD");
    const up = keys.has("ArrowUp") || keys.has("KeyW");
    const down = keys.has("ArrowDown") || keys.has("KeyS");
    const sprintKey = keys.has("ShiftLeft") || keys.has("ShiftRight");
    const sprinting = sprintKey && stamina > 0 && !exhausted;
    let dx = (right ? 1 : 0) - (left ? 1 : 0);
    let dy = (down ? 1 : 0) - (up ? 1 : 0);
    const inputMagnitude = Math.hypot(dx, dy);
    player.moving = inputMagnitude > 0;
    currentRoute = getRouteStatus();
    const routeDrain = getRouteDrainMultiplier(currentRoute);
    const recoveryPoint = getRecoveryPoint();

    if (player.moving) {
      dx /= inputMagnitude;
      dy /= inputMagnitude;
      const terrainMultiplier = getTerrainMultiplier();
      const energyMultiplier = exhausted ? 0.78 : sprinting ? 1.75 : 1;
      const speed = player.speed * energyMultiplier * terrainMultiplier;
      const targetVx = dx * speed;
      const targetVy = dy * speed;
      const acceleration = 1050;
      player.vx += clamp(targetVx - player.vx, -acceleration * dt, acceleration * dt);
      player.vy += clamp(targetVy - player.vy, -acceleration * dt, acceleration * dt);
      player.facing = Math.abs(dx) > Math.abs(dy)
        ? (dx < 0 ? "left" : "right")
        : (dy < 0 ? "up" : "down");
      player.walkCycle += Math.hypot(player.vx, player.vy) * dt * 0.055;
      stamina = clamp(stamina - (sprinting ? 32 : 3.5) * routeDrain * dt, 0, staminaLimit);
    } else {
      const friction = 1350;
      player.vx = moveToward(player.vx, 0, friction * dt);
      player.vy = moveToward(player.vy, 0, friction * dt);
      stamina = clamp(stamina + (recoveryPoint ? 46 : 24) * dt, 0, staminaLimit);
      if (recoveryPoint) health = clamp(health + 6 * dt, 0, 100);
    }

    if (stamina <= 0) exhausted = true;
    if (exhausted && stamina >= 28) exhausted = false;

    player.x += player.vx * dt;
    player.y += player.vy * dt;
    applyCurrentForce(dt);
    resolveTerrainCollisions();
    applyWorldBounds();

    for (const enemy of enemies) updateEnemy(enemy, dt);
    for (const pickup of pickups) {
      if (!pickup.collected && distance(player, pickup) < player.radius + pickup.radius + 5) {
        collectPickup(pickup);
      }
    }

    if (distance(player, activeLevel.exit) < activeLevel.exit.radius + player.radius) {
      if (canEscape()) {
        finishGame(true);
        return;
      }
      if (elapsed - lastExitWarning > 1.2) {
        lastExitWarning = elapsed;
        tone(150, 0.09, "square");
      }
    }

    for (const enemy of enemies) {
      if (distance(player, enemy) < player.radius + enemy.radius && player.invulnerable <= 0) {
        markHazardHit();
        health = clamp(health - (enemy.type === "gator" ? 28 : 15), 0, 100);
        player.invulnerable = 1.1;
        const pushAngle = Math.atan2(player.y - enemy.y, player.x - enemy.x);
        player.x += Math.cos(pushAngle) * 35;
        player.y += Math.sin(pushAngle) * 35;
        applyWorldBounds();
        burst(player.x, player.y, "#f06a43", 10);
        tone(95, 0.18, "sawtooth");
      }
    }

    if (health <= 0) finishGame(false);
    poisonWarningTimer = Math.max(0, poisonWarningTimer - dt);
    poisonFlash = Math.max(0, poisonFlash - dt);
    updateParticles(dt);
    updatePickupEffects(dt);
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

  function updateMovingHazards() {
    const time = performance.now() / 1000;
    for (const obstacle of floatingObstacles) {
      const offset = Math.sin(time * obstacle.speed + obstacle.phase) * obstacle.range;
      obstacle.x = obstacle.originX + (obstacle.axis === "x" ? offset : 0);
      obstacle.y = obstacle.originY + (obstacle.axis === "y" ? offset : 0);
    }

  }

  function updatePoison(dt) {
    if (levelNumber !== 3) return;
    const toxicZone = activeLevel.toxicZones.find((zone) =>
      ellipseContains(zone, player.x, player.y, player.radius)
    );
    const safeArea = activeLevel.safeAreas.find(
      (area) => distance(player, area) < area.radius
    );

    if (toxicZone && !safeArea) {
      poisonTimer += dt;
      stamina = clamp(stamina - toxicZone.drain * dt, 0, staminaLimit);
      health = clamp(health - toxicZone.damage * dt, 0, 100);
      poisonFlash = 0.22;
      poisonWarning = "POISONED — MOVE TO SAFE LIGHT";
      poisonWarningTimer = 1.1;
      if (poisonTimer >= 1.2) {
        player.invulnerable = Math.max(player.invulnerable, 0.18);
        poisonTimer = 0;
        tone(90, 0.08, "sawtooth");
      }
    } else {
      poisonTimer = Math.max(0, poisonTimer - dt * 2.5);
      if (safeArea) {
        stamina = clamp(stamina + 28 * dt, 0, staminaLimit);
        health = clamp(health + 5 * dt, 0, 100);
        poisonWarning = "SAFE LIGHT — RECOVERING";
        poisonWarningTimer = 0.8;
      }
    }
  }

  function applyCurrentForce(dt) {
    let inCurrent = false;
    for (const current of currents) {
      if (ellipseContains(current, player.x, player.y, player.radius)) {
        markHazardHit();
        player.vx += current.forceX * dt;
        player.vy += current.forceY * dt;
        stamina = clamp(stamina - 9 * dt, 0, staminaLimit);
        inCurrent = true;
      }
    }
    if (inCurrent) {
      player.currentPenalty = Math.min(1, (player.currentPenalty || 0) + dt * 2);
    } else {
      player.currentPenalty = Math.max(0, (player.currentPenalty || 0) - dt * 3);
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

  function collectPickup(pickup) {
    pickup.collected = true;
    const rewards = {
      crate: { score: 300, health: 8, stamina: 0, color: "#b9ef45", tone: 340 },
      berry: { score: 150, health: 0, stamina: 38, color: "#dc68d3", tone: 640 },
      medkit: { score: 250, health: 24, stamina: 0, color: "#f06a43", tone: 520 },
      ration: { score: 200, health: 10, stamina: 15, color: "#e7c56b", tone: 410 },
    };
    const reward = rewards[pickup.type];
    if (pickup.type === "crate") supplies++;
    health = clamp(health + reward.health, 0, 100);
    stamina = clamp(stamina + reward.stamina, 0, staminaLimit);
    if (stamina >= 28) exhausted = false;
    score += reward.score;
    burst(pickup.x, pickup.y, reward.color, 18);
    pickupEffects.push({ x: pickup.x, y: pickup.y, life: 0.55, color: reward.color });
    rewardPopups.push({ x: pickup.x, y: pickup.y - 20, text: `+${reward.score}`, life: 1, color: reward.color });
    tone(reward.tone, 0.14, "sine");
  }

  function updateParticles(dt) {
    particles.forEach((particle) => {
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.life -= dt;
    });
    particles = particles.filter((particle) => particle.life > 0);
  }

  function updateMechanisms(dt) {
    const now = performance.now();
    if (
      levelNumber === 3 &&
      mechanismState.sequenceIndex > 0 &&
      mechanismState.sequenceIndex < activeLevel.sequence.length &&
      now > mechanismState.sequenceDeadline
    ) {
      resetSequence(now + 2400);
    }

    for (const bridge of activeLevel.bridges) {
      const requiredReady = (bridge.requiredSwitches || [bridge.switchId])
        .every((id) => mechanismState.switches[id]);
      const timerReady = !bridge.timedBy ||
        (mechanismState.timers[bridge.timedBy] || 0) > now;
      const target = requiredReady && timerReady ? 1 : 0;
      mechanismState.bridges[bridge.id] = moveToward(
        mechanismState.bridges[bridge.id],
        target,
        dt * 1.35
      );
    }
    for (const gate of activeLevel.gates) {
      const requiredReady = (gate.requiredSwitches || [gate.switchId])
        .every((id) => mechanismState.switches[id]);
      const timerReady = !gate.timedBy ||
        (mechanismState.timers[gate.timedBy] || 0) > now;
      const target = requiredReady && timerReady ? 1 : 0;
      mechanismState.gates[gate.id] = moveToward(
        mechanismState.gates[gate.id],
        target,
        dt * 1.65
      );
    }
  }

  function getNearbySwitch() {
    return activeLevel.switches.find(
      (switchData) => distance(player, switchData) < switchData.radius + player.radius + 12
    );
  }

  function activateNearbySwitch() {
    const switchData = getNearbySwitch();
    if (!switchData || mechanismState.switches[switchData.id]) return;
    if (levelNumber === 3 && activeLevel.sequence) {
      const now = performance.now();
      if (now < mechanismState.sequenceLockedUntil) {
        rewardPopups.push({
          x: switchData.x,
          y: switchData.y - 25,
          text: "SEQUENCE LOCKED",
          life: 1.2,
          color: "#f06a43",
        });
        tone(110, 0.12, "square");
        return;
      }
      if (
        mechanismState.sequenceIndex > 0 &&
        now > mechanismState.sequenceDeadline
      ) {
        resetSequence(now + 2400);
        rewardPopups.push({
          x: switchData.x,
          y: switchData.y - 25,
          text: "SEQUENCE TIMEOUT",
          life: 1.4,
          color: "#f06a43",
        });
        tone(95, 0.18, "sawtooth");
        return;
      }
      const expected = activeLevel.sequence[mechanismState.sequenceIndex];
      if (switchData.id !== expected) {
        resetSequence(now + 3200);
        rewardPopups.push({
          x: switchData.x,
          y: switchData.y - 25,
          text: "WRONG ORDER — RESET",
          life: 1.4,
          color: "#f06a43",
        });
        tone(95, 0.18, "sawtooth");
        return;
      }

      mechanismState.sequenceIndex++;
      mechanismState.sequenceDeadline =
        now + activeLevel.sequenceWindow * 1000;
    }
    const staminaCost = switchData.staminaCost || 0;
    if (stamina < staminaCost) {
      rewardPopups.push({
        x: switchData.x,
        y: switchData.y - 25,
        text: `NEED ${staminaCost} STAMINA`,
        life: 1.2,
        color: "#f06a43",
      });
      tone(130, 0.12, "square");
      return;
    }
    stamina = clamp(stamina - staminaCost, 0, staminaLimit);
    mechanismState.switches[switchData.id] = true;
    if (levelNumber === 3 && activeLevel.sequence) {
      const timedMechanism = [
        ...activeLevel.bridges,
        ...activeLevel.gates,
      ].find((mechanism) => mechanism.timedBy === switchData.id);
      if (timedMechanism) {
        mechanismState.timers[switchData.id] =
          performance.now() + timedMechanism.duration * 1000;
      }
    }
    score += 75;
    burst(switchData.x, switchData.y, "#74ddc1", 16);
    rewardPopups.push({
      x: switchData.x,
      y: switchData.y - 25,
      text: switchData.label,
      life: 1.2,
      color: "#74ddc1",
    });
    tone(540, 0.12, "square");
    window.setTimeout(() => tone(720, 0.16, "sine"), 120);
  }

  function resetSequence(lockedUntil) {
    mechanismState.sequenceIndex = 0;
    mechanismState.sequenceDeadline = 0;
    mechanismState.sequenceLockedUntil = lockedUntil;
    for (const switchData of activeLevel.switches) {
      mechanismState.switches[switchData.id] = false;
    }
    mechanismState.timers = {};
  }

  function updatePickupEffects(dt) {
    pickupEffects.forEach((effect) => { effect.life -= dt; });
    pickupEffects = pickupEffects.filter((effect) => effect.life > 0);
    rewardPopups.forEach((popup) => {
      popup.life -= dt;
      popup.y -= 24 * dt;
    });
    rewardPopups = rewardPopups.filter((popup) => popup.life > 0);
  }

  function updateHud() {
    healthBar.style.width = `${health}%`;
    staminaBar.style.width = `${(stamina / staminaLimit) * 100}%`;
    staminaBar.classList.toggle("low", stamina <= 28);
    staminaStatus.className = exhausted ? "exhausted" : !player.moving ? "resting" : "";
    const staminaLabel = levelNumber >= 2 ? ` • ${staminaLimit} CAP` : "";
    staminaStatus.textContent = exhausted
      ? "EXHAUSTED — RECOVER"
      : !player.moving
        ? "RESTING"
        : stamina <= 28
          ? "LOW ENERGY"
          : `READY${staminaLabel}`;
    routeStatusElement.textContent = `ROUTE: ${currentRoute.toUpperCase()}`;
    routeStatusElement.className = `route-status ${currentRoute}`;
    const remaining = Math.max(0, Math.ceil(GAME_DURATION - elapsed));
    const minutes = Math.floor(remaining / 60);
    const seconds = remaining % 60;
    const formatted = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    timerElement.textContent = formatted;
    footerTimer.textContent = formatted;
    suppliesElement.textContent = `${supplies} / ${supplyGoal}`;
    scoreElement.textContent = String(score).padStart(6, "0");
    updateObjectivePanel();
    updatePoisonWarning();
  }

  function updatePoisonWarning() {
    const visible = levelNumber === 3 && poisonWarningTimer > 0;
    poisonWarningElement.classList.toggle("hidden", !visible);
    poisonWarningElement.classList.toggle("safe", poisonWarning.includes("SAFE"));
    poisonWarningElement.textContent = poisonWarning;
  }

  function updateObjectivePanel() {
    if (levelNumber < 2) return;
    const activeSwitches = activeLevel.switches.filter(
      (switchData) => mechanismState.switches[switchData.id]
    ).length;
    const atExit = distance(player, activeLevel.exit) <
      activeLevel.exit.radius + player.radius;
    const exitStamina = activeLevel.exitStamina || 20;

    objectiveSupplies.textContent = `${supplies} / ${supplyGoal}`;
    objectiveSupplies.className = supplies >= supplyGoal ? "complete" : "";
    objectiveSwitches.textContent = `${activeSwitches} / ${activeLevel.switches.length}`;
    objectiveSwitches.className =
      activeSwitches === activeLevel.switches.length ? "complete" : "";
    objectiveHazards.textContent = hazardHits === 0 ? "CLEAR" : `FAILED ×${hazardHits}`;
    objectiveHazards.className = hazardHits === 0 ? "complete" : "failed";
    objectiveStamina.textContent = stamina > 0
      ? `${Math.ceil(stamina)} / ${exitStamina}`
      : "DEPLETED";
    objectiveStamina.className = stamina >= exitStamina ? "complete" : "failed";
    objectiveExit.textContent = atExit
      ? hasEscapeRequirements() ? "COMPLETE" : "BLOCKED"
      : "PENDING";
    objectiveExit.className = atExit && hasEscapeRequirements() ? "complete" : "";
    if (levelNumber === 3 && activeLevel.sequence) {
      const sequenceLength = activeLevel.sequence.length;
      const sequenceIndex = mechanismState.sequenceIndex;
      objectiveSequence.textContent =
        sequenceIndex >= sequenceLength
          ? "SEQUENCE COMPLETE"
          : `STEP ${sequenceIndex + 1} / ${sequenceLength}`;
      objectiveSequence.className =
        sequenceIndex >= sequenceLength ? "complete" : "";
    }
  }

  function draw() {
    ctx.clearRect(0, 0, WORLD.width, WORLD.height);
    drawSwamp();
    drawRipples();
    pickups.forEach(drawPickup);
    enemies.forEach(drawEnemy);
    drawPlayer();
    particles.forEach(drawParticle);
    pickupEffects.forEach(drawPickupEffect);
    rewardPopups.forEach(drawRewardPopup);
    drawFog();
    drawVignette();
  }

  function drawSwamp() {
    const gradient = ctx.createLinearGradient(0, 0, 0, WORLD.height);
    if (levelNumber === 3) {
      gradient.addColorStop(0, "#241640");
      gradient.addColorStop(0.48, "#16284d");
      gradient.addColorStop(1, "#07192b");
    } else if (levelNumber === 2) {
      gradient.addColorStop(0, "#17233f");
      gradient.addColorStop(0.48, "#132d3c");
      gradient.addColorStop(1, "#091b27");
    } else {
      gradient.addColorStop(0, "#6a9f55");
      gradient.addColorStop(0.48, "#4e8448");
      gradient.addColorStop(1, "#315d40");
    }
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, WORLD.width, WORLD.height);

    if (levelNumber === 3) drawMysticalLighting();
    else if (levelNumber >= 2) drawMoonlight();
    else drawSunRays();
    drawGrassyPath();
    drawRoutePaths();
    drawRecoveryPoints();
    drawShallowPools();
    drawDeepWater();
    drawWaterChannels();
    drawCurrents();
    drawFloatingObstacles();
    drawBridges();
    drawMud();
    drawLogs();
    drawGrass();
    drawStones();
    drawLilies();
    drawRuins();
    if (levelNumber >= 2) drawMoonShadows();
    biome.trees.forEach(drawTree);
    drawReedBeds();
    if (levelNumber === 1) drawLevelOneAtmosphere();
    else drawMushrooms();
    if (levelNumber === 3) drawLevelThreeAtmosphere();
    drawGates();
    drawSwitches();
    drawLevelMarkers();
    drawToxicZones();
    drawSafeAreas();
  }

  function drawToxicZones() {
    if (levelNumber !== 3) return;
    const time = performance.now() / 1000;
    for (const zone of activeLevel.toxicZones) {
      ctx.save();
      ctx.fillStyle = "rgba(83, 191, 47, 0.16)";
      ctx.beginPath();
      ctx.ellipse(zone.x, zone.y, zone.rx, zone.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(184, 255, 75, 0.34)";
      ctx.lineWidth = 2;
      ctx.setLineDash([9, 8]);
      ctx.beginPath();
      ctx.ellipse(zone.x, zone.y, zone.rx + Math.sin(time * 1.4) * 3, zone.ry, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "rgba(204, 255, 108, 0.42)";
      for (let i = 0; i < 8; i++) {
        const angle = time * 0.55 + i * 0.8;
        const x = zone.x + Math.cos(angle) * zone.rx * 0.65;
        const y = zone.y + Math.sin(angle) * zone.ry * 0.55;
        ctx.beginPath();
        ctx.arc(x, y, 2 + (i % 3), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawSafeAreas() {
    if (levelNumber !== 3) return;
    const time = performance.now() / 1000;
    for (const area of activeLevel.safeAreas) {
      ctx.save();
      ctx.translate(area.x, area.y);
      ctx.fillStyle = "rgba(112, 216, 192, 0.09)";
      ctx.beginPath();
      ctx.arc(0, 0, area.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(112, 216, 192, 0.52)";
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 7]);
      ctx.beginPath();
      ctx.arc(0, 0, area.radius + Math.sin(time * 2) * 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.shadowBlur = 18;
      ctx.shadowColor = "#70d8c0";
      ctx.fillStyle = "#70d8c0";
      ctx.beginPath();
      ctx.arc(0, 0, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#d8fff6";
      ctx.font = "600 10px monospace";
      ctx.textAlign = "center";
      ctx.fillText(area.label, 0, area.radius + 16);
      ctx.restore();
    }
  }

  function drawSunRays() {
    const ray = ctx.createLinearGradient(0, 0, 560, 540);
    ray.addColorStop(0, "rgba(255, 245, 171, 0.19)");
    ray.addColorStop(0.45, "rgba(255, 245, 171, 0.06)");
    ray.addColorStop(1, "rgba(255, 245, 171, 0)");
    ctx.fillStyle = ray;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(250, 0);
    ctx.lineTo(625, WORLD.height);
    ctx.lineTo(410, WORLD.height);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "rgba(255, 243, 177, 0.09)";
    ctx.beginPath();
    ctx.moveTo(250, 0);
    ctx.lineTo(400, 0);
    ctx.lineTo(770, WORLD.height);
    ctx.lineTo(625, WORLD.height);
    ctx.closePath();
    ctx.fill();
  }

  function drawMoonlight() {
    const time = performance.now() / 1000;
    const moonX = levelNumber === 3 ? 150 : 780;
    const moonY = levelNumber === 3 ? 78 : 72;
    const glow = ctx.createRadialGradient(moonX, moonY, 10, moonX, moonY, levelNumber === 3 ? 230 : 190);
    glow.addColorStop(0, "rgba(202, 226, 255, 0.34)");
    glow.addColorStop(0.28, "rgba(122, 166, 220, 0.13)");
    glow.addColorStop(1, "rgba(68, 107, 158, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(levelNumber === 3 ? 0 : 560, 0, 400, 330);

    ctx.save();
    ctx.shadowBlur = 28;
    ctx.shadowColor = "#c8dcff";
    ctx.fillStyle = "#dbe8f4";
    ctx.beginPath();
    ctx.arc(moonX, moonY, 25 + Math.sin(time * 0.35) * 1.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#19283e";
    ctx.beginPath();
    ctx.arc(moonX + 11, moonY - 8, 24, 0, Math.PI * 2);
    ctx.fill();

    const beam = ctx.createLinearGradient(moonX + 10, moonY + 8, 370, 540);
    beam.addColorStop(0, "rgba(164, 199, 235, 0.13)");
    beam.addColorStop(0.55, "rgba(99, 145, 190, 0.055)");
    beam.addColorStop(1, "rgba(63, 104, 146, 0)");
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(moonX - 25, moonY + 20);
    ctx.lineTo(moonX + 25, moonY + 20);
    ctx.lineTo(530, WORLD.height);
    ctx.lineTo(250, WORLD.height);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawMysticalLighting() {
    const time = performance.now() / 1000;
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    const glow = ctx.createRadialGradient(475, 270, 20, 475, 270, 330);
    glow.addColorStop(0, "rgba(124, 255, 93, 0.18)");
    glow.addColorStop(0.42, "rgba(68, 208, 126, 0.08)");
    glow.addColorStop(1, "rgba(22, 102, 73, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(130, 0, 690, 540);

    for (let i = 0; i < 5; i++) {
      const x = 190 + i * 150 + Math.sin(time * 0.45 + i) * 20;
      const y = 110 + (i % 3) * 115;
      const pulse = 0.75 + Math.sin(time * 1.5 + i) * 0.25;
      ctx.shadowBlur = 22;
      ctx.shadowColor = "#9eff59";
      ctx.fillStyle = `rgba(161, 255, 92, ${0.08 * pulse})`;
      ctx.beginPath();
      ctx.arc(x, y, 18 + pulse * 8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawRuins() {
    if (levelNumber !== 3) return;
    for (const ruin of biome.ruins) {
      ctx.save();
      ctx.translate(ruin.x, ruin.y);
      ctx.rotate(ruin.angle);
      ctx.fillStyle = "#3e4d45";
      ctx.fillRect(-ruin.radius * 0.72, -ruin.radius * 0.52, ruin.radius * 1.44, ruin.radius);
      ctx.fillStyle = "#657463";
      ctx.fillRect(-ruin.radius * 0.82, -ruin.radius * 0.62, ruin.radius * 1.64, 8);
      ctx.fillStyle = "#26382f";
      ctx.fillRect(-ruin.radius * 0.42, -ruin.radius * 0.3, 9, ruin.radius * 0.7);
      ctx.fillRect(ruin.radius * 0.25, -ruin.radius * 0.3, 9, ruin.radius * 0.7);
      ctx.fillStyle = "rgba(151, 255, 105, 0.18)";
      ctx.fillRect(-ruin.radius * 0.35, -ruin.radius * 0.48, ruin.radius * 0.7, 3);
      ctx.restore();
    }
  }

  function drawMoonShadows() {
    ctx.save();
    ctx.fillStyle = "rgba(2, 8, 18, 0.38)";
    for (const tree of biome.trees) {
      ctx.save();
      ctx.translate(tree.x + 24 * tree.scale, tree.y + 25 * tree.scale);
      ctx.rotate(-0.62);
      ctx.beginPath();
      ctx.ellipse(0, 0, 45 * tree.scale, 10 * tree.scale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawMushrooms() {
    const time = performance.now() / 1000;
    const colors = ["#78d9da", "#87a7ff", "#b4f0aa"];
    for (const mushroom of biome.mushrooms) {
      const pulse = 0.82 + Math.sin(time * 1.8 + mushroom.phase) * 0.18;
      ctx.save();
      ctx.translate(mushroom.x, mushroom.y);
      ctx.scale(pulse, pulse);
      ctx.shadowBlur = 16;
      ctx.shadowColor = colors[mushroom.tone];
      ctx.fillStyle = "#9ed6d2";
      ctx.fillRect(-1, -mushroom.size * 0.35, 2, mushroom.size * 1.15);
      ctx.fillStyle = colors[mushroom.tone];
      ctx.beginPath();
      ctx.ellipse(0, -mushroom.size * 0.45, mushroom.size, mushroom.size * 0.58, 0, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#e8ffff";
      ctx.fillRect(-mushroom.size * 0.45, -mushroom.size * 0.52, 2, 2);
      ctx.fillRect(mushroom.size * 0.28, -mushroom.size * 0.42, 2, 2);
      ctx.restore();
    }
  }

  function drawGrassyPath() {
    ctx.save();
    ctx.lineCap = "round";
    ctx.strokeStyle = levelNumber >= 2 ? "#315667" : "#75944e";
    ctx.lineWidth = 68;
    ctx.beginPath();
    ctx.moveTo(activeLevel.start.x, activeLevel.start.y);
    ctx.bezierCurveTo(
      activeLevel.safeRoute[1].x,
      activeLevel.safeRoute[1].y,
      activeLevel.safeRoute[2].x,
      activeLevel.safeRoute[2].y,
      activeLevel.safeRoute[3].x,
      activeLevel.safeRoute[3].y
    );
    ctx.bezierCurveTo(
      activeLevel.safeRoute[3].x,
      activeLevel.safeRoute[3].y,
      activeLevel.safeRoute[4].x,
      activeLevel.safeRoute[4].y,
      activeLevel.exit.x,
      activeLevel.exit.y
    );
    ctx.stroke();
    ctx.strokeStyle = levelNumber >= 2 ? "#3f6f79" : "#86a85d";
    ctx.lineWidth = 53;
    ctx.stroke();
    ctx.strokeStyle = levelNumber >= 2 ? "rgba(132, 184, 203, 0.17)" : "rgba(202, 214, 132, 0.18)";
    ctx.lineWidth = 3;
    ctx.setLineDash([12, 18]);
    ctx.stroke();
    ctx.restore();
  }

  function drawRoutePaths() {
    drawRoutePath(activeLevel.safeRoute, "#70d8c0", [13, 12], "SAFE ROUTE", 520, 370);
    drawRoutePath(activeLevel.dangerRoute, "#f06a43", [5, 9], "DANGER ROUTE", 455, 92);
  }

  function drawRoutePath(points, color, dash, label, labelX, labelY) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.42;
    ctx.lineWidth = 3;
    ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i].x, points[i].y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
    ctx.fillStyle = color;
    ctx.font = "600 10px monospace";
    ctx.textAlign = "center";
    ctx.fillText(label, labelX, labelY);
    ctx.restore();
  }

  function drawRecoveryPoints() {
    const time = performance.now() / 1000;
    for (const point of activeLevel.recoveryPoints) {
      ctx.save();
      ctx.translate(point.x, point.y);
      ctx.strokeStyle = levelNumber >= 2 ? "rgba(112, 187, 216, 0.78)" : "rgba(112, 216, 192, 0.72)";
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.arc(0, 0, point.radius + Math.sin(time * 2) * 2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = levelNumber >= 2 ? "#84c4d8" : "#e7c56b";
      ctx.fillRect(-3, -15, 6, 18);
      ctx.fillStyle = levelNumber >= 2 ? "#6e7cff" : "#f06a43";
      ctx.beginPath();
      ctx.moveTo(-9, 4);
      ctx.lineTo(0, -9);
      ctx.lineTo(9, 4);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#eef5d6";
      ctx.font = "600 10px monospace";
      ctx.textAlign = "center";
      ctx.fillText(point.label, 0, point.radius + 16);
      ctx.restore();
    }
  }

  function drawShallowPools() {
    const time = performance.now() / 1000;
    for (const pool of activeLevel.pools) {
      ctx.save();
      ctx.fillStyle = levelNumber === 3
        ? "rgba(50, 145, 63, 0.78)"
        : levelNumber === 2
          ? "rgba(23, 67, 108, 0.78)"
          : "rgba(73, 142, 143, 0.62)";
      ctx.beginPath();
      ctx.ellipse(pool.x, pool.y, pool.rx, pool.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = levelNumber === 3
        ? "rgba(170, 255, 101, 0.33)"
        : levelNumber >= 2
          ? "rgba(120, 181, 224, 0.28)"
          : "rgba(193, 225, 185, 0.24)";
      ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) {
        const offset = Math.sin(time * 0.7 + i) * 2;
        ctx.beginPath();
        ctx.ellipse(pool.x + offset, pool.y + i * 6 - 6, pool.rx * (0.42 + i * 0.13), 3, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.restore();
    }
  }

  function drawDeepWater() {
    const time = performance.now() / 1000;
    for (const water of biome.deepWater) {
      ctx.save();
      ctx.fillStyle = levelNumber === 3 ? "#247d32" : levelNumber >= 2 ? "#0b3159" : "#154d58";
      ctx.beginPath();
      ctx.ellipse(water.x, water.y, water.rx, water.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = levelNumber === 3
        ? "rgba(170, 255, 91, 0.42)"
        : levelNumber >= 2
          ? "rgba(96, 165, 220, 0.34)"
          : "rgba(116, 191, 183, 0.28)";
      ctx.lineWidth = 2;
      for (let i = 0; i < 4; i++) {
        const offset = Math.sin(time * 0.9 + i) * 3;
        ctx.beginPath();
        ctx.ellipse(water.x + offset, water.y + i * 8 - 12, water.rx * (0.26 + i * 0.12), 3, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      if (levelNumber === 3) {
        ctx.fillStyle = "rgba(188, 255, 92, 0.28)";
        for (let i = 0; i < 5; i++) {
          const bx = water.x - water.rx * 0.6 + ((i * 47 + time * 18) % (water.rx * 1.2));
          const by = water.y + Math.sin(time * 1.2 + i) * water.ry * 0.5;
          ctx.beginPath();
          ctx.arc(bx, by, 2 + (i % 2), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
    }
  }

  function drawCurrents() {
    const time = performance.now() / 1000;
    for (const current of currents) {
      ctx.save();
      ctx.strokeStyle = levelNumber === 3
        ? "rgba(178, 255, 89, 0.48)"
        : levelNumber >= 2
          ? "rgba(143, 208, 246, 0.42)"
          : "rgba(198, 234, 181, 0.38)";
      ctx.lineWidth = 2;
      for (let i = -2; i <= 2; i++) {
        const offset = ((time * 26 + i * 18) % 52) - 26;
        ctx.beginPath();
        ctx.moveTo(current.x - current.rx * 0.6 + offset, current.y + i * 10);
        ctx.bezierCurveTo(
          current.x - current.rx * 0.2,
          current.y + i * 10 - 7,
          current.x + current.rx * 0.25,
          current.y + i * 10 + 7,
          current.x + current.rx * 0.65 + offset,
          current.y + i * 10
        );
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function drawFloatingObstacles() {
    const time = performance.now() / 1000;
    for (const obstacle of floatingObstacles) {
      ctx.save();
      ctx.translate(obstacle.x, obstacle.y);
      ctx.rotate(Math.sin(time * 0.7 + obstacle.phase) * 0.16);
      ctx.fillStyle = levelNumber >= 2 ? "#3f4b45" : "#4f4935";
      ctx.beginPath();
      ctx.ellipse(0, 0, obstacle.radius * 1.45, obstacle.radius * 0.72, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = levelNumber >= 2 ? "#6a7468" : "#7a6a49";
      ctx.beginPath();
      ctx.ellipse(-obstacle.radius * 0.25, -obstacle.radius * 0.12, obstacle.radius * 0.65, obstacle.radius * 0.23, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#a7b38d";
      ctx.fillRect(-obstacle.radius * 0.55, -2, obstacle.radius * 0.35, 3);
      ctx.restore();
    }
  }

  function drawWaterChannels() {
    const time = performance.now() / 1000;
    ctx.save();
    ctx.globalAlpha = levelNumber >= 2 ? 0.72 : 0.54;
    ctx.fillStyle = levelNumber === 3 ? "#2e8838" : levelNumber >= 2 ? "#0d2f57" : "#2e7c75";
    ctx.beginPath();
    ctx.moveTo(-40, 95);
    ctx.bezierCurveTo(180, 38, 300, 183, 500, 127);
    ctx.bezierCurveTo(690, 76, 770, 170, 1000, 102);
    ctx.lineTo(1000, 188);
    ctx.bezierCurveTo(760, 250, 675, 159, 506, 205);
    ctx.bezierCurveTo(298, 260, 174, 120, -40, 178);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = levelNumber === 3
      ? "rgba(183, 255, 93, 0.31)"
      : levelNumber >= 2
        ? "rgba(91, 151, 211, 0.26)"
        : "rgba(118, 190, 157, 0.18)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 9; i++) {
      const y = 105 + i * 9 + Math.sin(time * 0.8 + i) * 2;
      ctx.beginPath();
      ctx.moveTo(35 + i * 12, y);
      ctx.bezierCurveTo(250, y - 24, 345, y + 23, 530, y - 4);
      ctx.bezierCurveTo(730, y - 25, 824, y + 12, 955, y - 7);
      ctx.stroke();
    }

    ctx.strokeStyle = levelNumber === 3
      ? "rgba(205, 255, 113, 0.38)"
      : levelNumber >= 2
        ? "rgba(154, 205, 244, 0.3)"
        : "rgba(220, 247, 201, 0.22)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 7; i++) {
      const x = ((time * 35 + i * 157) % (WORLD.width + 120)) - 60;
      const y = 112 + i * 10 + Math.sin(time + i) * 3;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 32 + Math.sin(time * 1.4 + i) * 8, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawBridges() {
    for (const bridge of activeLevel.bridges) {
      const progress = mechanismState.bridges[bridge.id];
      const timerRemaining = bridge.timedBy
        ? Math.max(0, (mechanismState.timers[bridge.timedBy] || 0) - performance.now())
        : 0;
      ctx.save();
      ctx.translate(bridge.x, bridge.y);
      ctx.rotate(bridge.angle);
      ctx.scale(progress, 1);
      ctx.fillStyle = levelNumber >= 2 ? "#5b4b3d" : "#6b5032";
      ctx.fillRect(-bridge.length / 2, -bridge.width / 2, bridge.length, bridge.width);
      ctx.fillStyle = levelNumber >= 2 ? "#8a7458" : "#9b7650";
      for (let x = -bridge.length / 2 + 8; x < bridge.length / 2; x += 24) {
        ctx.fillRect(x, -bridge.width / 2 + 4, 3, bridge.width - 8);
      }
      ctx.fillStyle = "#d0bd91";
      ctx.fillRect(-bridge.length / 2, -bridge.width / 2, bridge.length, 3);
      ctx.fillRect(-bridge.length / 2, bridge.width / 2 - 3, bridge.length, 3);
      if (timerRemaining > 0) {
        ctx.fillStyle = "#caff75";
        ctx.fillRect(-bridge.length / 2, bridge.width / 2 + 7, bridge.length * (timerRemaining / (bridge.duration * 1000)), 3);
      }
      ctx.restore();
    }
  }

  function drawGates() {
    for (const gate of activeLevel.gates) {
      const progress = mechanismState.gates[gate.id];
      const timerRemaining = gate.timedBy
        ? Math.max(0, (mechanismState.timers[gate.timedBy] || 0) - performance.now())
        : 0;
      ctx.save();
      ctx.translate(gate.x, gate.y);
      ctx.rotate(gate.angle);
      ctx.translate(0, -progress * gate.height);
      ctx.fillStyle = levelNumber >= 2 ? "#2e4d62" : "#4d5c43";
      ctx.fillRect(-gate.width / 2, -gate.height / 2, gate.width, gate.height);
      ctx.fillStyle = levelNumber >= 2 ? "#72abc3" : "#91ac67";
      for (let y = -gate.height / 2 + 8; y < gate.height / 2; y += 16) {
        ctx.fillRect(-gate.width / 2 + 3, y, gate.width - 6, 3);
      }
      if (timerRemaining > 0) {
        ctx.fillStyle = "#caff75";
        ctx.fillRect(-gate.width / 2 - 6, gate.height / 2 + 8, gate.width + 12, 3);
      }
      ctx.restore();
    }
  }

  function drawSwitches() {
    const nearby = getNearbySwitch();
    for (const switchData of activeLevel.switches) {
      const active = mechanismState.switches[switchData.id];
      const pulse = 1 + Math.sin(performance.now() / 220 + switchData.x) * 0.06;
      ctx.save();
      ctx.translate(switchData.x, switchData.y);
      ctx.scale(pulse, pulse);
      ctx.fillStyle = active ? "#74ddc1" : "#5d725f";
      ctx.fillRect(-13, -5, 26, 10);
      ctx.fillStyle = active ? "#e7fff5" : "#d0a55d";
      ctx.shadowBlur = active ? 22 : 8;
      ctx.shadowColor = active ? "#74ddc1" : "#d0a55d";
      ctx.beginPath();
      ctx.arc(active ? 7 : -7, -2, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#1a2921";
      ctx.fillRect(-10, 5, 20, 4);
      ctx.restore();

      if (nearby === switchData && !active) {
        ctx.save();
        ctx.fillStyle = "rgba(4, 13, 9, 0.82)";
        ctx.fillRect(switchData.x - 58, switchData.y - 43, 116, 24);
        ctx.fillStyle = "#b9ef45";
        ctx.font = "600 10px monospace";
        ctx.textAlign = "center";
        ctx.fillText(
          `E - ${switchData.label}${switchData.staminaCost ? ` (-${switchData.staminaCost})` : ""}`,
          switchData.x,
          switchData.y - 27
        );
        ctx.restore();
      }

      if (levelNumber === 3 && activeLevel.sequence) {
        const sequenceIndex = activeLevel.sequence.indexOf(switchData.id);
        const isNext = sequenceIndex === mechanismState.sequenceIndex;
        if (isNext && !active) {
          ctx.save();
          ctx.strokeStyle = "#baff68";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(switchData.x, switchData.y, 28 + Math.sin(performance.now() / 180) * 3, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }
    }
  }

  function drawMud() {
    for (const patch of biome.mud) {
      ctx.save();
      ctx.translate(patch.x, patch.y);
      ctx.rotate(patch.angle);
      ctx.fillStyle = levelNumber >= 2 ? "rgba(27, 31, 40, 0.72)" : "rgba(65, 47, 31, 0.66)";
      ctx.beginPath();
      ctx.ellipse(0, 0, patch.rx, patch.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = levelNumber >= 2 ? "rgba(48, 61, 75, 0.28)" : "rgba(111, 81, 48, 0.24)";
      ctx.beginPath();
      ctx.ellipse(-patch.rx * 0.2, -2, patch.rx * 0.48, patch.ry * 0.35, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

  }

  function drawLogs() {
    for (const log of biome.logs) {
      ctx.save();
      ctx.translate(log.x, log.y);
      ctx.rotate(log.angle);
      ctx.fillStyle = "#4f3422";
      ctx.fillRect(-log.length / 2, -log.radius, log.length, log.radius * 2);
      ctx.fillStyle = "#7b5030";
      ctx.fillRect(-log.length / 2 + 7, -log.radius + 3, log.length - 14, 4);
      ctx.fillStyle = "#281e18";
      ctx.beginPath();
      ctx.ellipse(log.length / 2, 0, 5, log.radius, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawGrass() {
    const time = performance.now() / 1000;
    const colors = levelNumber >= 2
      ? ["#1f3d43", "#274b50", "#315750"]
      : ["#2f6b3e", "#3e7950", "#557b42"];
    ctx.lineWidth = 1.5;
    for (const tuft of biome.grass) {
      const sway = Math.sin(time * 1.5 + tuft.phase) * (levelNumber === 1 ? 2.8 : 2);
      ctx.strokeStyle = colors[tuft.tone];
      ctx.beginPath();
      ctx.moveTo(tuft.x, tuft.y);
      ctx.lineTo(tuft.x - tuft.size * 0.45 + sway, tuft.y - tuft.size);
      ctx.moveTo(tuft.x, tuft.y);
      ctx.lineTo(tuft.x + sway, tuft.y - tuft.size * 1.15);
      ctx.moveTo(tuft.x, tuft.y);
      ctx.lineTo(tuft.x + tuft.size * 0.5 + sway, tuft.y - tuft.size * 0.85);
      ctx.stroke();
    }
  }

  function drawStones() {
    for (const stone of biome.stones) {
      const shades = levelNumber >= 2
        ? ["#293b49", "#354f60", "#1e3342"]
        : ["#526052", "#687267", "#3f5147"];
      ctx.fillStyle = shades[stone.shade];
      ctx.fillRect(stone.x - stone.size * 0.55, stone.y - stone.size * 0.35, stone.size, stone.size * 0.72);
      ctx.fillStyle = "rgba(198, 211, 183, 0.18)";
      ctx.fillRect(stone.x - stone.size * 0.35, stone.y - stone.size * 0.28, stone.size * 0.55, 2);
    }
  }

  function drawLilies() {
    const time = performance.now() / 1000;
    for (const lily of biome.lilies) {
      const drift = Math.sin(time + lily.phase) * 1.5;
      ctx.fillStyle = levelNumber >= 2 ? "#1d4452" : "#376b45";
      ctx.beginPath();
      ctx.arc(lily.x + drift, lily.y, lily.size, 0.18, Math.PI * 1.82);
      ctx.lineTo(lily.x + drift, lily.y);
      ctx.fill();
      ctx.fillStyle = levelNumber >= 2 ? "#75a7a5" : "#8ab865";
      ctx.fillRect(lily.x + drift - 1, lily.y - lily.size * 0.35, 2, 2);
    }
  }

  function drawTree(tree) {
    ctx.save();
    ctx.translate(tree.x, tree.y);
    ctx.scale(tree.scale, tree.scale);
    if (levelNumber === 3) {
      ctx.strokeStyle = "#25251f";
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.moveTo(0, 38);
      ctx.lineTo(0, -25);
      ctx.lineTo(-18, -48);
      ctx.moveTo(-2, -12);
      ctx.lineTo(22, -38);
      ctx.moveTo(0, -25);
      ctx.lineTo(8, -58);
      ctx.stroke();
      ctx.strokeStyle = "#4a4a36";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-18, -48);
      ctx.lineTo(-31, -57);
      ctx.moveTo(22, -38);
      ctx.lineTo(35, -45);
      ctx.stroke();
      ctx.fillStyle = "rgba(151, 255, 105, 0.13)";
      ctx.beginPath();
      ctx.arc(0, -18, 38, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }
    ctx.fillStyle = levelNumber >= 2 ? "#08131d" : "#17251c";
    ctx.fillRect(-8, -8, 16, 49);
    ctx.fillStyle = levelNumber >= 2 ? "#10232b" : "#2f4a32";
    ctx.fillRect(-5, -5, 10, 43);
    ctx.fillStyle = levelNumber >= 2 ? "#18333c" : "#31583b";
    ctx.beginPath();
    ctx.arc(0, -18, 31, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = levelNumber >= 2 ? "#1d414a" : "#477648";
    ctx.beginPath();
    ctx.arc(-17, -27, 20, 0, Math.PI * 2);
    ctx.arc(19, -23, 21, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = levelNumber >= 2 ? "#2b5360" : "#648a51";
    ctx.fillRect(-20, -39, 13, 8);
    ctx.fillRect(11, -32, 16, 7);
    ctx.restore();
  }

  function drawReedBeds() {
    const time = performance.now() / 1000;
    for (let i = 0; i < 42; i++) {
      const x = (i * 79 + 18) % WORLD.width;
      const y = 62 + ((i * 117) % (WORLD.height - 78));
      const sway = Math.sin(time * 1.2 + i) * 2;
      ctx.strokeStyle = levelNumber >= 2
        ? (i % 3 === 0 ? "#315c64" : "#1f4551")
        : (i % 3 === 0 ? "#5f8b4a" : "#3d6741");
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + sway, y - 17, x - 3 + sway, y - 34);
      ctx.moveTo(x + 4, y);
      ctx.quadraticCurveTo(x + 7 + sway, y - 12, x + 9 + sway, y - 27);
      ctx.stroke();
    }

  }

  function drawLevelOneAtmosphere() {
    const time = performance.now() / 1000;
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    for (const mote of biome.motes) {
      const x = mote.x + Math.sin(time * 0.55 + mote.phase) * mote.drift;
      const y = mote.y + Math.cos(time * 0.38 + mote.phase) * 8;
      const pulse = 0.45 + Math.sin(time * 1.8 + mote.phase) * 0.25;
      const colors = ["#d8f1a8", "#f7e7a2", "#9ed8b4"];
      ctx.globalAlpha = Math.max(0.12, pulse);
      ctx.fillStyle = colors[mote.tone];
      ctx.fillRect(Math.round(x), Math.round(y), mote.size, mote.size);
    }
    ctx.restore();
  }

  function drawLevelThreeAtmosphere() {
    const time = performance.now() / 1000;
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    for (const mote of biome.motes) {
      const x = mote.x + Math.sin(time * 0.72 + mote.phase) * mote.drift * 1.25;
      const y = mote.y + Math.cos(time * 0.48 + mote.phase) * 13;
      const pulse = 0.32 + Math.sin(time * 2.2 + mote.phase) * 0.24;
      const colors = ["#8be9ff", "#c69cff", "#89ffd5"];
      ctx.globalAlpha = Math.max(0.16, pulse);
      ctx.shadowBlur = 10;
      ctx.shadowColor = colors[mote.tone];
      ctx.fillStyle = colors[mote.tone];
      ctx.fillRect(Math.round(x), Math.round(y), mote.size * 1.25, mote.size * 1.25);
    }
    ctx.restore();
  }

  function drawLevelMarkers() {
      const start = activeLevel.start;
      const exit = activeLevel.exit;
      const exitReady = hasEscapeRequirements();
      const time = performance.now() / 1000;

      ctx.save();
      const midnight = levelNumber >= 2;
      ctx.strokeStyle = midnight ? "rgba(133, 202, 238, 0.88)" : "rgba(245, 239, 153, 0.86)";
      ctx.lineWidth = 3;
      ctx.setLineDash([7, 7]);
      ctx.beginPath();
      ctx.arc(start.x, start.y, 31 + Math.sin(time * 2) * 2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = midnight ? "#93d1ec" : "#f7e78a";
      ctx.fillRect(start.x - 2, start.y - 21, 4, 23);
      ctx.beginPath();
      ctx.moveTo(start.x + 2, start.y - 20);
      ctx.lineTo(start.x + 17, start.y - 14);
      ctx.lineTo(start.x + 2, start.y - 8);
      ctx.fill();
      ctx.fillStyle = midnight ? "#d6eff8" : "#f3f1c4";
      ctx.font = "600 11px monospace";
      ctx.textAlign = "center";
      ctx.fillText("START", start.x, start.y + 43);

      ctx.shadowBlur = exitReady ? 22 : 8;
      ctx.shadowColor = exitReady
        ? (midnight ? "#87e8ff" : "#b9ef45")
        : (midnight ? "#4f7899" : "#d5b85c");
      ctx.fillStyle = exitReady
        ? (midnight ? "#87e8ff" : "#b9ef45")
        : (midnight ? "#385b74" : "#b89a4f");
      ctx.fillRect(exit.x - 27, exit.y - 24, 8, 48);
      ctx.fillRect(exit.x + 19, exit.y - 24, 8, 48);
      ctx.fillRect(exit.x - 27, exit.y - 24, 54, 8);
      ctx.shadowBlur = 0;
      ctx.fillStyle = exitReady
        ? (midnight ? "rgba(135, 232, 255, 0.16)" : "rgba(185, 239, 69, 0.15)")
        : "rgba(15, 24, 17, 0.5)";
      ctx.fillRect(exit.x - 19, exit.y - 16, 38, 40);
      ctx.fillStyle = midnight ? "#d8effb" : "#eef5d6";
      const exitHealth = activeLevel.exitHealth || 35;
      const exitStamina = activeLevel.exitStamina || 20;
      ctx.fillText(
        exitReady ? "EXIT" : `EXIT • NEEDS: ${supplyGoal} / ${exitHealth} / ${exitStamina}`,
        exit.x,
        exit.y + 43
      );
      ctx.restore();
  }

  function drawFog() {
    const time = performance.now() / 1000;
    ctx.save();
    ctx.globalCompositeOperation = levelNumber >= 2 ? "source-over" : "screen";
    ctx.fillStyle = levelNumber === 3
      ? "rgba(117, 207, 73, 0.095)"
      : levelNumber >= 2
        ? "rgba(91, 129, 170, 0.075)"
        : "rgba(157, 181, 155, 0.055)";
    const fogCount = levelNumber >= 2 ? (levelNumber === 3 ? 12 : 8) : 5;
    for (let i = 0; i < fogCount; i++) {
      const x = ((time * (8 + i * 2) + i * 260) % (WORLD.width + 240)) - 120;
      const y = levelNumber === 3 ? 35 + i * 48 : levelNumber >= 2 ? 55 + i * 65 : 95 + i * 84;
      ctx.beginPath();
      ctx.ellipse(
        x,
        y,
        levelNumber === 3 ? 200 : levelNumber >= 2 ? 170 : 130,
        levelNumber === 3 ? 42 : levelNumber >= 2 ? 34 : 24,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
    ctx.restore();
  }

  function drawRipples() {
    ripples.forEach((ripple) => {
      ctx.strokeStyle = levelNumber >= 2
        ? `rgba(118, 190, 231, ${ripple.life * 0.22})`
        : `rgba(185, 239, 69, ${ripple.life * 0.16})`;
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
    const pulse = 1 + Math.sin(performance.now() / 180 + pickup.phase) * 0.08;
    ctx.scale(pulse, pulse);
    const colors = { crate: "#b9ef45", berry: "#dc68d3", medkit: "#f06a43", ration: "#e7c56b" };
    ctx.shadowColor = colors[pickup.type];
    ctx.fillStyle = colors[pickup.type];
    if (pickup.type === "berry") {
      ctx.beginPath();
      ctx.arc(-4, 2, 6, 0, Math.PI * 2);
      ctx.arc(4, 2, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#6f9e45";
      ctx.fillRect(-1, -8, 2, 5);
      ctx.fillRect(1, -7, 6, 2);
    } else if (pickup.type === "ration") {
      ctx.fillRect(-10, -7, 20, 14);
      ctx.fillStyle = "#6d4c2e";
      ctx.fillRect(-7, -4, 14, 8);
    } else {
      ctx.fillRect(-9, -9, 18, 18);
    }
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#07120c";
    if (pickup.type === "medkit") {
      ctx.fillRect(-2, -6, 4, 12);
      ctx.fillRect(-6, -2, 12, 4);
    } else if (pickup.type === "crate") {
      ctx.fillRect(-5, -3, 10, 6);
    } else if (pickup.type === "ration") {
      ctx.fillRect(-5, -1, 10, 2);
    }
    ctx.restore();
  }

  function drawPickupEffect(effect) {
    ctx.save();
    ctx.globalAlpha = effect.life / 0.55;
    ctx.strokeStyle = effect.color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(effect.x, effect.y, 12 + (0.55 - effect.life) * 55, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function drawRewardPopup(popup) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, popup.life * 2);
    ctx.fillStyle = popup.color;
    ctx.font = "700 13px monospace";
    ctx.textAlign = "center";
    ctx.fillText(popup.text, popup.x, popup.y);
    ctx.restore();
  }

  function drawEnemy(enemy) {
    ctx.save();
    ctx.translate(enemy.x, enemy.y);
    ctx.rotate(enemy.angle);
    ctx.fillStyle = enemy.type === "gator"
      ? "#3d5f3f"
      : enemy.type === "frog"
        ? "#70b45c"
        : "#7b8b3e";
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
    } else if (enemy.type === "frog") {
      ctx.beginPath();
      ctx.ellipse(0, 0, enemy.radius, enemy.radius * 0.72, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#d6e68b";
      ctx.fillRect(-6, -5, 4, 4);
      ctx.fillRect(2, -5, 4, 4);
      ctx.fillStyle = "#2a432c";
      ctx.fillRect(-5, -4, 2, 2);
      ctx.fillRect(3, -4, 2, 2);
    } else {
      ctx.ellipse(0, 0, enemy.radius * 1.5, enemy.radius * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#d6de86";
      ctx.fillRect(8, -2, 5, 4);
    }
    ctx.restore();
  }

  function drawPlayer() {
    const step = player.moving ? Math.sin(player.walkCycle) : 0;
    const bob = player.moving ? Math.abs(Math.sin(player.walkCycle)) * 1.5 : 0;
    const facingLeft = player.facing === "left";
    const facingRight = player.facing === "right";
    const facingUp = player.facing === "up";

    ctx.save();
    ctx.translate(Math.round(player.x), Math.round(player.y + bob));
    ctx.globalAlpha = player.invulnerable > 0 && Math.floor(player.invulnerable * 10) % 2 ? 0.45 : 1;

    ctx.fillStyle = "rgba(2, 8, 5, 0.38)";
    ctx.beginPath();
    ctx.ellipse(0, 17, 14, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#2b4935";
    ctx.fillRect(-10, 4, 7, 13 + step * 2);
    ctx.fillRect(3, 4, 7, 13 - step * 2);
    ctx.fillStyle = "#17271e";
    ctx.fillRect(-11, 15 + step * 2, 8, 4);
    ctx.fillRect(3, 15 - step * 2, 8, 4);

    ctx.fillStyle = "#d0aa67";
    ctx.fillRect(-13, -6, 26, 14);
    ctx.fillStyle = "#627849";
    ctx.fillRect(-11, -6, 22, 13);
    ctx.fillStyle = "#3d5d43";
    ctx.fillRect(-13, -3, 5, 10);
    ctx.fillRect(8, -3, 5, 10);

    ctx.fillStyle = "#8e6044";
    ctx.fillRect(-8, -18, 16, 14);
    ctx.fillStyle = "#d8a576";
    ctx.fillRect(-7, -17, 14, 12);
    ctx.fillStyle = "#30251d";
    ctx.fillRect(-8, -18, 16, 4);

    ctx.fillStyle = "#c49a55";
    ctx.fillRect(-11, -22, 22, 5);
    ctx.fillStyle = "#e1b96d";
    ctx.fillRect(-8, -25, 16, 4);
    ctx.fillStyle = "#5b412b";
    ctx.fillRect(-7, -18, 14, 2);

    if (!facingUp) {
      ctx.fillStyle = "#1d2a22";
      if (facingLeft) {
        ctx.fillRect(-6, -14, 3, 3);
      } else if (facingRight) {
        ctx.fillRect(3, -14, 3, 3);
      } else {
        ctx.fillRect(-5, -14, 3, 3);
        ctx.fillRect(2, -14, 3, 3);
      }
    }

    ctx.fillStyle = "#b9ef45";
    ctx.fillRect(facingLeft ? -16 : facingRight ? 11 : -3, -5, 5, 5);
    if (poisonFlash > 0) {
      ctx.globalCompositeOperation = "screen";
      ctx.fillStyle = `rgba(166, 255, 82, ${poisonFlash * 2.2})`;
      ctx.fillRect(-18, -27, 36, 48);
      ctx.globalCompositeOperation = "source-over";
    }
    if (player.currentPenalty > 0) {
      ctx.strokeStyle = `rgba(112, 200, 235, ${0.45 + player.currentPenalty * 0.35})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 23 + player.currentPenalty * 4, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  function moveToward(value, target, maxDelta) {
    if (value < target) return Math.min(value + maxDelta, target);
    if (value > target) return Math.max(value - maxDelta, target);
    return target;
  }

  function applyWorldBounds() {
    if (player.x < WORLD_BOUNDS.left) {
      player.x = WORLD_BOUNDS.left;
      player.vx = Math.max(0, player.vx);
    } else if (player.x > WORLD_BOUNDS.right) {
      player.x = WORLD_BOUNDS.right;
      player.vx = Math.min(0, player.vx);
    }

    if (player.y < WORLD_BOUNDS.top) {
      player.y = WORLD_BOUNDS.top;
      player.vy = Math.max(0, player.vy);
    } else if (player.y > WORLD_BOUNDS.bottom) {
      player.y = WORLD_BOUNDS.bottom;
      player.vy = Math.min(0, player.vy);
    }
  }

  function canEscape() {
    return hasEscapeRequirements() &&
      distance(player, activeLevel.exit) < activeLevel.exit.radius + player.radius;
  }

  function hasEscapeRequirements() {
    const exitHealth = activeLevel.exitHealth || 35;
    const exitStamina = activeLevel.exitStamina || 20;
    const switchesReady = levelNumber === 1 ||
      activeLevel.switches.every((switchData) => mechanismState.switches[switchData.id]);
    return supplies >= supplyGoal &&
      health >= exitHealth &&
      stamina >= exitStamina &&
      switchesReady &&
      hazardHits === 0;
  }

  function getRecoveryPoint() {
    return activeLevel.recoveryPoints.find(
      (point) => distance(player, point) < point.radius
    );
  }

  function getRouteStatus() {
    const safeDistance = distanceToPolyline(player, activeLevel.safeRoute);
    const dangerDistance = distanceToPolyline(player, activeLevel.dangerRoute);
    if (safeDistance < 52 && dangerDistance < 52) return "wild";
    if (safeDistance < 52) return "safe";
    if (dangerDistance < 52) return "danger";
    return "wild";
  }

  function getRouteDrainMultiplier(route) {
    if (route === "safe") return 0.72;
    if (route === "danger") return 1.7;
    return 1.08;
  }

  function distanceToPolyline(point, polyline) {
    let closest = Infinity;
    for (let i = 1; i < polyline.length; i++) {
      closest = Math.min(closest, pointToSegmentDistance(point, polyline[i - 1], polyline[i]));
    }
    return closest;
  }

  function pointToSegmentDistance(point, start, end) {
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const lengthSquared = dx * dx + dy * dy;
    if (lengthSquared === 0) return distance(point, start);
    const projection = clamp(
      ((point.x - start.x) * dx + (point.y - start.y) * dy) / lengthSquared,
      0,
      1
    );
    return Math.hypot(
      point.x - (start.x + projection * dx),
      point.y - (start.y + projection * dy)
    );
  }

  function getTerrainMultiplier() {
    const inMud = biome.mud.some((patch) =>
      ellipseContains(patch, player.x, player.y, player.radius, patch.angle)
    );
    return inMud ? 0.58 : 1;
  }

  function resolveTerrainCollisions() {
    for (let index = 0; index < biome.deepWater.length; index++) {
      const water = biome.deepWater[index];
      if (
        ellipseContains(water, player.x, player.y, player.radius) &&
        !isPlayerOnActiveBridge(index)
      ) {
        const dx = player.x - water.x;
        const dy = player.y - water.y;
        const safeRadiusX = water.rx + player.radius;
        const safeRadiusY = water.ry + player.radius;
        const ellipseAngle = Math.atan2(dy / safeRadiusY, dx / safeRadiusX);
        const safeX = water.x + Math.cos(ellipseAngle) * safeRadiusX;
        const safeY = water.y + Math.sin(ellipseAngle) * safeRadiusY;
        player.x = safeX;
        player.y = safeY;
        player.vx *= -0.18;
        player.vy *= -0.18;
      }
    }

    for (const stone of biome.stones) {
      resolveCircleCollision(stone.x, stone.y, stone.size * 0.62);
    }
    for (const tree of biome.trees) {
      resolveCircleCollision(tree.x, tree.y, 24 * tree.scale);
    }
    for (const ruin of biome.ruins) {
      resolveCircleCollision(ruin.x, ruin.y, ruin.radius * 0.72);
    }
    for (const log of biome.logs) {
      const localX = (player.x - log.x) * Math.cos(-log.angle) - (player.y - log.y) * Math.sin(-log.angle);
      const localY = (player.x - log.x) * Math.sin(-log.angle) + (player.y - log.y) * Math.cos(-log.angle);
      const closestX = clamp(localX, -log.length / 2, log.length / 2);
      const closestY = clamp(localY, -log.radius, log.radius);
      const dx = localX - closestX;
      const dy = localY - closestY;
      if (dx * dx + dy * dy < player.radius * player.radius) {
        const angle = Math.atan2(dy, dx) + log.angle;
        const push = player.radius - Math.hypot(dx, dy);
        player.x += Math.cos(angle) * push;
        player.y += Math.sin(angle) * push;
        player.vx *= 0.25;
        player.vy *= 0.25;
      }
    }
    for (const obstacle of floatingObstacles) {
      if (distance(player, obstacle) < player.radius + obstacle.radius) markHazardHit();
      resolveCircleCollision(obstacle.x, obstacle.y, obstacle.radius);
    }
    for (const gate of activeLevel.gates) {
      if (mechanismState.gates[gate.id] < 0.92) resolveGateCollision(gate);
    }
  }

  function isPlayerOnActiveBridge(waterIndex) {
    return activeLevel.bridges.some((bridge) =>
      bridge.waterIndex === waterIndex &&
      mechanismState.bridges[bridge.id] > 0.85 &&
      pointInRotatedRect(player, bridge)
    );
  }

  function pointInRotatedRect(point, rect) {
    const dx = point.x - rect.x;
    const dy = point.y - rect.y;
    const localX = dx * Math.cos(-rect.angle) - dy * Math.sin(-rect.angle);
    const localY = dx * Math.sin(-rect.angle) + dy * Math.cos(-rect.angle);
    return (
      Math.abs(localX) < rect.length / 2 + player.radius &&
      Math.abs(localY) < rect.width / 2 + player.radius
    );
  }

  function resolveGateCollision(gate) {
    const dx = player.x - gate.x;
    const dy = player.y - gate.y;
    const localX = dx * Math.cos(-gate.angle) - dy * Math.sin(-gate.angle);
    const localY = dx * Math.sin(-gate.angle) + dy * Math.cos(-gate.angle);
    const closestX = clamp(localX, -gate.width / 2, gate.width / 2);
    const closestY = clamp(localY, -gate.height / 2, gate.height / 2);
    const deltaX = localX - closestX;
    const deltaY = localY - closestY;
    const currentDistance = Math.hypot(deltaX, deltaY);
    if (currentDistance < player.radius) {
      const localAngle = currentDistance > 0
        ? Math.atan2(deltaY, deltaX)
        : gate.angle;
      const push = player.radius - currentDistance;
      player.x += Math.cos(localAngle + gate.angle) * push;
      player.y += Math.sin(localAngle + gate.angle) * push;
      player.vx *= 0.2;
      player.vy *= 0.2;
    }
  }

  function ellipseContains(ellipse, x, y, padding, rotation = 0) {
    const dx = x - ellipse.x;
    const dy = y - ellipse.y;
    const localX = dx * Math.cos(-rotation) - dy * Math.sin(-rotation);
    const localY = dx * Math.sin(-rotation) + dy * Math.cos(-rotation);
    const normalizedX = localX / (ellipse.rx + padding);
    const normalizedY = localY / (ellipse.ry + padding);
    return normalizedX * normalizedX + normalizedY * normalizedY < 1;
  }

  function resolveCircleCollision(x, y, radius) {
    const dx = player.x - x;
    const dy = player.y - y;
    const minimumDistance = player.radius + radius;
    const currentDistance = Math.hypot(dx, dy);
    if (currentDistance < minimumDistance) {
      const angle = currentDistance > 0 ? Math.atan2(dy, dx) : random(0, Math.PI * 2);
      const push = minimumDistance - currentDistance;
      player.x += Math.cos(angle) * push;
      player.y += Math.sin(angle) * push;
      player.vx *= 0.25;
      player.vy *= 0.25;
    }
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
    vignette.addColorStop(1, levelNumber >= 2 ? "rgba(0,4,15,0.68)" : "rgba(0,0,0,0.48)");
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
    if (event.code === "KeyE" && !event.repeat && state === "playing") {
      activateNearbySwitch();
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
  restartButton.addEventListener("click", () => {
    if (pendingLevelTwo) beginLevelTwo();
    else if (pendingLevelThree) beginLevelThree();
    else startGame();
  });
  interactButton.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    if (state === "playing") activateNearbySwitch();
  });
  soundButton.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundIcon.textContent = soundEnabled ? "♪" : "×";
    soundLabel.textContent = soundEnabled ? "ON" : "OFF";
    soundButton.setAttribute("aria-label", soundEnabled ? "Mute sound" : "Enable sound");
    if (soundEnabled) {
      if (levelNumber >= 2) startAtmosphericSound();
      else tone(320, 0.08, "sine");
    } else {
      stopAtmosphericSound();
    }
  });

  resizeCanvas();
  resetGame();
  requestAnimationFrame(frame);
})();
