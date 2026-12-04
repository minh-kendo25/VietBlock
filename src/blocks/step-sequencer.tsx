import React, { useEffect, useRef, useState } from "react";

const steps = 8;
const tracks = [
  { en: "Kick", vi: "Trống cái", color: "#b5f3a0", steps: [0, 2, 4, 6] },
  { en: "Clap", vi: "Vỗ tay", color: "#ffca8f", steps: [2, 6] },
  { en: "Hi-hat", vi: "Hi-hat", color: "#a9d7f6", steps: [1, 3, 5, 7] },
  { en: "Bass", vi: "Bass", color: "#d3b8ff", steps: [0, 3, 4, 7] },
] as const;

function defaultBeat() {
  return tracks.map(({ steps: active }) =>
    Array.from({ length: steps }, (_, index) => active.some((step) => step === index)),
  );
}

function createNoise(audio: AudioContext) {
  const size = Math.ceil(audio.sampleRate * 0.16);
  const noise = audio.createBuffer(1, size, audio.sampleRate);
  const data = noise.getChannelData(0);
  for (let index = 0; index < data.length; index++) data[index] = Math.random() * 2 - 1;
  return noise;
}

function playHit(audio: AudioContext, noise: AudioBuffer, track: number, step: number) {
  const now = audio.currentTime;
  const gain = audio.createGain();
  gain.connect(audio.destination);
  if (track === 0 || track === 3) {
    const osc = audio.createOscillator();
    osc.type = track === 0 ? "sine" : "triangle";
    const pitch = track === 0 ? 145 : [65.4, 73.4, 82.4, 98][step % 4];
    osc.frequency.setValueAtTime(pitch, now);
    if (track === 0) osc.frequency.exponentialRampToValueAtTime(48, now + 0.17);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(track === 0 ? 0.45 : 0.12, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(gain);
    osc.start(now);
    osc.stop(now + 0.25);
    osc.onended = () => gain.disconnect();
    return;
  }
  const hit = audio.createBufferSource();
  const filter = audio.createBiquadFilter();
  const duration = track === 1 ? 0.15 : 0.065;
  filter.type = track === 1 ? "bandpass" : "highpass";
  filter.frequency.value = track === 1 ? 1280 : 5700;
  filter.Q.value = 0.7;
  hit.buffer = noise;
  hit.connect(filter).connect(gain);
  gain.gain.setValueAtTime(track === 1 ? 0.26 : 0.15, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  hit.start(now);
  hit.stop(now + duration);
  hit.onended = () => gain.disconnect();
}

export interface StepSequencerProps {
  locale?: "vi" | "en";
}

export function StepSequencer({ locale = "vi" }: StepSequencerProps) {
  const en = locale === "en";
  const [beat, setBeat] = useState(defaultBeat);
  const [tempo, setTempo] = useState(124);
  const [playing, setPlaying] = useState(false);
  const [starting, setStarting] = useState(false);
  const [failed, setFailed] = useState(false);
  const [current, setCurrent] = useState<number | null>(null);
  const sounds = useRef<{ audio: AudioContext; noise: AudioBuffer } | null>(null);
  const notes = useRef(beat);
  const nextStep = useRef(0);

  useEffect(() => {
    notes.current = beat;
  }, [beat]);

  useEffect(() => () => {
    const audio = sounds.current?.audio;
    sounds.current = null;
    if (audio?.state !== "closed") void audio?.close().catch(() => {});
  }, []);

  useEffect(() => {
    if (!playing) return;
    function tick() {
      const step = nextStep.current;
      const kit = sounds.current;
      if (kit?.audio.state === "running") {
        notes.current.forEach((row, track) => {
          if (row[step]) playHit(kit.audio, kit.noise, track, step);
        });
      }
      setCurrent(step);
      nextStep.current = (step + 1) % steps;
    }
    tick();
    const timer = window.setInterval(tick, 30_000 / tempo);
    return () => window.clearInterval(timer);
  }, [playing, tempo]);

  async function toggleTransport() {
    if (playing) {
      setPlaying(false);
      setCurrent(null);
      nextStep.current = 0;
      return;
    }
    setStarting(true);
    setFailed(false);
    try {
      if (!sounds.current) {
        const audio = new AudioContext();
        sounds.current = { audio, noise: createNoise(audio) };
      }
      const kit = sounds.current;
      if (kit.audio.state !== "running") await kit.audio.resume();
      if (sounds.current === kit) setPlaying(true);
    } catch {
      setFailed(true);
    } finally {
      setStarting(false);
    }
  }

  function toggleNote(track: number, step: number) {
    setBeat((current) =>
      current.map((row, index) =>
        index === track
          ? row.map((active, column) => (column === step ? !active : active))
          : row,
      ),
    );
  }

  return (
    <section className="vb-root vb-edm vb-sequencer" lang={locale}>
      <header className="vb-seq-header">
        <div>
          <p>SUBFRAME</p>
          <h2>{en ? "Step sequencer" : "Máy tạo nhịp"}</h2>
        </div>
        <button
          type="button"
          className="vb-seq-play"
          disabled={starting}
          aria-pressed={playing}
          onClick={toggleTransport}
        >
          <span aria-hidden="true">{playing ? "■" : "▶"}</span>
          {playing ? (en ? "Stop" : "Dừng") : (en ? "Play beat" : "Phát nhịp")}
        </button>
      </header>
      <div className="vb-seq-panel">
        <div className="vb-seq-track" aria-hidden="true">
          <span />
          {Array.from({ length: steps }, (_, index) => (
            <span key={index} data-active={current === index}>
              {index + 1}
            </span>
          ))}
        </div>
        {tracks.map((track, row) => (
          <div
            className="vb-seq-track"
            key={track.en}
            role="group"
            aria-label={track[locale]}
            style={{ "--pad-color": track.color } as React.CSSProperties}
          >
            <span>{track[locale]}</span>
            {beat[row].map((active, step) => (
              <button
                className="vb-seq-pad"
                key={step}
                type="button"
                data-playing={current === step}
                aria-label={`${track[locale]} · ${en ? "Step" : "Bước"} ${step + 1}`}
                aria-pressed={active}
                onClick={() => toggleNote(row, step)}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="vb-seq-footer">
        <label className="vb-seq-tempo">
          <span>{en ? "Tempo" : "Tốc độ"}</span>
          <input type="range" min="96" max="152" value={tempo} onChange={(event) => setTempo(event.currentTarget.valueAsNumber)} />
          <output>{tempo} BPM</output>
        </label>
        <button type="button" className="vb-seq-reset" onClick={() => setBeat(defaultBeat())}>
          {en ? "Reset beat" : "Đặt lại nhịp"}
        </button>
      </div>
      {failed ? (
        <p className="vb-seq-error" role="status">
          {en ? "Audio could not start in this browser." : "Trình duyệt chưa phát được âm thanh."}
        </p>
      ) : null}
    </section>
  );
}
