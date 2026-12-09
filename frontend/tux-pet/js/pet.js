/*
 * Tux Pet — mascote animado (módulo independente)
 *
 * Integração: basta incluir css/pet.css e este script em qualquer página.
 * O script cria o elemento do mascote sozinho e descobre a pasta assets/
 * a partir do próprio caminho (../assets em relação a js/), então funciona
 * em qualquer rota ou servidor estático (ex.: FastAPI StaticFiles).
 *
 * Configuração opcional, ANTES de carregar o script:
 *   window.TuxPetConfig = { assetsPath: "/static/tux/assets", speed: 55, enabled: true };
 *
 * Ou via atributos no <script>: data-assets-path="..." data-speed="55"
 */
(() => {
  if (window.tuxPet) return; // evita carregar duas vezes

  // ---------- Configuração ----------
  const script = document.currentScript;
  const userCfg = window.TuxPetConfig || {};
  const cfg = {
    enabled: true,
    assetsPath: null,            // se nulo, deduz a partir do caminho do script
    speed: 55,                   // px/s caminhando
    gravity: 1700,               // px/s²
    bottom: 12,                  // distância do chão da janela (px)
    // Intervalo entre ações espontâneas (ms). Sorteado a cada vez.
    minInterval: 4000,
    maxInterval: 16000,
    ...userCfg,
  };
  if (script) {
    if (script.dataset.assetsPath) cfg.assetsPath = script.dataset.assetsPath;
    if (script.dataset.speed) cfg.speed = Number(script.dataset.speed);
    if (script.dataset.enabled === "false") cfg.enabled = false;
  }
  if (!cfg.enabled) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reducedMotion.matches) return;

  function resolveAssetsPath() {
    if (cfg.assetsPath) return cfg.assetsPath.replace(/\/$/, "");
    if (script && script.src) {
      return new URL("../assets", script.src).href.replace(/\/$/, "");
    }
    return "assets";
  }
  const ASSETS = resolveAssetsPath();

  // ---------- Elemento ----------
  let pet = document.getElementById("tux-pet");
  let sprite = document.getElementById("tux-sprite");
  if (!pet) {
    pet = document.createElement("div");
    pet.id = "tux-pet";
    pet.setAttribute("aria-hidden", "true");
    sprite = document.createElement("img");
    sprite.id = "tux-sprite";
    sprite.alt = "";
    sprite.draggable = false;
    pet.appendChild(sprite);
    document.body.appendChild(pet);
  } else if (!sprite) {
    sprite = pet.querySelector("img");
  }
  pet.style.bottom = `${cfg.bottom}px`;

  // ---------- Quadros ----------
  const frames = (name, n) =>
    Array.from({ length: n }, (_, i) => `${ASSETS}/${name}/${name}-${i + 1}.png`);

  const FRAMES = {
    walk: frames("walk", 6),
    idle: frames("idle", 2),
    stand: frames("stand", 1),
    jump: frames("jump", 1),
    skid: frames("skid", 1),
    duck: frames("duck", 1),
    backflip: frames("backflip", 1),
    buttjump: frames("buttjump", 1),
  };

  Object.values(FRAMES).flat().forEach((src) => {
    const img = new Image();
    img.src = src;
  });

  const FRAME_MS = { walk: 115, idle: 520 };

  // ---------- Estado ----------
  let x = 0;
  let y = 0;                     // altura acima do chão
  let vx = 0;
  let vy = 0;
  let dir = 1;                   // 1 = direita, -1 = esquerda
  let state = "walk";
  let frame = 0;
  let frameClock = 0;
  let stateUntil = 0;
  let nextActionAt = 0;
  let spin = 0;
  let onLand = null;
  let lastAction = null;
  let lastTime = 0;

  const rand = (a, b) => Math.random() * (b - a) + a;
  const maxX = () => Math.max(0, window.innerWidth - pet.offsetWidth);

  function setSprite(name, i = 0) {
    const list = FRAMES[name];
    const src = list[i % list.length];
    if (sprite.getAttribute("src") !== src) sprite.setAttribute("src", src);
  }

  function render() {
    pet.style.left = `${x}px`;
    pet.style.transform = `translateY(${-y}px) scaleX(${dir})`;
    sprite.style.transform = spin ? `rotate(${spin}deg)` : "";
  }

  // Intervalos bem variados: ora ações seguidas, ora longas caminhadas.
  function scheduleNextAction(now) {
    const r = Math.random();
    let wait;
    if (r < 0.25) wait = rand(cfg.minInterval, cfg.minInterval * 1.8);          // curto
    else if (r < 0.75) wait = rand(cfg.minInterval * 1.8, cfg.maxInterval * 0.7); // médio
    else wait = rand(cfg.maxInterval * 0.7, cfg.maxInterval * 1.4);             // longo
    nextActionAt = now + wait;
  }

  function enter(next, now) {
    state = next;
    frame = 0;
    frameClock = now;
    onLand = null;
    spin = 0;
    sprite.style.transform = "";
  }

  // ---------- Estados ----------
  function startWalk(now) {
    enter("walk", now);
    vx = 0;
    setSprite("walk", 0);
    scheduleNextAction(now);
  }

  function startStand(now, next) {
    enter("stand", now);
    stateUntil = now + 350;
    onLand = next;               // reaproveitado como "próximo estado"
    setSprite("stand");
  }

  function startIdle(now) {
    enter("idle", now);
    stateUntil = now + rand(1500, 3500);
    setSprite("idle", 0);
  }

  function startDuck(now) {
    enter("duck", now);
    stateUntil = now + rand(800, 1400);
    setSprite("duck");
  }

  function startSkid(now) {
    enter("skid", now);
    vx = -dir * cfg.speed * 1.6;
    stateUntil = now + 380;
    setSprite("skid");
  }

  function startJump(now) {
    enter("jump", now);
    vx = dir * rand(60, 120);
    vy = rand(560, 720);
    setSprite("jump");
    onLand = (t) => startStand(t, startWalk);
  }

  function startBackflip(now) {
    enter("backflip", now);
    vx = -dir * 70;
    vy = 760;
    setSprite("backflip");
    onLand = (t) => startStand(t, startWalk);
  }

  function startButtjump(now) {
    enter("buttjump-up", now);
    vx = 0;
    vy = 640;
    setSprite("buttjump");
    onLand = startDuck;            // ao bater no chão, agacha antes de levantar
  }

  // ---------- Ações espontâneas ----------
  const ACTIONS = [
    { name: "idle", weight: 3, run: startIdle },
    { name: "jump", weight: 3, run: startJump },
    { name: "backflip", weight: 2, run: startBackflip },
    { name: "buttjump", weight: 2, run: startButtjump },
  ];

  function pickRandomAction(now) {
    // Não repete a mesma ação duas vezes seguidas.
    const pool = ACTIONS.filter((a) => a.name !== lastAction);
    const total = pool.reduce((s, a) => s + a.weight, 0);
    let r = Math.random() * total;
    for (const a of pool) {
      r -= a.weight;
      if (r <= 0) {
        lastAction = a.name;
        a.run(now);
        return;
      }
    }
  }

  // ---------- Física no ar ----------
  function airborne(dt, now) {
    x += vx * dt;
    vy -= cfg.gravity * dt;
    y += vy * dt;

    if (state === "backflip") spin += -dir * 360 * (dt / 0.9);
    if (state === "buttjump-up" && vy <= 0) {
      state = "buttjump-down";
      vy = -900;
    }
    x = Math.max(0, Math.min(x, maxX()));

    if (y <= 0) {
      y = 0;
      vy = 0;
      vx = 0;
      spin = 0;
      sprite.style.transform = "";
      const cb = onLand;
      onLand = null;
      (cb || startWalk)(now);
    }
  }

  // ---------- Loop ----------
  function tick(now) {
    if (!lastTime) {
      lastTime = now;
      scheduleNextAction(now);
    }
    const dt = Math.min((now - lastTime) / 1000, 0.04);
    lastTime = now;

    switch (state) {
      case "walk": {
        x += dir * cfg.speed * dt;
        if (now - frameClock >= FRAME_MS.walk) {
          frame = (frame + 1) % FRAMES.walk.length;
          setSprite("walk", frame);
          frameClock = now;
        }
        const limit = maxX();
        if (x >= limit || x <= 0) {
          x = x >= limit ? limit : 0;
          startSkid(now);
        } else if (now >= nextActionAt) {
          pickRandomAction(now);
        }
        break;
      }

      case "idle":
        if (now - frameClock >= FRAME_MS.idle) {
          frame = (frame + 1) % FRAMES.idle.length;
          setSprite("idle", frame);
          frameClock = now;
        }
        if (now >= stateUntil) startStand(now, startWalk);
        break;

      case "stand":
        if (now >= stateUntil) {
          const next = onLand;
          onLand = null;
          (next || startWalk)(now);
        }
        break;

      case "duck":
        if (now >= stateUntil) startStand(now, startWalk);
        break;

      case "skid": {
        const t = Math.max(0, (stateUntil - now) / 380);
        x += vx * t * dt;
        x = Math.max(0, Math.min(x, maxX()));
        if (now >= stateUntil) {
          dir = -dir;
          startWalk(now);
        }
        break;
      }

      case "jump":
      case "backflip":
      case "buttjump-up":
      case "buttjump-down":
        airborne(dt, now);
        break;
    }

    render();
    requestAnimationFrame(tick);
  }

  window.addEventListener("resize", () => {
    x = Math.min(x, maxX());
    render();
  });

  // ---------- API pública (útil para testes e integração) ----------
  window.tuxPet = {
    animations: ["walk", "idle", "jump", "backflip", "buttjump", "skid"],
    play(name) {
      const now = performance.now();
      y = 0;
      const map = {
        walk: startWalk, idle: startIdle, jump: startJump,
        backflip: startBackflip, buttjump: startButtjump, skid: startSkid,
        duck: startDuck,
      };
      if (map[name]) map[name](now);
    },
    config: cfg,
  };

  setSprite("walk", 0);
  render();
  requestAnimationFrame(tick);
})();
