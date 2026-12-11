"use client";

import { useRef } from "react";
import Icon from "@/components/shared/Icon";

/**
 * A job's photo or flyer. Clicking it opens the full image in a lightbox
 * that closes with the X button, the Esc key or a click outside the image.
 */
export default function JobFlyer({ src, alt }: { src: string; alt: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <>
      <button type="button" className="job-flyer" onClick={() => dialog.current?.showModal()} title="View the full image">
        <img src={src} alt={alt} />
      </button>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={alt}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      >
        <button type="button" className="lightbox-close" onClick={close} aria-label="Close" title="Close (Esc)" autoFocus>
          <Icon name="x" />
        </button>
        <img src={src} alt={alt} onClick={close} />
      </dialog>
    </>
  );
}
