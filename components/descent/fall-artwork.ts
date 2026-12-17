import { portrait } from "../../content/portfolio";

export const canvasWidth = 520;
export const canvasHeight = Math.round(canvasWidth * portrait.height / portrait.width);
export const canvasPad = 46;
// Head and hand positions are normalized to each sprite. The yo-yo uses the same hand coordinates.
const release = { name: "release", src: "/images/vishnu/vishnu-space-release-scream.webp", head: 0.46, hand: [0.125, 0.433], string: 56, swing: -9 } as const;
const spaceGlide = { name: "glide", src: "/images/vishnu/vishnu-space-glide-gasp.webp", head: 0.29, hand: [0.038, 0.580], string: 66, swing: 15 } as const;
export const poses = [
  { name: "seated", src: "", head: 0.47, hand: [0.0742, 0.3703], string: 46, swing: 0 },
  release,
  spaceGlide,
  { name: "roll", src: "/images/vishnu/vishnu-space-roll-scream.webp", head: 0.67, hand: [0.107, 0.398], string: 73, swing: -14 },
  { ...spaceGlide, src: "/images/vishnu/vishnu-space-glide-bracing.webp", swing: 5 },
  { ...release, swing: -16 },
  { name: "bank", src: "/images/vishnu/vishnu-fall-bank-scream.webp", head: 0.42, hand: [0.048, 0.46], string: 61, swing: -16 },
  { name: "tumble", src: "/images/vishnu/vishnu-fall-tumble.webp", head: 0.75, hand: [0.90, 0.50], string: 50, swing: 15 },
  { ...spaceGlide, src: "/images/vishnu/vishnu-space-glide-shout.webp", swing: 9 },
  { name: "landing", src: "/images/vishnu/vishnu-fall-landing.webp", head: 0.53, hand: [0.052, 0.35], string: 45, swing: -25 },
] as const;
export const expressionScale = { seated: 0, release: 0.10, glide: 0, roll: 0.13, bank: 0.15, tumble: 0.07, landing: 0 };
type ArtPlacement = { image: HTMLImageElement; offsetY: number; headShift: number };
export const baselineOffset = (index: number) => poses[index].name === "landing" ? 0.064 : 0;

const clampUnit = (value: number) => Math.max(0, Math.min(1, value));

// Let the upper body lead the legs during a pose change. A soft band keeps
// the two silhouettes from appearing as two people across the entire frame.
export function poseBlend(progress: number, height: number, bandWidth: number) {
  const mixture = clampUnit((progress - height * (1 - bandWidth)) / bandWidth);
  return mixture * mixture * (3 - 2 * mixture);
}

// Let the upper torso flex while the shoes hold their positions.
export function bendAt(height: number, amount: number) {
  const weight = clampUnit((0.68 - height) / 0.58);
  return amount * weight * weight * (3 - 2 * weight);
}

// Trace only the person at the seated handoff, where the seated illustration
// includes chair pixels behind the shoulders, hands, and between the legs.
export const seatedCutout = "M283 0H515V168C503 191 487 207 465 221C516 225 562 236 585 263L660 346C710 360 744 390 746 437L730 495L695 504L680 474L672 427L630 418L604 422L586 449L580 479C650 493 699 523 709 574L733 707L791 911L855 976V1024H562L512 755L505 681L488 622C470 605 461 605 442 602C407 596 379 607 358 628L339 693L307 858L303 989H134L146 872L186 808L177 754L195 717L164 680L164 640L184 595L198 535L254 502L272 490L275 452L266 423L253 409L229 391L203 406L179 400L150 403L122 401L87 403L0 396V250L169 254L180 319C211 265 254 227 284 219L334 210L313 185L298 155L284 140Z";

export function paintPortrait(
  context: CanvasRenderingContext2D,
  from: ArtPlacement,
  to: ArtPlacement,
  silhouette: Path2D,
  cutSeated: boolean,
  progress: number,
  bend: number,
  bandWidth: number,
) {
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.clearRect(0, 0, canvasWidth + 2 * canvasPad, canvasHeight);

  function paint({ image, offsetY, headShift }: ArtPlacement, incoming: boolean) {
    context.save();
    if (cutSeated && !incoming) {
      context.setTransform(canvasWidth / portrait.width, 0, 0, canvasHeight / portrait.height, canvasPad, 0);
      context.clip(silhouette);
    }
    const shiftY = offsetY * canvasHeight;
    const flex = headShift + (cutSeated && !incoming ? 0 : bend);
    if (progress === 0 && flex === 0) {
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.drawImage(image, canvasPad, shiftY, canvasWidth, canvasHeight);
      context.restore();
      return;
    }

    context.globalCompositeOperation = incoming ? "lighter" : "source-over";
    const ratio = image.naturalHeight / canvasHeight;
    // Horizontal bands let the silhouette bend and blend without stretching the whole sprite.
    const band = progress === 0 ? 28 : 10;
    for (let top = 0; top < canvasHeight; top += band) {
      const height = Math.min(band, canvasHeight - top);
      const row = top / canvasHeight;
      const blend = poseBlend(progress, (top + height / 2) / canvasHeight, bandWidth);
      const alpha = incoming ? blend : 1 - blend;
      if (alpha < 0.004) continue;
      const sourceTop = Math.max(0, top - shiftY);
      const drawTop = Math.max(top, shiftY);
      const drawHeight = Math.min(top + height - drawTop, canvasHeight - sourceTop);
      if (drawHeight <= 0) continue;
      context.globalAlpha = alpha;
      const shift = bendAt(row, flex);
      const shear = (bendAt((top + height) / canvasHeight, flex) - shift) / height;
      context.setTransform(1, 0, shear, 1, canvasPad + shift - shear * top, 0);
      context.drawImage(image, 0, sourceTop * ratio, image.naturalWidth, drawHeight * ratio, 0, drawTop, canvasWidth, drawHeight);
    }
    context.restore();
  }

  paint(from, false);
  if (progress > 0) paint(to, true);
}
