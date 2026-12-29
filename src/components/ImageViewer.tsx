import { useEffect, useRef, useState } from 'react';

/** A click on a link to a picture (a certificate, a photo) opens it large on the page, not in a new tab.
    Ctrl, Cmd, Shift or the middle button still open the new tab. A click anywhere or Esc closes it. */
const ImageViewer = () => {
  const box = useRef<HTMLDialogElement>(null);
  const [image, setImage] = useState<{ src: string; text: string }>();

  useEffect(() => {
    const open = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.('a');
      if (!link || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      if (!/\.(jpe?g|png|webp)$/i.test(link.pathname)) return;
      e.preventDefault();
      const text = link.getAttribute('aria-label') ?? link.querySelector('img')?.alt ?? link.textContent ?? '';
      setImage({ src: link.href, text: text.replace(/, open the picture$/, '').trim() });
      box.current?.showModal();
    };
    document.addEventListener('click', open);
    return () => document.removeEventListener('click', open);
  }, []);

  return (
    <dialog ref={box} aria-label={image?.text || 'Picture'} onClick={() => box.current?.close()} onClose={() => setImage(undefined)} className="image-viewer">
      {image && <img src={image.src} alt={image.text} />}
      <button type="button">Close</button>
    </dialog>
  );
};

export default ImageViewer;
