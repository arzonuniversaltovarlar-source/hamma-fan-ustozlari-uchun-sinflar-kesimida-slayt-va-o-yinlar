import React, { useEffect, useRef, useState } from 'react';
import { Eraser, PenTool, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

const PEN_COLORS = [
  { id: 'ink', hex: '#1C2350', label: 'Ink' },
  { id: 'red', hex: '#E11D48', label: 'Red' },
  { id: 'blue', hex: '#2563EB', label: 'Blue' },
  { id: 'green', hex: '#16A34A', label: 'Green' },
];

interface DrawingOverlayProps {
  active: boolean;
  slideKey: string;
}

export const DrawingOverlay: React.FC<DrawingOverlayProps> = ({ active, slideKey }) => {
  const { t } = useApp();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const [tool, setTool] = useState<'pen' | 'eraser'>('pen');
  const [color, setColor] = useState<string>(PEN_COLORS[1].hex);

  // Resize canvas to match container without losing resolution
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      canvas.width = Math.floor(rect.width);
      canvas.height = Math.floor(rect.height);
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  // Clear drawing when changing slides
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }, [slideKey]);

  const getLocalPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!active) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    lastPointRef.current = getLocalPoint(e);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!active || !drawingRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || !lastPointRef.current) return;

    const pt = getLocalPoint(e);
    ctx.save();
    if (tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = 24;
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = color;
      ctx.lineWidth = 4.5;
    }
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    ctx.restore();

    lastPointRef.current = pt;
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
    lastPointRef.current = null;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`absolute inset-0 z-20 h-full w-full touch-none ${
          active ? 'cursor-crosshair pointer-events-auto' : 'pointer-events-none'
        }`}
        aria-label={t.slides.drawMode}
      />

      {active && (
        <div
          className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex flex-wrap items-center gap-1.5 rounded-2xl border-2 px-3 py-1.5 shadow-lg"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
          }}
        >
          <button
            type="button"
            onClick={() => setTool('pen')}
            aria-pressed={tool === 'pen'}
            aria-label={t.slides.pen}
            className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-bold min-h-[40px]"
            style={{
              backgroundColor: tool === 'pen' ? 'var(--primary)' : 'var(--surface-alt)',
              color: tool === 'pen' ? 'var(--primary-fg)' : 'var(--text)',
            }}
          >
            <PenTool className="w-4 h-4" />
            <span>{t.slides.pen}</span>
          </button>

          {PEN_COLORS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setTool('pen');
                setColor(c.hex);
              }}
              aria-label={c.label}
              className={`h-9 w-9 rounded-full border-2 transition-transform ${
                tool === 'pen' && color === c.hex ? 'scale-110 ring-2 ring-[var(--accent)]' : ''
              }`}
              style={{ backgroundColor: c.hex, borderColor: '#FFFFFF' }}
            />
          ))}

          <button
            type="button"
            onClick={() => setTool('eraser')}
            aria-pressed={tool === 'eraser'}
            aria-label={t.slides.eraser}
            className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-bold min-h-[40px]"
            style={{
              backgroundColor: tool === 'eraser' ? 'var(--accent)' : 'var(--surface-alt)',
              color: tool === 'eraser' ? 'var(--accent-fg)' : 'var(--text)',
            }}
          >
            <Eraser className="w-4 h-4" />
            <span className="hidden sm:inline">{t.slides.eraser}</span>
          </button>

          <button
            type="button"
            onClick={clearCanvas}
            aria-label={t.slides.clearDrawing}
            className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-bold min-h-[40px]"
            style={{
              backgroundColor: 'var(--danger-bg)',
              color: 'var(--danger)',
            }}
          >
            <Trash2 className="w-4 h-4" />
            <span className="hidden sm:inline">{t.slides.clearDrawing}</span>
          </button>
        </div>
      )}
    </>
  );
};
