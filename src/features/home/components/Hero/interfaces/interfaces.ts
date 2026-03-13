export interface Particle {
  x: number;
  y: number;
  baseY: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  color: string;
  phase: number;
  speed: number;
}

export interface Mouse {
  x: number;
  y: number;
}