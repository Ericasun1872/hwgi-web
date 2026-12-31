"use client";

import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";

const STORAGE_KEY = "wakusa_january_greeting_popup_2027";
const POPUP_START = "2027-01-01";
const POPUP_END = "2027-01-31";

const GREETING = `안녕하세요, 문우님들

글을 쓴다는 것 초행의 어둠을 더듬는 것인지도 모르겠습니다.
들여다 보는 글은 고칠 것이 보이고, 고치고 나면 모자라는
글처럼 ..

다시 새로운 시작의 날이 됩니다.
모두 자판을 들여다보며 아름다운 글을 엮는 시작이 되었으면
합니다. 건필을 빕니다.
그리고 건강하십시오.`;

export function isJanuaryGreetingPeriod(now = new Date()): boolean {
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Los_Angeles",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
  return today >= POPUP_START && today <= POPUP_END;
}

export function JanuaryGreetingPopup() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const titleId = useId();

  useEffect(() => {
    setMounted(true);
    if (!isJanuaryGreetingPeriod()) return;
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") return;
    } catch {
      /* ignore */
    }
    setOpen(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") dismiss();
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function dismiss() {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
    setOpen(false);
  }

  if (!mounted || !open) return null;

  return createPortal(
    <div
      className="contest-home-popup"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <button
        type="button"
        className="contest-home-popup__backdrop"
        aria-label="팝업 닫기"
        onClick={dismiss}
      />
      <div className="contest-home-popup__panel january-greeting-popup__panel">
        <button
          type="button"
          className="contest-home-popup__close"
          onClick={dismiss}
          aria-label="닫기"
        >
          ×
        </button>
        <p className="contest-home-popup__eyebrow">새해 인사</p>
        <h2 id={titleId} className="contest-home-popup__title">
          안녕하세요, 문우님들
        </h2>
        <p className="contest-home-popup__body january-greeting-popup__body">
          {GREETING.replace(/^안녕하세요, 문우님들\n\n/, "")}
        </p>
        <p className="january-greeting-popup__sign">한국작가회의 미주지회</p>
        <div className="contest-home-popup__actions">
          <button type="button" className="cta cta--primary" onClick={dismiss}>
            닫기
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
