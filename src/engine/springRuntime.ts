/**
 * Clean-room Spring Physics, Pointer Velocity, Rubber-Band & Autonomous Showcase Loop Runtime.
 * Exported as zero-dependency vanilla JS string for inline single-file HTML sandboxes.
 */
export const SPRING_RUNTIME_JS = `
(function(global) {
  const FORMA = global.FORMA || (global.FORMA = {});

  class Spring {
    constructor(initial = 0, opts = {}) {
      this.value = initial;
      this.target = initial;
      this.velocity = 0;
      this.stiffness = opts.stiffness ?? 280;
      this.damping = opts.damping ?? 24;
      this.mass = opts.mass ?? 1;
      this.precision = opts.precision ?? 0.0005;
    }
    set(target) {
      this.target = target;
    }
    snap(val) {
      this.value = val;
      this.target = val;
      this.velocity = 0;
    }
    impulse(v) {
      this.velocity += v;
    }
    step(dt) {
      const clampedDt = Math.min(Math.max(dt, 0.001), 0.04);
      const subSteps = 2;
      const h = clampedDt / subSteps;
      for (let i = 0; i < subSteps; i++) {
        const force = -this.stiffness * (this.value - this.target);
        const damp = -this.damping * this.velocity;
        const accel = (force + damp) / this.mass;
        this.velocity += accel * h;
        this.value += this.velocity * h;
      }
      if (Math.abs(this.velocity) < this.precision && Math.abs(this.target - this.value) < this.precision) {
        this.value = this.target;
        this.velocity = 0;
      }
      return this.value;
    }
    get isSettled() {
      return this.velocity === 0 && this.value === this.target;
    }
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smoothstep(edge0, edge1, x) {
    const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  /**
   * iOS-style logarithmic rubber-band resistance beyond bounds.
   */
  function rubberBand(offset, dimension = 120, constant = 0.55) {
    const sign = offset < 0 ? -1 : 1;
    const abs = Math.abs(offset);
    return sign * ((abs * dimension * constant) / (dimension + constant * abs));
  }

  /**
   * Magnetic notch attraction near discrete detent stops.
   */
  function magneticSnap(value, stops, radius = 0.06, strength = 0.72) {
    let best = value;
    let bestDist = Infinity;
    for (let i = 0; i < stops.length; i++) {
      const d = Math.abs(value - stops[i]);
      if (d < bestDist) {
        bestDist = d;
        best = stops[i];
      }
    }
    if (bestDist < radius) {
      const pull = (1 - bestDist / radius) * strength;
      return lerp(value, best, pull);
    }
    return value;
  }

  /**
   * Autonomous Showcase Loop with seamless pointer handoff.
   */
  function createLoop(callback) {
    let rafId = 0;
    let last = performance.now();
    let elapsed = 0;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function tick(now) {
      const rawDt = Math.max(0, Math.min((now - last) / 1000, 0.05));
      last = now;
      const speed = reduced ? 0.35 : (FORMA.speed || 1);
      const dt = rawDt * speed;
      elapsed += dt;
      callback({ dt, rawDt, elapsed, now, speed, reduced });
      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }

  function createIdleController(element, idleDelayMs = 2600) {
    let isInteracting = false;
    let lastInputTime = -99999;

    const touch = () => {
      isInteracting = true;
      lastInputTime = performance.now();
    };
    const release = () => {
      lastInputTime = performance.now();
      isInteracting = false;
    };

    element.addEventListener('pointerdown', touch);
    element.addEventListener('pointermove', (e) => {
      if (e.buttons > 0 || e.pointerType === 'mouse') {
        lastInputTime = performance.now();
      }
    });
    window.addEventListener('pointerup', release);
    element.addEventListener('pointerleave', () => {
      isInteracting = false;
    });

    return {
      get active() {
        return isInteracting || (performance.now() - lastInputTime < idleDelayMs);
      },
      get idle() {
        return !isInteracting && (performance.now() - lastInputTime >= idleDelayMs);
      },
      markInput() {
        lastInputTime = performance.now();
      }
    };
  }

  FORMA.Spring = Spring;
  FORMA.clamp = clamp;
  FORMA.lerp = lerp;
  FORMA.smoothstep = smoothstep;
  FORMA.rubberBand = rubberBand;
  FORMA.magneticSnap = magneticSnap;
  FORMA.createLoop = createLoop;
  FORMA.createIdleController = createIdleController;
})(window);
`;
