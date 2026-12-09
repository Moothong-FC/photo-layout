import { o as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Printer, c as ImagePlus, d as Bold, i as Trash2, l as GripVertical, n as Upload, o as LayoutGrid, s as Italic, t as X, u as FileDown } from "../_libs/lucide-react.mjs";
import { t as require_jspdf_node_min } from "../_libs/jspdf.mjs";
import { t as domToJpeg } from "../_libs/modern-screenshot.mjs";
import { n as toast, t as Toaster } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DVvrsUxz.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_jspdf_node_min = require_jspdf_node_min();
var MM_PER_PT = 25.4 / 72;
function computeSheet(opts) {
	const marginMm = 25.4;
	const innerH = 297 - marginMm * 2 - .8;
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
	let photoH = (innerH - (headerH + minHeaderGap + footerH + minFooterGap + minRowGap * 3 + rows * (captionH + capGap))) / rows;
	let photoW = photoH * 4 / 3;
	const maxW = 155 / 2;
	if (photoW > maxW) {
		photoW = maxW;
		photoH = photoW * 3 / 4;
	}
	photoH = Math.max(photoH, 18);
	photoW = photoH * 4 / 3;
	if (photoW > maxW) {
		photoW = maxW;
		photoH = photoW * 3 / 4;
	}
	const used = headerH + minHeaderGap + footerH + minFooterGap + rows * (photoH + captionH + capGap) + minRowGap * 3;
	const extra = Math.max(0, innerH - used);
	const headerShare = opts.hasFooter ? .42 : .56;
	const footerShare = opts.hasFooter ? .28 : 0;
	const headerGap = minHeaderGap + extra * headerShare;
	const footerGap = opts.hasFooter ? minFooterGap + extra * footerShare : 0;
	const rowGap = minRowGap + (extra - (headerGap - minHeaderGap) - (footerGap - (opts.hasFooter ? minFooterGap : 0))) / 3;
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
		logoBoxH
	};
}
var A4Sheet = (0, import_react.forwardRef)(function A4Sheet(props, ref) {
	const hasCaption = props.slots.some((slot) => slot.caption.trim().length > 0);
	const metrics = computeSheet({
		titlePt: props.titleSize,
		captionPt: props.captionSize,
		footerPt: props.footerSize,
		hasFooter: true,
		hasCaption,
		hasLogo: Boolean(props.logo)
	});
	const fontWeight = props.bold ? 700 : 400;
	const fontStyle = props.italic ? "italic" : "normal";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		ref,
		id: "a4-sheet",
		className: "sheet",
		style: {
			fontFamily: `"${props.fontFamily}", "Sarabun", sans-serif`,
			fontWeight,
			fontStyle
		},
		children: [props.background ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "sheet-bg",
			style: { backgroundImage: `url("${props.background}")` }
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "sheet-veil",
			style: {
				backgroundColor: props.veil === "dark" ? "#141210" : "#ffffff",
				opacity: props.bgFade / 100
			}
		})] }) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "sheet-content",
			style: { padding: `${metrics.marginMm}mm` },
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "sheet-header",
					style: {
						height: `${metrics.headerH}mm`,
						marginBottom: `${metrics.headerGap}mm`
					},
					children: [props.logo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `logo-box ${props.logoSide}`,
						style: {
							width: `${metrics.logoBoxW}mm`,
							height: `${metrics.logoBoxH}mm`
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: props.logo,
							alt: ""
						})
					}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "sheet-title",
						style: {
							fontSize: `${props.titleSize}pt`,
							color: props.title ? props.titleColor : void 0,
							paddingInline: props.logo ? `${metrics.logoBoxW + 3}mm` : "1mm"
						},
						children: props.title || /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "screen-only sheet-ghost",
							children: "หัวข้อเอกสาร"
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "sheet-grid",
					style: {
						gridTemplateColumns: `repeat(2, ${metrics.photoW}mm)`,
						columnGap: `${metrics.colGap}mm`,
						rowGap: `${metrics.rowGap}mm`
					},
					children: props.slots.map((slot, index) => {
						const over = props.overIndex === index && props.activeIndex !== index;
						const source = props.activeIndex === index;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-slot": index,
							className: `sheet-slot${over ? " is-over" : ""}${source ? " is-source" : ""}`,
							style: { width: `${metrics.photoW}mm` },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `frame${slot.src ? " has-image" : " is-empty"}`,
								style: {
									width: `${metrics.photoW}mm`,
									height: `${metrics.photoH}mm`
								},
								role: slot.src ? void 0 : "button",
								tabIndex: slot.src ? void 0 : 0,
								"aria-label": slot.src ? `ภาพที่ ${index + 1} ลากเพื่อสลับตำแหน่ง` : `เพิ่มภาพที่ ${index + 1}`,
								onPointerDown: (event) => props.onSlotPointerDown(index, event),
								onPointerMove: props.onSlotPointerMove,
								onPointerUp: props.onSlotPointerUp,
								onPointerCancel: props.onSlotPointerUp,
								onClick: () => {
									if (!slot.src) props.onPick(index);
								},
								onKeyDown: (event) => {
									if (!slot.src && (event.key === "Enter" || event.key === " ")) {
										event.preventDefault();
										props.onPick(index);
									}
								},
								children: [
									slot.src ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: slot.src,
										alt: "",
										draggable: false
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "screen-only frame-empty",
										children: ["ภาพ ", index + 1]
									}),
									slot.busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "screen-only frame-busy",
										children: "กำลังปรับโทน"
									}) : null,
									slot.src ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "screen-only frame-grip",
										"aria-hidden": true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GripVertical, { size: 14 })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "screen-only frame-x",
										"aria-label": `ลบภาพที่ ${index + 1}`,
										onPointerDown: (event) => event.stopPropagation(),
										onClick: (event) => {
											event.stopPropagation();
											props.onClear(index);
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 14 })
									})] }) : null
								]
							}), metrics.captionH > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "sheet-cap",
								style: {
									marginTop: `${metrics.capGap}mm`,
									height: `${metrics.captionH}mm`,
									fontSize: `${props.captionSize}pt`,
									color: props.captionColor
								},
								children: slot.caption
							}) : null]
						}, slot.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
					className: "sheet-footer",
					style: {
						marginTop: `${metrics.footerGap}mm`,
						height: `${metrics.footerH}mm`,
						fontSize: `${props.footerSize}pt`,
						color: props.footer ? props.footerColor : void 0
					},
					children: props.footer || /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "screen-only sheet-ghost",
						children: "ชื่อผู้จัดทำ"
					})
				})
			]
		})]
	});
});
async function downloadSheetPdf(node) {
	await document.fonts.ready;
	const host = document.createElement("div");
	host.className = "pdf-host";
	const clone = node.cloneNode(true);
	clone.removeAttribute("id");
	clone.style.boxShadow = "none";
	clone.style.transform = "none";
	host.appendChild(clone);
	document.body.appendChild(host);
	try {
		const dataUrl = await domToJpeg(clone, {
			scale: 2.5,
			quality: .93,
			backgroundColor: "#ffffff",
			width: node.offsetWidth,
			height: node.offsetHeight,
			filter: (el) => !(el instanceof HTMLElement && el.classList.contains("screen-only"))
		});
		const pdf = new import_jspdf_node_min.jsPDF({
			orientation: "portrait",
			unit: "mm",
			format: "a4",
			compress: true
		});
		pdf.addImage(dataUrl, "JPEG", 0, 0, 210, 297);
		pdf.save("reang-phap-a4.pdf");
	} finally {
		host.remove();
	}
}
var PHOTO_W = 1400;
var PHOTO_H = 1050;
async function loadBitmap(file) {
	try {
		return await createImageBitmap(file, { imageOrientation: "from-image" });
	} catch {
		const url = URL.createObjectURL(file);
		try {
			const img = new Image();
			img.decoding = "async";
			img.src = url;
			await img.decode();
			return await createImageBitmap(img);
		} finally {
			URL.revokeObjectURL(url);
		}
	}
}
function scaledCanvas(bitmap, maxEdge) {
	const scale = Math.min(1, maxEdge / Math.max(bitmap.width, bitmap.height));
	const w = Math.max(1, Math.round(bitmap.width * scale));
	const h = Math.max(1, Math.round(bitmap.height * scale));
	const canvas = document.createElement("canvas");
	canvas.width = w;
	canvas.height = h;
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("canvas");
	ctx.imageSmoothingEnabled = true;
	ctx.imageSmoothingQuality = "high";
	ctx.drawImage(bitmap, 0, 0, w, h);
	return canvas;
}
function buildLut(data) {
	const hist = /* @__PURE__ */ new Uint32Array(256);
	let samples = 0;
	for (let i = 0; i < data.length; i += 16) {
		const y = data[i] * 54 + data[i + 1] * 183 + data[i + 2] * 19 >> 8;
		hist[y] += 1;
		samples += 1;
	}
	const lowTarget = samples * .005;
	const highTarget = samples * .005;
	let lo = 0;
	let hi = 255;
	let acc = 0;
	for (let i = 0; i < 256; i += 1) {
		acc += hist[i];
		if (acc >= lowTarget) {
			lo = i;
			break;
		}
	}
	acc = 0;
	for (let i = 255; i >= 0; i -= 1) {
		acc += hist[i];
		if (acc >= highTarget) {
			hi = i;
			break;
		}
	}
	if (hi - lo < 16) {
		lo = 0;
		hi = 255;
	}
	acc = 0;
	let median = 128;
	const midTarget = samples * .5;
	for (let i = 0; i < 256; i += 1) {
		acc += hist[i];
		if (acc >= midTarget) {
			median = i;
			break;
		}
	}
	let gamma = 1;
	if (median < 78) gamma = .84;
	else if (median < 108) gamma = .92;
	else if (median > 186) gamma = 1.08;
	else if (median > 168) gamma = 1.04;
	const lut = /* @__PURE__ */ new Uint8Array(256);
	const span = hi - lo || 1;
	for (let i = 0; i < 256; i += 1) {
		let x = (i - lo) / span;
		if (x < 0) x = 0;
		if (x > 1) x = 1;
		x = Math.pow(x, gamma);
		const s = x * x * (3 - 2 * x);
		x = x * .7 + s * .3;
		const contrasted = (x - .5) * 1.06 + .5;
		lut[i] = Math.round(Math.min(1, Math.max(0, contrasted)) * 255);
	}
	return {
		lut,
		gamma
	};
}
function toneMap(data, w, h) {
	const { lut } = buildLut(data);
	const cx = (w - 1) / 2;
	const cy = (h - 1) / 2;
	const maxR = Math.hypot(cx, cy) || 1;
	for (let y = 0; y < h; y += 1) for (let x = 0; x < w; x += 1) {
		const p = (y * w + x) * 4;
		let r = lut[data[p]];
		let g = lut[data[p + 1]];
		let b = lut[data[p + 2]];
		const max = Math.max(r, g, b);
		const boost = .18 * (1 - (max === 0 ? 0 : (max - Math.min(r, g, b)) / max));
		const yv = r * .2126 + g * .7152 + b * .0722;
		r = yv + (r - yv) * (1 + boost);
		g = yv + (g - yv) * (1 + boost);
		b = yv + (b - yv) * (1 + boost);
		r *= 1.018;
		b *= .982;
		const rad = Math.hypot(x - cx, y - cy) / maxR;
		const fall = 1 - .1 * rad * rad;
		data[p] = r * fall;
		data[p + 1] = g * fall;
		data[p + 2] = b * fall;
	}
}
function sharpen(data, w, h) {
	const src = new Uint8ClampedArray(data);
	for (let y = 1; y < h - 1; y += 1) for (let x = 1; x < w - 1; x += 1) {
		const i = (y * w + x) * 4;
		const up = i - w * 4;
		const down = i + w * 4;
		for (let c = 0; c < 3; c += 1) {
			const center = src[i + c];
			const acc = center * 5 - src[i - 4 + c] - src[i + 4 + c] - src[up + c] - src[down + c];
			data[i + c] = center + (acc - center) * .38;
		}
	}
}
async function preparePhoto(file) {
	const bitmap = await loadBitmap(file);
	try {
		const sw = bitmap.width;
		const sh = bitmap.height;
		const target = 4 / 3;
		const ratio = sw / sh;
		let sx = 0;
		let sy = 0;
		let cw = sw;
		let ch = sh;
		if (ratio > target) {
			cw = sh * target;
			sx = (sw - cw) / 2;
		} else if (ratio < target) {
			ch = sw / target;
			sy = (sh - ch) / 2;
		}
		const canvas = document.createElement("canvas");
		canvas.width = PHOTO_W;
		canvas.height = PHOTO_H;
		const ctx = canvas.getContext("2d", { willReadFrequently: true });
		if (!ctx) throw new Error("canvas");
		ctx.imageSmoothingEnabled = true;
		ctx.imageSmoothingQuality = "high";
		ctx.drawImage(bitmap, sx, sy, cw, ch, 0, 0, PHOTO_W, PHOTO_H);
		const image = ctx.getImageData(0, 0, PHOTO_W, PHOTO_H);
		toneMap(image.data, PHOTO_W, PHOTO_H);
		sharpen(image.data, PHOTO_W, PHOTO_H);
		ctx.putImageData(image, 0, 0);
		return canvas.toDataURL("image/jpeg", .9);
	} finally {
		bitmap.close();
	}
}
async function prepareBackground(file) {
	const bitmap = await loadBitmap(file);
	try {
		return scaledCanvas(bitmap, 2e3).toDataURL("image/jpeg", .86);
	} finally {
		bitmap.close();
	}
}
async function prepareLogo(file) {
	const bitmap = await loadBitmap(file);
	try {
		return scaledCanvas(bitmap, 800).toDataURL("image/png");
	} finally {
		bitmap.close();
	}
}
var STORAGE_KEY = "reang-phap-settings";
var FONTS = [
	{
		id: "Sarabun",
		label: "สารบรรณ"
	},
	{
		id: "Noto Sans Thai",
		label: "โนโต แซนส์"
	},
	{
		id: "Noto Serif Thai",
		label: "โนโต เซริฟ"
	},
	{
		id: "Prompt",
		label: "พร้อมต์"
	},
	{
		id: "Kanit",
		label: "คณิต"
	},
	{
		id: "Taviraj",
		label: "ทวิราช"
	}
];
var SWATCHES = [
	"#1c1916",
	"#8f3d32",
	"#1f4d3a",
	"#1e3a5f",
	"#ffffff"
];
function makeSlots() {
	return Array.from({ length: 8 }, (_, index) => ({
		id: `slot-${index + 1}`,
		src: null,
		caption: "",
		busy: false
	}));
}
function clamp(n, min, max) {
	return Math.min(max, Math.max(min, n));
}
function hex(value, fallback) {
	return typeof value === "string" && /^#[0-9a-fA-F]{6}$/.test(value) ? value : fallback;
}
function wait(ms) {
	return new Promise((resolve) => setTimeout(resolve, ms));
}
function Studio() {
	const [slots, setSlots] = (0, import_react.useState)(makeSlots);
	const [background, setBackground] = (0, import_react.useState)(null);
	const [bgFade, setBgFade] = (0, import_react.useState)(72);
	const [veil, setVeil] = (0, import_react.useState)("light");
	const [logo, setLogo] = (0, import_react.useState)(null);
	const [logoSide, setLogoSide] = (0, import_react.useState)("left");
	const [title, setTitle] = (0, import_react.useState)("");
	const [footer, setFooter] = (0, import_react.useState)("");
	const [fontFamily, setFontFamily] = (0, import_react.useState)("Sarabun");
	const [bold, setBold] = (0, import_react.useState)(true);
	const [italic, setItalic] = (0, import_react.useState)(false);
	const [titleSize, setTitleSize] = (0, import_react.useState)(22);
	const [titleColor, setTitleColor] = (0, import_react.useState)("#1c1916");
	const [captionSize, setCaptionSize] = (0, import_react.useState)(9);
	const [captionColor, setCaptionColor] = (0, import_react.useState)("#1c1916");
	const [footerSize, setFooterSize] = (0, import_react.useState)(12);
	const [footerColor, setFooterColor] = (0, import_react.useState)("#1c1916");
	const [exporting, setExporting] = (0, import_react.useState)(false);
	const [confirmClear, setConfirmClear] = (0, import_react.useState)(false);
	const [hot, setHot] = (0, import_react.useState)(null);
	const [active, setActive] = (0, import_react.useState)(null);
	const [over, setOver] = (0, import_react.useState)(null);
	const [scale, setScale] = (0, import_react.useState)(.42);
	const [prefsReady, setPrefsReady] = (0, import_react.useState)(false);
	const sheetRef = (0, import_react.useRef)(null);
	const stageRef = (0, import_react.useRef)(null);
	const fileRef = (0, import_react.useRef)(null);
	const pickKind = (0, import_react.useRef)("batch");
	const slotsRef = (0, import_react.useRef)(slots);
	const queueRef = (0, import_react.useRef)(Promise.resolve());
	const dragRef = (0, import_react.useRef)(null);
	const overRef = (0, import_react.useRef)(null);
	slotsRef.current = slots;
	(0, import_react.useEffect)(() => {
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			if (raw) {
				const data = JSON.parse(raw);
				if (typeof data.title === "string") setTitle(data.title.slice(0, 80));
				if (typeof data.footer === "string") setFooter(data.footer.slice(0, 80));
				if (typeof data.fontFamily === "string" && FONTS.some((font) => font.id === data.fontFamily)) setFontFamily(data.fontFamily);
				if (typeof data.bold === "boolean") setBold(data.bold);
				if (typeof data.italic === "boolean") setItalic(data.italic);
				if (typeof data.titleSize === "number") setTitleSize(clamp(data.titleSize, 14, 36));
				if (typeof data.captionSize === "number") setCaptionSize(clamp(data.captionSize, 8, 16));
				if (typeof data.footerSize === "number") setFooterSize(clamp(data.footerSize, 9, 20));
				setTitleColor(hex(data.titleColor, "#1c1916"));
				setCaptionColor(hex(data.captionColor, "#1c1916"));
				setFooterColor(hex(data.footerColor, "#1c1916"));
				if (typeof data.bgFade === "number") setBgFade(clamp(data.bgFade, 0, 90));
				if (data.veil === "light" || data.veil === "dark") setVeil(data.veil);
				if (data.logoSide === "left" || data.logoSide === "right") setLogoSide(data.logoSide);
				if (Array.isArray(data.captions)) {
					const captions = data.captions;
					setSlots((prev) => prev.map((slot, index) => {
						const value = captions[index];
						return {
							...slot,
							caption: typeof value === "string" ? value.slice(0, 80) : slot.caption
						};
					}));
				}
			}
		} catch {}
		setPrefsReady(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!prefsReady) return;
		const payload = {
			title,
			footer,
			fontFamily,
			bold,
			italic,
			titleSize,
			titleColor,
			captionSize,
			captionColor,
			footerSize,
			footerColor,
			bgFade,
			veil,
			logoSide,
			captions: slots.map((slot) => slot.caption)
		};
		localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
	}, [
		prefsReady,
		title,
		footer,
		fontFamily,
		bold,
		italic,
		titleSize,
		titleColor,
		captionSize,
		captionColor,
		footerSize,
		footerColor,
		bgFade,
		veil,
		logoSide,
		slots
	]);
	(0, import_react.useEffect)(() => {
		const stage = stageRef.current;
		const sheet = sheetRef.current;
		if (!stage || !sheet) return;
		const measure = () => {
			const styles = getComputedStyle(stage);
			const padX = parseFloat(styles.paddingLeft) + parseFloat(styles.paddingRight);
			const padY = parseFloat(styles.paddingTop) + parseFloat(styles.paddingBottom);
			const availW = Math.max(120, stage.clientWidth - padX);
			const sheetW = sheet.offsetWidth || 794;
			const sheetH = sheet.offsetHeight || 1123;
			let next = availW / sheetW;
			if (window.matchMedia("(min-width: 1024px)").matches) {
				const availH = Math.max(120, stage.clientHeight - padY - 52);
				next = Math.min(next, availH / sheetH);
			}
			setScale(Math.min(next, 1));
		};
		measure();
		const observer = new ResizeObserver(measure);
		observer.observe(stage);
		return () => observer.disconnect();
	}, []);
	function openPicker(kind) {
		pickKind.current = kind;
		const input = fileRef.current;
		if (!input) return;
		input.multiple = kind === "batch" || typeof kind === "number";
		input.value = "";
		input.click();
	}
	function enqueue(job) {
		queueRef.current = queueRef.current.then(job, job);
	}
	async function onFiles(list) {
		const files = [...list].filter((file) => !file.type || file.type.startsWith("image/")).slice(0, 8);
		const kind = pickKind.current;
		if (!files.length) {
			toast.error("รองรับเฉพาะไฟล์ภาพ");
			return;
		}
		if (files.some((file) => file.size > 31457280)) {
			toast.error("ไฟล์ใหญ่เกิน 30 MB");
			return;
		}
		if (kind === "background") {
			enqueue(async () => {
				try {
					setBackground(await prepareBackground(files[0]));
				} catch {
					toast.error("เปิดภาพพื้นหลังไม่สำเร็จ");
				}
			});
			return;
		}
		if (kind === "logo") {
			enqueue(async () => {
				try {
					setLogo(await prepareLogo(files[0]));
				} catch {
					toast.error("เปิดไฟล์โลโก้ไม่สำเร็จ");
				}
			});
			return;
		}
		const current = slotsRef.current;
		const jobs = [];
		if (typeof kind === "number") {
			let index = kind;
			for (const file of files) {
				jobs.push({
					id: current[index].id,
					file
				});
				index = (index + 1) % 8;
			}
		} else {
			const order = [...current.map((slot, index) => !slot.src ? index : -1).filter((index) => index >= 0)];
			for (let index = 0; index < 8; index += 1) if (!order.includes(index)) order.push(index);
			files.forEach((file, index) => {
				const slotIndex = order[index];
				if (slotIndex === void 0) return;
				jobs.push({
					id: current[slotIndex].id,
					file
				});
			});
		}
		enqueue(async () => {
			setSlots((prev) => prev.map((slot) => jobs.some((job) => job.id === slot.id) ? {
				...slot,
				busy: true
			} : slot));
			let done = 0;
			for (const job of jobs) {
				await wait(16);
				try {
					const src = await preparePhoto(job.file);
					setSlots((prev) => prev.map((slot) => slot.id === job.id ? {
						...slot,
						src,
						busy: false
					} : slot));
					done += 1;
				} catch {
					setSlots((prev) => prev.map((slot) => slot.id === job.id ? {
						...slot,
						busy: false
					} : slot));
					toast.error("เปิดภาพไม่สำเร็จ ลองไฟล์ JPG หรือ PNG");
				}
			}
			if (done > 0) toast.success(`ปรับโทนภาพแล้ว ${done} ใบ เป็นสัดส่วน 4:3`);
		});
	}
	function clearSlot(index) {
		setSlots((prev) => prev.map((slot, slotIndex) => slotIndex === index ? {
			...slot,
			src: null,
			busy: false
		} : slot));
	}
	function clearAll() {
		setSlots(makeSlots());
		setBackground(null);
		setLogo(null);
		setTitle("");
		setFooter("");
		setConfirmClear(false);
	}
	function onSlotPointerDown(index, event) {
		if (event.button !== 0) return;
		if (event.target.closest("button, input, textarea, select")) return;
		if (!slotsRef.current[index]?.src) return;
		event.preventDefault();
		const el = event.currentTarget;
		try {
			el.setPointerCapture(event.pointerId);
		} catch {}
		dragRef.current = {
			index,
			pid: event.pointerId,
			x: event.clientX,
			y: event.clientY,
			started: false,
			slot: el.closest("[data-slot]")
		};
	}
	function onSlotPointerMove(event) {
		const drag = dragRef.current;
		if (!drag || drag.pid !== event.pointerId) return;
		if (!drag.started) {
			if (Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < 8) return;
			drag.started = true;
			setActive(drag.index);
			document.body.classList.add("is-dragging");
		}
		if (drag.slot) drag.slot.style.pointerEvents = "none";
		const hit = document.elementFromPoint(event.clientX, event.clientY);
		if (drag.slot) drag.slot.style.pointerEvents = "";
		const host = hit?.closest("[data-slot]");
		const next = host ? Number(host.getAttribute("data-slot")) : null;
		const value = next !== null && Number.isFinite(next) ? next : null;
		overRef.current = value;
		setOver(value);
	}
	function onSlotPointerUp(event) {
		const drag = dragRef.current;
		if (!drag || drag.pid !== event.pointerId) return;
		const from = drag.index;
		const started = drag.started;
		const to = overRef.current;
		if (drag.slot) drag.slot.style.pointerEvents = "";
		dragRef.current = null;
		overRef.current = null;
		setActive(null);
		setOver(null);
		document.body.classList.remove("is-dragging");
		if (started && to !== null && to !== from) setSlots((prev) => {
			const next = prev.slice();
			const temp = next[from];
			next[from] = next[to];
			next[to] = temp;
			return next;
		});
	}
	function allowFileDrop(event, id) {
		if (![...event.dataTransfer.types].includes("Files")) return;
		event.preventDefault();
		setHot(id);
	}
	async function printSheet() {
		await document.fonts.ready;
		window.print();
	}
	async function savePdf() {
		const node = sheetRef.current;
		if (!node || exporting) return;
		setExporting(true);
		try {
			await downloadSheetPdf(node);
		} catch {
			toast.error("สร้าง PDF ไม่สำเร็จ ลองอีกครั้ง");
		} finally {
			setExporting(false);
		}
	}
	const filled = slots.filter((slot) => slot.src).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "app-shell",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, { position: "top-center" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "topbar no-print",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid h-11 w-11 place-items-center rounded-xl bg-seal text-seal-ink",
						"aria-hidden": true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, {
							size: 20,
							strokeWidth: 1.75
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-lg font-bold leading-none",
						children: "เรียงภาพ"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 hidden text-sm text-muted sm:block",
						children: "จัดภาพ 8 ใบบนกระดาษ A4"
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "btn btn-ghost",
						onClick: () => void printSheet(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { size: 18 }), "พิมพ์"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "btn btn-primary",
						onClick: () => void savePdf(),
						disabled: exporting,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { size: 18 }), exporting ? "กำลังสร้าง" : "PDF"]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "workspace",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "controls no-print",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "flex flex-col gap-3 rounded-2xl border border-line bg-card p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-bold",
									children: "พื้นหลังหน้ากระดาษ"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm leading-normal text-muted",
									children: "วางเต็มหน้า แล้วทำให้จาง เพื่อไม่แย่งภาพถ่าย"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: `dropzone${hot === "bg" ? " is-hot" : ""}`,
									onClick: () => openPicker("background"),
									onDragOver: (event) => allowFileDrop(event, "bg"),
									onDragLeave: () => setHot(null),
									onDrop: (event) => {
										event.preventDefault();
										setHot(null);
										pickKind.current = "background";
										onFiles(event.dataTransfer.files);
									},
									children: [background ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: background,
										alt: ""
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { size: 22 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block font-bold",
										children: background ? "เปลี่ยนภาพพื้นหลัง" : "อัปโหลดภาพพื้นหลัง"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm text-muted",
										children: "ลากไฟล์มาวางได้"
									})] })]
								}),
								background ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "btn btn-ghost self-start",
									onClick: () => setBackground(null),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 }), "เอาพื้นหลังออก"]
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center justify-between text-sm font-bold",
									children: ["ความจางของพื้นหลัง", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-normal tabular-nums text-muted",
										children: [bgFade, "%"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "range",
									min: 0,
									max: 90,
									value: bgFade,
									"aria-label": "ความจางของพื้นหลัง",
									onChange: (event) => setBgFade(Number(event.target.value))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: `btn btn-ghost${veil === "light" ? " is-on" : ""}`,
										"aria-pressed": veil === "light",
										onClick: () => setVeil("light"),
										children: "ม่านอ่อน"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: `btn btn-ghost${veil === "dark" ? " is-on" : ""}`,
										"aria-pressed": veil === "dark",
										onClick: () => setVeil("dark"),
										children: "ม่านเข้ม"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted",
									children: "ม่านเข้มเหมาะกับตัวอักษรสีอ่อน"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "flex flex-col gap-3 rounded-2xl border border-line bg-card p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-bold",
									children: "โลโก้"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm leading-normal text-muted",
									children: "มุมซ้ายบนหรือขวาบน ระบบย่อขยายให้พอดีเอง"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: `dropzone${hot === "logo" ? " is-hot" : ""}`,
									onClick: () => openPicker("logo"),
									onDragOver: (event) => allowFileDrop(event, "logo"),
									onDragLeave: () => setHot(null),
									onDrop: (event) => {
										event.preventDefault();
										setHot(null);
										pickKind.current = "logo";
										onFiles(event.dataTransfer.files);
									},
									children: [logo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										className: "logo-preview",
										src: logo,
										alt: ""
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { size: 22 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold",
										children: logo ? "เปลี่ยนโลโก้" : "อัปโหลดโลโก้"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: `btn btn-ghost${logoSide === "left" ? " is-on" : ""}`,
										"aria-pressed": logoSide === "left",
										onClick: () => setLogoSide("left"),
										children: "ซ้ายบน"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: `btn btn-ghost${logoSide === "right" ? " is-on" : ""}`,
										"aria-pressed": logoSide === "right",
										onClick: () => setLogoSide("right"),
										children: "ขวาบน"
									})]
								}),
								logo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "btn btn-ghost self-start",
									onClick: () => setLogo(null),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 }), "เอาโลโก้ออก"]
								}) : null
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "flex flex-col gap-3 rounded-2xl border border-line bg-card p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-bold",
									children: "หัวข้อและตัวอักษร"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm leading-normal text-muted",
									children: "แสดงบรรทัดแรกของหน้า เว้นระยะก่อนภาพ ใช้แบบอักษรเดียวกันทั้งหน้า"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-sm font-bold",
									htmlFor: "sheet-title",
									children: "หัวข้อ"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "sheet-title",
									className: "field",
									maxLength: 80,
									value: title,
									placeholder: "เช่น รายงานภาพกิจกรรม",
									onChange: (event) => setTitle(event.target.value)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-sm font-bold",
									htmlFor: "sheet-font",
									children: "แบบตัวอักษร"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									id: "sheet-font",
									className: "field",
									style: { fontFamily: `"${fontFamily}", sans-serif` },
									value: fontFamily,
									onChange: (event) => setFontFamily(event.target.value),
									children: FONTS.map((font) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: font.id,
										style: { fontFamily: font.id },
										children: font.label
									}, font.id))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: `toggle${bold ? " is-on" : ""}`,
										"aria-pressed": bold,
										"aria-label": "ตัวหนา",
										onClick: () => setBold((value) => !value),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bold, { size: 18 })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: `toggle${italic ? " is-on" : ""}`,
										"aria-pressed": italic,
										"aria-label": "ตัวเอียง",
										onClick: () => setItalic((value) => !value),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Italic, { size: 18 })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SizeField, {
									label: "ขนาดหัวข้อ",
									value: titleSize,
									min: 14,
									max: 36,
									onChange: setTitleSize
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorField, {
									label: "สีหัวข้อ",
									value: titleColor,
									onChange: setTitleColor
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "flex flex-col gap-3 rounded-2xl border border-line bg-card p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-start justify-between gap-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-base font-bold",
										children: "ภาพถ่าย"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 text-sm leading-normal text-muted",
										children: [filled, "/8 ใบ · ลากเพื่อสลับช่อง · ครอป 4:3 และปรับโทนอัตโนมัติ"]
									})] })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "btn btn-primary self-start",
									onClick: () => openPicker("batch"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { size: 18 }), "อัปโหลดหลายภาพ"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "photo-grid-ui",
									onDragOver: (event) => allowFileDrop(event, "photos"),
									onDragLeave: () => setHot(null),
									onDrop: (event) => {
										event.preventDefault();
										setHot(null);
										pickKind.current = "batch";
										onFiles(event.dataTransfer.files);
									},
									children: slots.map((slot, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-slot": index,
										className: `photo-card${over === index && active !== index ? " is-over" : ""}${active === index ? " is-source" : ""}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `photo-thumb${slot.src ? " has-image" : ""}`,
											onPointerDown: (event) => onSlotPointerDown(index, event),
											onPointerMove: onSlotPointerMove,
											onPointerUp: onSlotPointerUp,
											onPointerCancel: onSlotPointerUp,
											onClick: () => {
												if (!slot.src) openPicker(index);
											},
											onKeyDown: (event) => {
												if (!slot.src && (event.key === "Enter" || event.key === " ")) {
													event.preventDefault();
													openPicker(index);
												}
											},
											role: slot.src ? void 0 : "button",
											tabIndex: slot.src ? void 0 : 0,
											"aria-label": slot.src ? `ภาพที่ ${index + 1}` : `เพิ่มภาพที่ ${index + 1}`,
											children: [
												slot.src ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: slot.src,
													alt: "",
													draggable: false
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { size: 18 }),
												slot.busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "thumb-busy",
													children: "กำลังปรับโทน"
												}) : null,
												slot.src ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "thumb-grip",
													"aria-hidden": true,
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GripVertical, { size: 14 })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													className: "thumb-remove",
													"aria-label": `ลบภาพที่ ${index + 1}`,
													onPointerDown: (event) => event.stopPropagation(),
													onClick: (event) => {
														event.stopPropagation();
														clearSlot(index);
													},
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 14 })
												})] }) : null
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: "field field-sm",
											maxLength: 80,
											value: slot.caption,
											placeholder: `คำบรรยายภาพ ${index + 1}`,
											"aria-label": `คำบรรยายภาพ ${index + 1}`,
											onChange: (event) => setSlots((prev) => prev.map((item, itemIndex) => itemIndex === index ? {
												...item,
												caption: event.target.value
											} : item))
										})]
									}, slot.id))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SizeField, {
									label: "ขนาดคำบรรยาย",
									value: captionSize,
									min: 8,
									max: 16,
									onChange: setCaptionSize
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorField, {
									label: "สีคำบรรยาย",
									value: captionColor,
									onChange: setCaptionColor
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "flex flex-col gap-3 rounded-2xl border border-line bg-card p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-bold",
									children: "ส่วนท้ายกระดาษ"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm leading-normal text-muted",
									children: "ชื่อผู้จัดทำ เว้นระยะจากกรอบภาพ"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-sm font-bold",
									htmlFor: "sheet-footer",
									children: "ชื่อผู้จัดทำ"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "sheet-footer",
									className: "field",
									maxLength: 80,
									value: footer,
									placeholder: "เช่น ครูสมชาย ใจดี",
									onChange: (event) => setFooter(event.target.value)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SizeField, {
									label: "ขนาดส่วนท้าย",
									value: footerSize,
									min: 9,
									max: 20,
									onChange: setFooterSize
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorField, {
									label: "สีส่วนท้าย",
									value: footerColor,
									onChange: setFooterColor
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "btn btn-ghost self-start",
							onClick: () => {
								if (!confirmClear) {
									setConfirmClear(true);
									window.setTimeout(() => setConfirmClear(false), 2800);
									return;
								}
								clearAll();
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 16 }), confirmClear ? "ยืนยันการล้าง" : "ล้างทั้งหมด"]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "preview-stage",
					ref: stageRef,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "preview-hint no-print",
						children: "ลากภาพบนกระดาษหรือในการ์ดเพื่อสลับตำแหน่ง · ขอบ 1 นิ้ว · ภาพ 4:3"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "sheet-sizer",
						style: {
							width: `calc(210mm * ${scale})`,
							height: `calc(297mm * ${scale})`
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "sheet-scaler",
							style: { transform: `scale(${scale})` },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(A4Sheet, {
								ref: sheetRef,
								background,
								bgFade,
								veil,
								logo,
								logoSide,
								title,
								footer,
								fontFamily,
								bold,
								italic,
								titleSize,
								titleColor,
								captionSize,
								captionColor,
								footerSize,
								footerColor,
								slots,
								activeIndex: active,
								overIndex: over,
								onSlotPointerDown,
								onSlotPointerMove,
								onSlotPointerUp,
								onPick: (index) => openPicker(index),
								onClear: clearSlot
							})
						})
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: fileRef,
				className: "hidden",
				type: "file",
				accept: "image/*",
				onChange: (event) => {
					const files = event.target.files;
					if (files?.length) onFiles(files);
				}
			})
		]
	});
}
function SizeField({ label, value, min, max, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "flex flex-col gap-1 text-sm font-bold",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex items-center justify-between",
			children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "font-normal tabular-nums text-muted",
				children: [value, " pt"]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			type: "range",
			min,
			max,
			value,
			"aria-label": label,
			onChange: (event) => onChange(Number(event.target.value))
		})]
	});
}
function ColorField({ label, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-sm font-bold",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "color",
				"aria-label": label,
				value,
				onChange: (event) => onChange(event.target.value)
			}), SWATCHES.map((swatch) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: `swatch${value.toLowerCase() === swatch ? " is-on" : ""}`,
				style: { backgroundColor: swatch },
				"aria-label": `${label} ${swatch}`,
				onClick: () => onChange(swatch)
			}, swatch))]
		})]
	});
}
var SplitComponent = Studio;
//#endregion
export { SplitComponent as component };
