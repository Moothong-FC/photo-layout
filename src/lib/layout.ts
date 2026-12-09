const MM_PER_PT = 25.4 / 72;

export type SheetMetrics = {
  marginMm: number;
  headerH: number;
  headerGap: number;
  footerH: number;
  footerGap: number;
  photoW: number;
  photoH: number;
  captionH: number;
  capGap: number;
  rowGap: number;
  colGap: number;
  logoBoxW: number;
  logoBoxH: number;
};

export function computeSheet(opts: {
  titlePt: number;
  captionPt: number;
  footerPt: number;
  hasFooter: boolean;
  hasCaption: boolean;
  hasLogo: boolean;
}): SheetMetrics {
  const marginMm = 25.4;
  const slack = 0.8;
  const innerW = 210 - marginMm * 2;
  const innerH = 297 - marginMm * 2 - slack;

  const logoBoxW = 28;
  const logoBoxH = 14;
  const titleLine = opts.titlePt * MM_PER_PT * 1.35;
  const headerH = Math.max(opts.hasLogo ? logoBoxH : titleLine, titleLine);

  const footerLine = opts.footerPt * MM_PER_PT * 1.35;
  const footerH = opts.hasFooter ? Math.max(footerLine, 6) : 0;

  const captionLine = opts.captionPt * MM_PER_PT * 1.3;
  const captionH = opts.hasCaption ? captionLine * 2 : 0;
  const capGap = opts.hasCaption ? 1 : 0;

  const colGap = 4.2;
  const minRowGap = opts.hasCaption ? 2.2 : 3.4;
  const minHeaderGap = 6;
  const minFooterGap = opts.hasFooter ? 6 : 0;
  const rows = 4;

  const fixed =
    headerH +
    minHeaderGap +
    footerH +
    minFooterGap +
    minRowGap * (rows - 1) +
    rows * (captionH + capGap);

  let photoH = (innerH - fixed) / rows;
  let photoW = (photoH * 4) / 3;
  const maxW = (innerW - colGap) / 2;
  if (photoW > maxW) {
    photoW = maxW;
    photoH = (photoW * 3) / 4;
  }
  photoH = Math.max(photoH, 18);
  photoW = (photoH * 4) / 3;
  if (photoW > maxW) {
    photoW = maxW;
    photoH = (photoW * 3) / 4;
  }

  const used =
    headerH +
    minHeaderGap +
    footerH +
    minFooterGap +
    rows * (photoH + captionH + capGap) +
    minRowGap * (rows - 1);
  const extra = Math.max(0, innerH - used);
  const headerShare = opts.hasFooter ? 0.42 : 0.56;
  const footerShare = opts.hasFooter ? 0.28 : 0;
  const headerGap = minHeaderGap + extra * headerShare;
  const footerGap = opts.hasFooter ? minFooterGap + extra * footerShare : 0;
  const rowExtra = extra - (headerGap - minHeaderGap) - (footerGap - (opts.hasFooter ? minFooterGap : 0));
  const rowGap = minRowGap + rowExtra / (rows - 1);

  return {
    marginMm,
    headerH,
    headerGap,
    footerH,
    footerGap,
    photoW,
    photoH,
    captionH,
    capGap,
    rowGap,
    colGap,
    logoBoxW,
    logoBoxH,
  };
}
