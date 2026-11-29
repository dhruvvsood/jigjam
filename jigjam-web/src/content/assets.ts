// Illustrations captured from the Figma file (63MKHA4kAjcrOlkoycoRPk).
// `width`/`height` are the size each one is drawn at in the design (CSS px);
// the files themselves are 2x–4x for sharp screens.

export type Asset = { src: string; width: number; height: number };

const a = (file: string, width: number, height: number): Asset => ({
  src: `/landing/${file}`,
  width,
  height,
});

export const assets = {
  logoMark: a("logoMark.png", 32, 32),
  heroTable: a("heroTable.webp", 792, 625),
  heroTableMobile: a("heroTableMobile.webp", 407, 320),
  stepPick: a("stepPick.webp", 348, 200),
  stepLink: a("stepLink.webp", 348, 200),
  stepBuild: a("stepBuild.webp", 348, 200),
  liveBoard: a("liveBoard.webp", 680, 520),
  floatingPieces: a("floatingPieces.webp", 725, 544),
  modeIcons: {
    coffee: a("modeCoffee.png", 60, 60),
    flag: a("modeFlag.png", 60, 60),
    hourglass: a("modeHourglass.png", 60, 60),
    gift: a("modeGift.png", 60, 60),
    images: a("modeImages.png", 60, 60),
    shuffle: a("modeShuffle.png", 60, 60),
    calendar: a("modeCalendar.png", 60, 60),
  },
  cuts: {
    classic: a("cutClassic.png", 120, 120),
    wobbly: a("cutWobbly.png", 120, 120),
    honeycomb: a("cutHoneycomb.png", 120, 120),
    whimsy: a("cutWhimsy.png", 120, 120),
    ribbons: a("cutRibbons.png", 120, 120),
  },
  bulletPiece: {
    mustard: a("bulletMustard.png", 20, 16),
    blue: a("bulletBlue.png", 20, 16),
    blush: a("bulletBlush.png", 20, 16),
    sage: a("bulletSage.png", 20, 16),
  },
  casePiece: {
    blue: a("caseBlue.png", 38, 30),
    blush: a("caseBlush.png", 30, 30),
    mustard: a("caseMustard.png", 38, 30),
    sage: a("caseSage.png", 30, 30),
  },
  ctaPieces: {
    tl: a("ctaPieceTL.png", 113, 90),
    tr: a("ctaPieceTR.png", 100, 80),
    bl: a("ctaPieceBL.png", 88, 88),
    br: a("ctaPieceBR.png", 100, 125),
  },
} as const;
