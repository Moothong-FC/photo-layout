import { A4Sheet } from "@/components/a4-sheet";
import { downloadSheetPdf } from "@/lib/export-pdf";
import { prepareBackground, prepareLogo, preparePhoto } from "@/lib/prepare-image";
import {
  Bold,
  FileDown,
  GripVertical,
  ImagePlus,
  Italic,
  LayoutGrid,
  Printer,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type DragEvent, type PointerEvent } from "react";
import { toast, Toaster } from "sonner";
import "sonner/dist/styles.css";

const STORAGE_KEY = "reang-phap-settings";
const FONTS = [
  { id: "Sarabun", label: "สารบรรณ" },
  { id: "Noto Sans Thai", label: "โนโต แซนส์" },
  { id: "Noto Serif Thai", label: "โนโต เซริฟ" },
  { id: "Prompt", label: "พร้อมต์" },
  { id: "Kanit", label: "คณิต" },
  { id: "Taviraj", label: "ทวิราช" },
] as const;

const SWATCHES = ["#1c1916", "#8f3d32", "#1f4d3a", "#1e3a5f", "#ffffff"];

type Slot = {
  id: string;
  src: string | null;
  caption: string;
  busy: boolean;
};

type Veil = "light" | "dark";
type LogoSide = "left" | "right";
type PickKind = "background" | "logo" | "batch" | number;

function makeSlots(): Slot[] {
  return Array.from({ length: 8 }, (_, index) => ({
    id: `slot-${index + 1}`,
    src: null,
    caption: "",
    busy: false,
  }));
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function hex(value: unknown, fallback: string) {
  return typeof value === "string" && /^#[0-9a-fA-F]{6}$/.test(value) ? value : fallback;
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function Studio() {
  const [slots, setSlots] = useState<Slot[]>(makeSlots);
  const [background, setBackground] = useState<string | null>(null);
  const [bgFade, setBgFade] = useState(72);
  const [veil, setVeil] = useState<Veil>("light");
  const [logo, setLogo] = useState<string | null>(null);
  const [logoSide, setLogoSide] = useState<LogoSide>("left");
  const [title, setTitle] = useState("");
  const [footer, setFooter] = useState("");
  const [fontFamily, setFontFamily] = useState<string>("Sarabun");
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);
  const [titleSize, setTitleSize] = useState(22);
  const [titleColor, setTitleColor] = useState("#1c1916");
  const [captionSize, setCaptionSize] = useState(9);
  const [captionColor, setCaptionColor] = useState("#1c1916");
  const [footerSize, setFooterSize] = useState(12);
  const [footerColor, setFooterColor] = useState("#1c1916");
  const [exporting, setExporting] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [hot, setHot] = useState<string | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const [over, setOver] = useState<number | null>(null);
  const [scale, setScale] = useState(0.42);
  const [prefsReady, setPrefsReady] = useState(false);

  const sheetRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const pickKind = useRef<PickKind>("batch");
  const slotsRef = useRef(slots);
  const queueRef = useRef(Promise.resolve());
  const dragRef = useRef<{
    index: number;
    pid: number;
    x: number;
    y: number;
    started: boolean;
    slot: HTMLElement | null;
  } | null>(null);
  const overRef = useRef<number | null>(null);
  slotsRef.current = slots;

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data = JSON.parse(raw) as Record<string, unknown>;
        if (typeof data.title === "string") setTitle(data.title.slice(0, 80));
        if (typeof data.footer === "string") setFooter(data.footer.slice(0, 80));
        if (typeof data.fontFamily === "string" && FONTS.some((font) => font.id === data.fontFamily)) {
          setFontFamily(data.fontFamily);
        }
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
          const captions = data.captions as unknown[];
          setSlots((prev) =>
            prev.map((slot, index) => {
              const value = captions[index];
              return {
                ...slot,
                caption: typeof value === "string" ? value.slice(0, 80) : slot.caption,
              };
            }),
          );
        }
      }
    } catch {
      /* ignore broken prefs */
    }
    setPrefsReady(true);
  }, []);

  useEffect(() => {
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
      captions: slots.map((slot) => slot.caption),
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
    slots,
  ]);

  useEffect(() => {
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

  function openPicker(kind: PickKind) {
    pickKind.current = kind;
    const input = fileRef.current;
    if (!input) return;
    input.multiple = kind === "batch" || typeof kind === "number";
    input.value = "";
    input.click();
  }

  function enqueue(job: () => Promise<void>) {
    queueRef.current = queueRef.current.then(job, job);
  }

  async function onFiles(list: FileList | File[]) {
    const files = [...list].filter((file) => !file.type || file.type.startsWith("image/")).slice(0, 8);
    const kind = pickKind.current;
    if (!files.length) {
      toast.error("รองรับเฉพาะไฟล์ภาพ");
      return;
    }
    if (files.some((file) => file.size > 30 * 1024 * 1024)) {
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
    const jobs: { id: string; file: File }[] = [];
    if (typeof kind === "number") {
      let index = kind;
      for (const file of files) {
        jobs.push({ id: current[index].id, file });
        index = (index + 1) % 8;
      }
    } else {
      const empty = current.map((slot, index) => (!slot.src ? index : -1)).filter((index) => index >= 0);
      const order = [...empty];
      for (let index = 0; index < 8; index += 1) {
        if (!order.includes(index)) order.push(index);
      }
      files.forEach((file, index) => {
        const slotIndex = order[index];
        if (slotIndex === undefined) return;
        jobs.push({ id: current[slotIndex].id, file });
      });
    }

    enqueue(async () => {
      setSlots((prev) => prev.map((slot) => (jobs.some((job) => job.id === slot.id) ? { ...slot, busy: true } : slot)));
      let done = 0;
      for (const job of jobs) {
        await wait(16);
        try {
          const src = await preparePhoto(job.file);
          setSlots((prev) => prev.map((slot) => (slot.id === job.id ? { ...slot, src, busy: false } : slot)));
          done += 1;
        } catch {
          setSlots((prev) => prev.map((slot) => (slot.id === job.id ? { ...slot, busy: false } : slot)));
          toast.error("เปิดภาพไม่สำเร็จ ลองไฟล์ JPG หรือ PNG");
        }
      }
      if (done > 0) toast.success(`ปรับโทนภาพแล้ว ${done} ใบ เป็นสัดส่วน 4:3`);
    });
  }

  function clearSlot(index: number) {
    setSlots((prev) => prev.map((slot, slotIndex) => (slotIndex === index ? { ...slot, src: null, busy: false } : slot)));
  }

  function clearAll() {
    setSlots(makeSlots());
    setBackground(null);
    setLogo(null);
    setTitle("");
    setFooter("");
    setConfirmClear(false);
  }

  function onSlotPointerDown(index: number, event: PointerEvent<HTMLElement>) {
    if (event.button !== 0) return;
    const target = event.target as HTMLElement;
    if (target.closest("button, input, textarea, select")) return;
    if (!slotsRef.current[index]?.src) return;
    event.preventDefault();
    const el = event.currentTarget;
    try {
      el.setPointerCapture(event.pointerId);
    } catch {
      /* pointer capture is optional */
    }
    dragRef.current = {
      index,
      pid: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      started: false,
      slot: el.closest("[data-slot]") as HTMLElement | null,
    };
  }

  function onSlotPointerMove(event: PointerEvent<HTMLElement>) {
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

  function onSlotPointerUp(event: PointerEvent<HTMLElement>) {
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
    if (started && to !== null && to !== from) {
      setSlots((prev) => {
        const next = prev.slice();
        const temp = next[from];
        next[from] = next[to];
        next[to] = temp;
        return next;
      });
    }
  }

  function allowFileDrop(event: DragEvent, id: string) {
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

  return (
    <div className="app-shell">
      <Toaster position="top-center" />
      <header className="topbar no-print">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-seal text-seal-ink" aria-hidden>
            <LayoutGrid size={20} strokeWidth={1.75} />
          </span>
          <div>
            <h1 className="text-lg font-bold leading-none">เรียงภาพ</h1>
            <p className="mt-1 hidden text-sm text-muted sm:block">จัดภาพ 8 ใบบนกระดาษ A4</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button type="button" className="btn btn-ghost" onClick={() => void printSheet()}>
            <Printer size={18} />
            พิมพ์
          </button>
          <button type="button" className="btn btn-primary" onClick={() => void savePdf()} disabled={exporting}>
            <FileDown size={18} />
            {exporting ? "กำลังสร้าง" : "PDF"}
          </button>
        </div>
      </header>

      <div className="workspace">
        <div className="controls no-print">
          <section className="flex flex-col gap-3 rounded-2xl border border-line bg-card p-4">
            <div>
              <h2 className="text-base font-bold">พื้นหลังหน้ากระดาษ</h2>
              <p className="mt-1 text-sm leading-normal text-muted">วางเต็มหน้า แล้วทำให้จาง เพื่อไม่แย่งภาพถ่าย</p>
            </div>
            <button
              type="button"
              className={`dropzone${hot === "bg" ? " is-hot" : ""}`}
              onClick={() => openPicker("background")}
              onDragOver={(event) => allowFileDrop(event, "bg")}
              onDragLeave={() => setHot(null)}
              onDrop={(event) => {
                event.preventDefault();
                setHot(null);
                pickKind.current = "background";
                void onFiles(event.dataTransfer.files);
              }}
            >
              {background ? <img src={background} alt="" /> : <ImagePlus size={22} />}
              <span>
                <span className="block font-bold">{background ? "เปลี่ยนภาพพื้นหลัง" : "อัปโหลดภาพพื้นหลัง"}</span>
                <span className="text-sm text-muted">ลากไฟล์มาวางได้</span>
              </span>
            </button>
            {background ? (
              <button type="button" className="btn btn-ghost self-start" onClick={() => setBackground(null)}>
                <X size={16} />
                เอาพื้นหลังออก
              </button>
            ) : null}
            <label className="flex items-center justify-between text-sm font-bold">
              ความจางของพื้นหลัง
              <span className="font-normal tabular-nums text-muted">{bgFade}%</span>
            </label>
            <input
              type="range"
              min={0}
              max={90}
              value={bgFade}
              aria-label="ความจางของพื้นหลัง"
              onChange={(event) => setBgFade(Number(event.target.value))}
            />
            <div className="flex flex-wrap gap-2">
              <button type="button" className={`btn btn-ghost${veil === "light" ? " is-on" : ""}`} aria-pressed={veil === "light"} onClick={() => setVeil("light")}>
                ม่านอ่อน
              </button>
              <button type="button" className={`btn btn-ghost${veil === "dark" ? " is-on" : ""}`} aria-pressed={veil === "dark"} onClick={() => setVeil("dark")}>
                ม่านเข้ม
              </button>
            </div>
            <p className="text-sm text-muted">ม่านเข้มเหมาะกับตัวอักษรสีอ่อน</p>
          </section>

          <section className="flex flex-col gap-3 rounded-2xl border border-line bg-card p-4">
            <div>
              <h2 className="text-base font-bold">โลโก้</h2>
              <p className="mt-1 text-sm leading-normal text-muted">มุมซ้ายบนหรือขวาบน ระบบย่อขยายให้พอดีเอง</p>
            </div>
            <button
              type="button"
              className={`dropzone${hot === "logo" ? " is-hot" : ""}`}
              onClick={() => openPicker("logo")}
              onDragOver={(event) => allowFileDrop(event, "logo")}
              onDragLeave={() => setHot(null)}
              onDrop={(event) => {
                event.preventDefault();
                setHot(null);
                pickKind.current = "logo";
                void onFiles(event.dataTransfer.files);
              }}
            >
              {logo ? <img className="logo-preview" src={logo} alt="" /> : <ImagePlus size={22} />}
              <span className="font-bold">{logo ? "เปลี่ยนโลโก้" : "อัปโหลดโลโก้"}</span>
            </button>
            <div className="flex flex-wrap gap-2">
              <button type="button" className={`btn btn-ghost${logoSide === "left" ? " is-on" : ""}`} aria-pressed={logoSide === "left"} onClick={() => setLogoSide("left")}>
                ซ้ายบน
              </button>
              <button type="button" className={`btn btn-ghost${logoSide === "right" ? " is-on" : ""}`} aria-pressed={logoSide === "right"} onClick={() => setLogoSide("right")}>
                ขวาบน
              </button>
            </div>
            {logo ? (
              <button type="button" className="btn btn-ghost self-start" onClick={() => setLogo(null)}>
                <X size={16} />
                เอาโลโก้ออก
              </button>
            ) : null}
          </section>

          <section className="flex flex-col gap-3 rounded-2xl border border-line bg-card p-4">
            <div>
              <h2 className="text-base font-bold">หัวข้อและตัวอักษร</h2>
              <p className="mt-1 text-sm leading-normal text-muted">แสดงบรรทัดแรกของหน้า เว้นระยะก่อนภาพ ใช้แบบอักษรเดียวกันทั้งหน้า</p>
            </div>
            <label className="text-sm font-bold" htmlFor="sheet-title">
              หัวข้อ
            </label>
            <input
              id="sheet-title"
              className="field"
              maxLength={80}
              value={title}
              placeholder="เช่น รายงานภาพกิจกรรม"
              onChange={(event) => setTitle(event.target.value)}
            />
            <label className="text-sm font-bold" htmlFor="sheet-font">
              แบบตัวอักษร
            </label>
            <select
              id="sheet-font"
              className="field"
              style={{ fontFamily: `"${fontFamily}", sans-serif` }}
              value={fontFamily}
              onChange={(event) => setFontFamily(event.target.value)}
            >
              {FONTS.map((font) => (
                <option key={font.id} value={font.id} style={{ fontFamily: font.id }}>
                  {font.label}
                </option>
              ))}
            </select>
            <div className="flex gap-2">
              <button type="button" className={`toggle${bold ? " is-on" : ""}`} aria-pressed={bold} aria-label="ตัวหนา" onClick={() => setBold((value) => !value)}>
                <Bold size={18} />
              </button>
              <button type="button" className={`toggle${italic ? " is-on" : ""}`} aria-pressed={italic} aria-label="ตัวเอียง" onClick={() => setItalic((value) => !value)}>
                <Italic size={18} />
              </button>
            </div>
            <SizeField label="ขนาดหัวข้อ" value={titleSize} min={14} max={36} onChange={setTitleSize} />
            <ColorField label="สีหัวข้อ" value={titleColor} onChange={setTitleColor} />
          </section>

          <section className="flex flex-col gap-3 rounded-2xl border border-line bg-card p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-bold">ภาพถ่าย</h2>
                <p className="mt-1 text-sm leading-normal text-muted">
                  {filled}/8 ใบ · ลากเพื่อสลับช่อง · ครอป 4:3 และปรับโทนอัตโนมัติ
                </p>
              </div>
            </div>
            <button type="button" className="btn btn-primary self-start" onClick={() => openPicker("batch")}>
              <Upload size={18} />
              อัปโหลดหลายภาพ
            </button>
            <div
              className="photo-grid-ui"
              onDragOver={(event) => allowFileDrop(event, "photos")}
              onDragLeave={() => setHot(null)}
              onDrop={(event) => {
                event.preventDefault();
                setHot(null);
                pickKind.current = "batch";
                void onFiles(event.dataTransfer.files);
              }}
            >
              {slots.map((slot, index) => (
                <div
                  key={slot.id}
                  data-slot={index}
                  className={`photo-card${over === index && active !== index ? " is-over" : ""}${active === index ? " is-source" : ""}`}
                >
                  <div
                    className={`photo-thumb${slot.src ? " has-image" : ""}`}
                    onPointerDown={(event) => onSlotPointerDown(index, event)}
                    onPointerMove={onSlotPointerMove}
                    onPointerUp={onSlotPointerUp}
                    onPointerCancel={onSlotPointerUp}
                    onClick={() => {
                      if (!slot.src) openPicker(index);
                    }}
                    onKeyDown={(event) => {
                      if (!slot.src && (event.key === "Enter" || event.key === " ")) {
                        event.preventDefault();
                        openPicker(index);
                      }
                    }}
                    role={slot.src ? undefined : "button"}
                    tabIndex={slot.src ? undefined : 0}
                    aria-label={slot.src ? `ภาพที่ ${index + 1}` : `เพิ่มภาพที่ ${index + 1}`}
                  >
                    {slot.src ? <img src={slot.src} alt="" draggable={false} /> : <ImagePlus size={18} />}
                    {slot.busy ? <span className="thumb-busy">กำลังปรับโทน</span> : null}
                    {slot.src ? (
                      <>
                        <span className="thumb-grip" aria-hidden>
                          <GripVertical size={14} />
                        </span>
                        <button
                          type="button"
                          className="thumb-remove"
                          aria-label={`ลบภาพที่ ${index + 1}`}
                          onPointerDown={(event) => event.stopPropagation()}
                          onClick={(event) => {
                            event.stopPropagation();
                            clearSlot(index);
                          }}
                        >
                          <X size={14} />
                        </button>
                      </>
                    ) : null}
                  </div>
                  <input
                    className="field field-sm"
                    maxLength={80}
                    value={slot.caption}
                    placeholder={`คำบรรยายภาพ ${index + 1}`}
                    aria-label={`คำบรรยายภาพ ${index + 1}`}
                    onChange={(event) =>
                      setSlots((prev) => prev.map((item, itemIndex) => (itemIndex === index ? { ...item, caption: event.target.value } : item)))
                    }
                  />
                </div>
              ))}
            </div>
            <SizeField label="ขนาดคำบรรยาย" value={captionSize} min={8} max={16} onChange={setCaptionSize} />
            <ColorField label="สีคำบรรยาย" value={captionColor} onChange={setCaptionColor} />
          </section>

          <section className="flex flex-col gap-3 rounded-2xl border border-line bg-card p-4">
            <div>
              <h2 className="text-base font-bold">ส่วนท้ายกระดาษ</h2>
              <p className="mt-1 text-sm leading-normal text-muted">ชื่อผู้จัดทำ เว้นระยะจากกรอบภาพ</p>
            </div>
            <label className="text-sm font-bold" htmlFor="sheet-footer">
              ชื่อผู้จัดทำ
            </label>
            <input
              id="sheet-footer"
              className="field"
              maxLength={80}
              value={footer}
              placeholder="เช่น ครูสมชาย ใจดี"
              onChange={(event) => setFooter(event.target.value)}
            />
            <SizeField label="ขนาดส่วนท้าย" value={footerSize} min={9} max={20} onChange={setFooterSize} />
            <ColorField label="สีส่วนท้าย" value={footerColor} onChange={setFooterColor} />
          </section>

          <button
            type="button"
            className="btn btn-ghost self-start"
            onClick={() => {
              if (!confirmClear) {
                setConfirmClear(true);
                window.setTimeout(() => setConfirmClear(false), 2800);
                return;
              }
              clearAll();
            }}
          >
            <Trash2 size={16} />
            {confirmClear ? "ยืนยันการล้าง" : "ล้างทั้งหมด"}
          </button>
        </div>

        <div className="preview-stage" ref={stageRef}>
          <p className="preview-hint no-print">ลากภาพบนกระดาษหรือในการ์ดเพื่อสลับตำแหน่ง · ขอบ 1 นิ้ว · ภาพ 4:3</p>
          <div className="sheet-sizer" style={{ width: `calc(210mm * ${scale})`, height: `calc(297mm * ${scale})` }}>
            <div className="sheet-scaler" style={{ transform: `scale(${scale})` }}>
              <A4Sheet
                ref={sheetRef}
                background={background}
                bgFade={bgFade}
                veil={veil}
                logo={logo}
                logoSide={logoSide}
                title={title}
                footer={footer}
                fontFamily={fontFamily}
                bold={bold}
                italic={italic}
                titleSize={titleSize}
                titleColor={titleColor}
                captionSize={captionSize}
                captionColor={captionColor}
                footerSize={footerSize}
                footerColor={footerColor}
                slots={slots}
                activeIndex={active}
                overIndex={over}
                onSlotPointerDown={onSlotPointerDown}
                onSlotPointerMove={onSlotPointerMove}
                onSlotPointerUp={onSlotPointerUp}
                onPick={(index) => openPicker(index)}
                onClear={clearSlot}
              />
            </div>
          </div>
        </div>
      </div>

      <input
        ref={fileRef}
        className="hidden"
        type="file"
        accept="image/*"
        onChange={(event) => {
          const files = event.target.files;
          if (files?.length) void onFiles(files);
        }}
      />
    </div>
  );
}

function SizeField({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="flex flex-col gap-1 text-sm font-bold">
      <span className="flex items-center justify-between">
        {label}
        <span className="font-normal tabular-nums text-muted">{value} pt</span>
      </span>
      <input type="range" min={min} max={max} value={value} aria-label={label} onChange={(event) => onChange(Number(event.target.value))} />
    </label>
  );
}

function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-bold">{label}</span>
      <div className="flex flex-wrap items-center gap-2">
        <input type="color" aria-label={label} value={value} onChange={(event) => onChange(event.target.value)} />
        {SWATCHES.map((swatch) => (
          <button
            key={swatch}
            type="button"
            className={`swatch${value.toLowerCase() === swatch ? " is-on" : ""}`}
            style={{ backgroundColor: swatch }}
            aria-label={`${label} ${swatch}`}
            onClick={() => onChange(swatch)}
          />
        ))}
      </div>
    </div>
  );
}
