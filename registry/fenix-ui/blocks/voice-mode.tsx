"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { Mic, MicOff, PhoneOff, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { voiceScript } from "@/registry/fenix-ui/blocks/ai-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Switch } from "@/registry/fenix-ui/ui/switch";

type Phase = "idle" | "listening" | "thinking" | "speaking" | "ended";

const labels: Record<Phase, string> = { idle: "Pronto", listening: "Ti ascolto…", thinking: "Ci penso…", speaking: "Sto parlando", ended: "Conversazione finita" };

type VoiceModeProps = {
  script?: ReadonlyArray<{ role: "user" | "assistant"; text: string }>;
  onEnd?: () => void;
  className?: string;
};

function VoiceMode({ script = voiceScript, onEnd, className }: VoiceModeProps) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const [turn, setTurn] = useState(0);
  const [typed, setTyped] = useState(0);
  const [muted, setMuted] = useState(false);
  const [realMic, setRealMic] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const level = useMotionValue(0);
  const smooth = useSpring(level, { stiffness: 300, damping: 24 });
  const scale = useTransform(smooth, [0, 1], [1, reduce ? 1.05 : 1.28]);
  const glow = useTransform(smooth, [0, 1], [0.35, 0.9]);
  const analyser = useRef<AnalyserNode | null>(null);
  const media = useRef<MediaStream | null>(null);
  const context = useRef<AudioContext | null>(null);

  const line = script[turn];
  const active = phase === "listening" || phase === "thinking" || phase === "speaking";

  useEffect(() => {
    if (!active || !line) return;
    if (phase === "thinking") {
      const timer = window.setTimeout(() => setPhase("speaking"), 900);
      return () => window.clearTimeout(timer);
    }
    if (typed < line.text.length) {
      const timer = window.setTimeout(() => setTyped((value) => Math.min(line.text.length, value + 2)), muted && phase === "listening" ? 400 : 45);
      return () => window.clearTimeout(timer);
    }
    const timer = window.setTimeout(() => {
      if (phase === "listening") {
        setTurn((value) => value + 1);
        setTyped(0);
        setPhase("thinking");
        return;
      }
      if (turn + 1 >= script.length) {
        setPhase("ended");
        return;
      }
      setTurn((value) => value + 1);
      setTyped(0);
      setPhase("listening");
    }, 700);
    return () => window.clearTimeout(timer);
  }, [active, phase, typed, line, turn, script.length, muted]);

  useEffect(() => {
    if (!active) {
      level.set(0);
      return;
    }
    let frame = 0;
    const data = new Uint8Array(256);
    const tick = (time: number) => {
      let value = 0;
      if (phase === "listening" && realMic && analyser.current && !muted) {
        analyser.current.getByteTimeDomainData(data);
        let sum = 0;
        for (const sample of data) sum += ((sample - 128) / 128) ** 2;
        value = Math.min(1, Math.sqrt(sum / data.length) * 4);
      } else if (phase === "listening") value = muted ? 0.02 : 0.25 + Math.abs(Math.sin(time / 180)) * 0.25 * Math.abs(Math.sin(time / 530));
      else if (phase === "speaking") value = 0.45 + Math.abs(Math.sin(time / 120)) * 0.45 * Math.abs(Math.cos(time / 410));
      else value = 0.12 + Math.sin(time / 300) * 0.06;
      level.set(value);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, phase, realMic, muted, level]);

  const releaseMic = () => {
    media.current?.getTracks().forEach((track) => track.stop());
    media.current = null;
    void context.current?.close();
    context.current = null;
    analyser.current = null;
  };

  useEffect(() => releaseMic, []);

  const toggleMic = async (next: boolean) => {
    setMicError(null);
    if (!next) {
      releaseMic();
      setRealMic(false);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const audio = new AudioContext();
      const node = audio.createAnalyser();
      node.fftSize = 512;
      audio.createMediaStreamSource(stream).connect(node);
      media.current = stream;
      context.current = audio;
      analyser.current = node;
      setRealMic(true);
    } catch {
      setMicError("Non riesco ad accedere al microfono. Controlla i permessi del browser.");
      setRealMic(false);
    }
  };

  const start = () => {
    setTurn(0);
    setTyped(0);
    setPhase("listening");
  };

  const end = () => {
    setPhase("ended");
    releaseMic();
    setRealMic(false);
    onEnd?.();
  };

  const transcript = script.slice(0, active || phase === "ended" ? turn + 1 : 0).map((item, index) => (index === turn && active ? { ...item, text: item.text.slice(0, phase === "thinking" ? 0 : typed) } : item));

  return (
    <section data-slot="voice-mode" aria-label="Modalità voce" className={cn("relative isolate flex flex-col items-center gap-8 overflow-hidden rounded-[2rem] border border-border bg-fenix-gray-1 px-6 py-10", className)}>
      <div className="relative flex size-56 items-center justify-center">
        <motion.span aria-hidden="true" style={{ scale, opacity: glow }} className="absolute inset-0 rounded-full bg-[radial-gradient(closest-side,oklch(0.7_0.2_262/0.55),transparent)] blur-2xl" />
        <motion.div aria-hidden="true" style={{ scale }} className="relative size-40 overflow-hidden rounded-full shadow-[inset_0_-12px_40px_rgb(0_0_0/0.25)]">
          <div className={cn("absolute -inset-1/2 bg-[conic-gradient(from_0deg,oklch(0.62_0.22_262),oklch(0.7_0.18_200),oklch(0.66_0.24_320),oklch(0.62_0.22_262))]", !reduce && active && "[animation:fenix-spin_6s_linear_infinite]", phase === "thinking" && !reduce && "[animation-duration:1.6s]")} />
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgb(255_255_255/0.55),transparent_45%)]" />
          {phase === "idle" || phase === "ended" ? <div className="absolute inset-0 bg-fenix-gray-1/40 backdrop-grayscale" /> : null}
        </motion.div>
      </div>
      <p className="text-body font-medium" role="status" aria-live="polite">
        {muted && phase === "listening" ? "Microfono disattivato" : labels[phase]}
      </p>
      <ol className="flex min-h-36 w-full max-w-md flex-col gap-2" aria-label="Trascrizione">
        <AnimatePresence initial={false}>
          {transcript.map((item, index) =>
            item.text ? (
              <motion.li key={index} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={spring.snappy} className={cn("max-w-[85%] rounded-2xl px-3.5 py-2 text-body-sm", item.role === "user" ? "self-end bg-fenix-blue-3 text-fenix-blue-12" : "self-start bg-card")}>
                {item.text}
              </motion.li>
            ) : null,
          )}
        </AnimatePresence>
      </ol>
      <div className="flex items-center gap-3">
        {active ? (
          <>
            <Button variant={muted ? "primary" : "outline"} size="icon-lg" aria-pressed={muted} aria-label={muted ? "Riattiva il microfono" : "Disattiva il microfono"} onClick={() => setMuted((value) => !value)} className="rounded-full">
              {muted ? <MicOff /> : <Mic />}
            </Button>
            <Button variant="destructive" size="icon-lg" aria-label="Termina" onClick={end} className="rounded-full">
              <PhoneOff />
            </Button>
          </>
        ) : (
          <Button size="lg" onClick={start} className="rounded-full">
            <Play />
            {phase === "ended" ? "Ricomincia" : "Inizia a parlare"}
          </Button>
        )}
      </div>
      <div className="flex flex-col items-center gap-1.5">
        <label className="flex items-center gap-2 text-footnote text-muted-foreground">
          <Switch checked={realMic} onCheckedChange={(checked) => void toggleMic(checked)} />
          Usa il mio microfono per l&apos;animazione
        </label>
        {micError ? <p className="text-caption text-danger-text">{micError}</p> : <p className="text-caption text-muted-foreground">La trascrizione è dimostrativa. Nessun audio viene registrato.</p>}
      </div>
    </section>
  );
}

export { VoiceMode };
