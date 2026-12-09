import { GripVertical, X } from "lucide-react";
import type { PointerEvent } from "react";
import { forwardRef } from "react";
import { computeSheet } from "@/lib/layout";

export type SheetSlot = {
  id: string;
  src: string | null;
  caption: string;
  busy?: boolean;
};

type Props = {
  background: string | null;
  bgFade: number;
  veil: "light" | "dark";
  logo: string | null;
  logoSide: "left" | "right";
  title: string;
  footer: string;
  fontFamily: string;
  bold: boolean;
  italic: boolean;
  titleSize: number;
  titleColor: string;
  captionSize: number;
  captionColor: string;
  footerSize: number;
  footerColor: string;
  slots: SheetSlot[];
  activeIndex: number | null;
  overIndex: number | null;
  onSlotPointerDown: (index: number, event: PointerEvent<HTMLElement>) => void;
  onSlotPointerMove: (event: PointerEvent<HTMLElement>) => void;
  onSlotPointerUp: (event: PointerEvent<HTMLElement>) => void;
  onPick: (index: number) => void;
  onClear: (index: number) => void;
};

export const A4Sheet = forwardRef<HTMLElement, Props>(function A4Sheet(props, ref) {
  const hasCaption = props.slots.some((slot) => slot.caption.trim().length > 0);
  const metrics = computeSheet({
    titlePt: props.titleSize,
    captionPt: props.captionSize,
    footerPt: props.footerSize,
    hasFooter: true,
    hasCaption,
    hasLogo: Boolean(props.logo),
  });
  const fontWeight = props.bold ? 700 : 400;
  const fontStyle = props.italic ? "italic" : "normal";

  return (
    <article
      ref={ref}
      id="a4-sheet"
      className="sheet"
      style={{
        fontFamily: `"${props.fontFamily}", "Sarabun", sans-serif`,
        fontWeight,
        fontStyle,
      }}
    >
      {props.background ? (
        <>
          <div className="sheet-bg" style={{ backgroundImage: `url("${props.background}")` }} />
          <div
            className="sheet-veil"
            style={{
              backgroundColor: props.veil === "dark" ? "#141210" : "#ffffff",
              opacity: props.bgFade / 100,
            }}
          />
        </>
      ) : null}
      <div className="sheet-content" style={{ padding: `${metrics.marginMm}mm` }}>
        <header className="sheet-header" style={{ height: `${metrics.headerH}mm`, marginBottom: `${metrics.headerGap}mm` }}>
          {props.logo ? (
            <div
              className={`logo-box ${props.logoSide}`}
              style={{ width: `${metrics.logoBoxW}mm`, height: `${metrics.logoBoxH}mm` }}
            >
              <img src={props.logo} alt="" />
            </div>
          ) : null}
          <p
            className="sheet-title"
            style={{
              fontSize: `${props.titleSize}pt`,
              color: props.title ? props.titleColor : undefined,
              paddingInline: props.logo ? `${metrics.logoBoxW + 3}mm` : "1mm",
            }}
          >
            {props.title || <span className="screen-only sheet-ghost">หัวข้อเอกสาร</span>}
          </p>
        </header>

        <div
          className="sheet-grid"
          style={{
            gridTemplateColumns: `repeat(2, ${metrics.photoW}mm)`,
            columnGap: `${metrics.colGap}mm`,
            rowGap: `${metrics.rowGap}mm`,
          }}
        >
          {props.slots.map((slot, index) => {
            const over = props.overIndex === index && props.activeIndex !== index;
            const source = props.activeIndex === index;
            return (
              <div
                key={slot.id}
                data-slot={index}
                className={`sheet-slot${over ? " is-over" : ""}${source ? " is-source" : ""}`}
                style={{ width: `${metrics.photoW}mm` }}
              >
                <div
                  className={`frame${slot.src ? " has-image" : " is-empty"}`}
                  style={{ width: `${metrics.photoW}mm`, height: `${metrics.photoH}mm` }}
                  role={slot.src ? undefined : "button"}
                  tabIndex={slot.src ? undefined : 0}
                  aria-label={slot.src ? `ภาพที่ ${index + 1} ลากเพื่อสลับตำแหน่ง` : `เพิ่มภาพที่ ${index + 1}`}
                  onPointerDown={(event) => props.onSlotPointerDown(index, event)}
                  onPointerMove={props.onSlotPointerMove}
                  onPointerUp={props.onSlotPointerUp}
                  onPointerCancel={props.onSlotPointerUp}
                  onClick={() => {
                    if (!slot.src) props.onPick(index);
                  }}
                  onKeyDown={(event) => {
                    if (!slot.src && (event.key === "Enter" || event.key === " ")) {
                      event.preventDefault();
                      props.onPick(index);
                    }
                  }}
                >
                  {slot.src ? <img src={slot.src} alt="" draggable={false} /> : <span className="screen-only frame-empty">ภาพ {index + 1}</span>}
                  {slot.busy ? <span className="screen-only frame-busy">กำลังปรับโทน</span> : null}
                  {slot.src ? (
                    <>
                      <span className="screen-only frame-grip" aria-hidden>
                        <GripVertical size={14} />
                      </span>
                      <button
                        type="button"
                        className="screen-only frame-x"
                        aria-label={`ลบภาพที่ ${index + 1}`}
                        onPointerDown={(event) => event.stopPropagation()}
                        onClick={(event) => {
                          event.stopPropagation();
                          props.onClear(index);
                        }}
                      >
                        <X size={14} />
                      </button>
                    </>
                  ) : null}
                </div>
                {metrics.captionH > 0 ? (
                  <p
                    className="sheet-cap"
                    style={{
                      marginTop: `${metrics.capGap}mm`,
                      height: `${metrics.captionH}mm`,
                      fontSize: `${props.captionSize}pt`,
                      color: props.captionColor,
                    }}
                  >
                    {slot.caption}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>

        <footer
          className="sheet-footer"
          style={{
            marginTop: `${metrics.footerGap}mm`,
            height: `${metrics.footerH}mm`,
            fontSize: `${props.footerSize}pt`,
            color: props.footer ? props.footerColor : undefined,
          }}
        >
          {props.footer || <span className="screen-only sheet-ghost">ชื่อผู้จัดทำ</span>}
        </footer>
      </div>
    </article>
  );
});
