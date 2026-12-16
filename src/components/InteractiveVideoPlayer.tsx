import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  Captions,
  Leaf,
  FlaskConical,
  ShieldCheck,
  Package,
  ListOrdered,
  CheckCircle2,
  AlertTriangle,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { InteractiveVideo, VideoScene } from '../types';

interface InteractiveVideoPlayerProps {
  video: InteractiveVideo;
}

const formatTime = (seconds: number): string => {
  const clamped = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

const SceneVisualOverlay: React.FC<{ scene: VideoScene }> = ({ scene }) => {
  switch (scene.visualType) {
    case 'botanical':
      return (
        <div className="mt-3 inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/95 text-slate-900 shadow-lg border border-white/60 text-xs font-semibold">
          <Leaf className="w-4 h-4 text-[#74A57F] shrink-0" />
          <span>Melaleuca Alternifolia · Extracció sostenible en fred</span>
        </div>
      );
    case 'lab':
      return (
        <div className="mt-3 flex flex-wrap gap-2">
          <div className="px-3 py-1.5 rounded-xl bg-[#077187] text-white text-xs font-bold shadow-sm">
            Àcid Hialurònic 2,5%
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-[#74A57F] text-black text-xs font-bold shadow-sm">
            Niacinamida 4% + Càpsules
          </div>
        </div>
      );
    case 'ph':
      return (
        <div className="mt-3 p-3 rounded-xl bg-white/95 text-slate-900 shadow-lg max-w-xs space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#074F57]" />
              Calibratge pH fisiològic
            </span>
            <span className="text-[#074F57] tabular-nums">5,4 – 5,5</span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
            <div className="h-full w-1/2 mx-auto rounded-full bg-[#074F57]" />
          </div>
        </div>
      );
    case 'packaging':
      return (
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="px-3 py-1.5 rounded-full bg-[#077187] text-white text-xs font-bold border border-white/40">
            Arrodonit · Hidratació
          </span>
          <span className="px-3 py-1.5 rounded-none bg-[#74A57F] text-black text-xs font-bold border border-black">
            Quadrat · Control Acne
          </span>
        </div>
      );
    case 'order':
      return (
        <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
          {[
            '1. Neteja',
            '2. Tònic / Spray',
            '3. Sèrum',
            '4. SKhydracream',
            '5. sunSKream'
          ].map((step, i) => (
            <span
              key={i}
              className="px-2.5 py-1 rounded-lg bg-white/95 text-slate-900 shadow-sm border border-white/50"
            >
              {step}
            </span>
          ))}
        </div>
      );
    case 'compatible':
      return (
        <div className="mt-3 p-3 rounded-xl bg-[#74A57F] text-black border border-black/20 shadow-lg max-w-md">
          <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider mb-1">
            <CheckCircle2 className="w-4 h-4 text-black shrink-0" />
            <span>Combinació Segura</span>
          </div>
          <p className="text-xs font-semibold">
            SKalicylic (Àcid Salicílic) + SK hyaluronic serum + Niacinamida
          </p>
        </div>
      );
    case 'incompatible':
      return (
        <div className="mt-3 p-3 rounded-xl bg-amber-100 text-slate-950 border border-amber-400 shadow-lg max-w-md">
          <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-900 mb-1">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
            <span>Evitar en la mateixa nit</span>
          </div>
          <p className="text-xs font-semibold text-slate-900">
            SKalicylic × Retinoids purs o exfoliants forts (AHA/BHA)
          </p>
        </div>
      );
    default:
      return null;
  }
};

const getSceneIcon = (type: VideoScene['visualType']) => {
  switch (type) {
    case 'botanical':
      return <Leaf className="w-3.5 h-3.5" />;
    case 'lab':
      return <FlaskConical className="w-3.5 h-3.5" />;
    case 'ph':
      return <ShieldCheck className="w-3.5 h-3.5" />;
    case 'packaging':
      return <Package className="w-3.5 h-3.5" />;
    case 'order':
      return <ListOrdered className="w-3.5 h-3.5" />;
    case 'compatible':
      return <CheckCircle2 className="w-3.5 h-3.5" />;
    case 'incompatible':
      return <AlertTriangle className="w-3.5 h-3.5" />;
  }
};

export const InteractiveVideoPlayer: React.FC<InteractiveVideoPlayerProps> = ({ video }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  // Playback timer
  useEffect(() => {
    if (!isPlaying) return;

    const interval = window.setInterval(() => {
      setCurrentTime((prev) => {
        if (prev + 0.25 >= video.totalSeconds) {
          setIsPlaying(false);
          return video.totalSeconds;
        }
        return prev + 0.25;
      });
    }, 250);

    return () => window.clearInterval(interval);
  }, [isPlaying, video.totalSeconds]);

  // Determine current scene from currentTime
  const activeSceneIndex = Math.max(
    0,
    video.scenes.findIndex(
      (scene, index) =>
        currentTime >= scene.startSec &&
        (currentTime < scene.endSec || index === video.scenes.length - 1)
    )
  );
  const activeScene = video.scenes[activeSceneIndex] || video.scenes[0];

  // Determine current subtitle
  const activeSubtitle =
    activeScene.subtitles.find(
      (sub) => currentTime >= sub.startSec && currentTime < sub.endSec
    ) || activeScene.subtitles[activeScene.subtitles.length - 1];

  const handleTogglePlay = () => {
    if (currentTime >= video.totalSeconds) {
      setCurrentTime(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  const handleRestart = () => {
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const handleSelectScene = (startSec: number) => {
    setCurrentTime(startSec);
    setIsPlaying(true);
  };

  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const bar = progressBarRef.current;
    if (!bar) return;
    const rect = bar.getBoundingClientRect();
    const clickX = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const ratio = clickX / rect.width;
    const newTime = Math.floor(ratio * video.totalSeconds);
    setCurrentTime(newTime);
    if (!isPlaying) {
      setIsPlaying(true);
    }
  };

  const progressPercentage = Math.min(100, (currentTime / video.totalSeconds) * 100);

  return (
    <article className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      {/* Top Card Header */}
      <div className="p-6 pb-4 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-block px-3 py-1 rounded-md bg-[#074F57] text-white text-xs font-bold tracking-wide">
            {video.category}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 tabular-nums">
            <Clock className="w-3.5 h-3.5 text-[#074F57]" />
            <span>Durada: {video.durationLabel}</span>
          </span>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-['Outfit'] leading-snug">
          {video.title}
        </h3>
      </div>

      {/* Interactive Video Stage (16:9) */}
      <div className="relative aspect-video w-full bg-slate-950 overflow-hidden select-none">
        {/* Animated Scene Photo Backdrop */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeScene.id}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{
              opacity: 1,
              scale: isPlaying ? 1.09 : 1.02
            }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.55, ease: 'easeInOut' },
              scale: { duration: 12, ease: 'linear' }
            }}
            className="absolute inset-0"
          >
            <img
              src={activeScene.image}
              alt={activeScene.title}
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>

        {/* Measured Scrim for Guaranteed Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/45 pointer-events-none" />

        {/* On-Screen Animated Scene Graphic & Info */}
        <div className="absolute inset-x-0 top-0 p-4 sm:p-6 flex flex-col justify-between pointer-events-none">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeScene.id}-overlay`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="max-w-xl"
            >
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#074F57]/95 text-white text-[11px] font-bold tracking-wide mb-2">
                {getSceneIcon(activeScene.visualType)}
                <span>{activeScene.onScreenBadge}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{activeScene.timeRangeLabel}</span>
              </div>

              <h4 className="text-base sm:text-xl font-bold text-white font-['Outfit'] leading-tight drop-shadow-sm">
                {activeScene.onScreenHeadline}
              </h4>

              <ul className="hidden sm:block mt-1.5 space-y-0.5 text-xs text-white/90">
                {activeScene.onScreenPoints.map((pt, idx) => (
                  <li key={idx}>· {pt}</li>
                ))}
              </ul>

              <div className="hidden sm:block">
                <SceneVisualOverlay scene={activeScene} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Central Play Button Overlay when paused */}
        {!isPlaying && (
          <button
            type="button"
            onClick={handleTogglePlay}
            className="absolute inset-0 z-10 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors cursor-pointer group"
            aria-label={`Reproduir ${video.title}`}
          >
            <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#074F57] group-hover:bg-[#05383E] text-white flex items-center justify-center shadow-2xl border-2 border-white transition-transform group-hover:scale-105">
              <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-white ml-1" />
            </span>
          </button>
        )}

        {/* Synchronized Dynamic Catalan Subtitles */}
        {showSubtitles && activeSubtitle && (
          <div className="absolute inset-x-4 bottom-16 sm:bottom-18 z-10 flex justify-center pointer-events-none">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeScene.id}-${activeSubtitle.startSec}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.25 }}
                className="px-4 py-2 rounded-lg bg-black/80 backdrop-blur-sm text-white text-xs sm:text-sm font-medium text-center max-w-2xl leading-snug border border-white/15"
              >
                {activeSubtitle.text}
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* Bottom Interactive Controls & Clickable Timeline Bar */}
        <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/95 via-black/80 to-transparent px-4 pt-6 pb-3 space-y-2">
          {/* Interactive Progress Bar with Scene Ticks */}
          <div
            ref={progressBarRef}
            onClick={handleTimelineClick}
            role="slider"
            aria-label="Barra de temps interactiva"
            aria-valuemin={0}
            aria-valuemax={video.totalSeconds}
            aria-valuenow={Math.floor(currentTime)}
            tabIndex={0}
            className="relative w-full h-2.5 bg-white/25 rounded-full cursor-pointer group overflow-hidden"
          >
            {/* Filled Progress */}
            <div
              className="h-full bg-[#74A57F] transition-all duration-150 rounded-full"
              style={{ width: `${progressPercentage}%` }}
            />

            {/* Scene Boundary Markers */}
            {video.scenes.slice(1).map((scene) => {
              const leftPct = (scene.startSec / video.totalSeconds) * 100;
              return (
                <span
                  key={scene.id}
                  style={{ left: `${leftPct}%` }}
                  className="absolute top-0 bottom-0 w-0.5 bg-black/70 pointer-events-none"
                  title={scene.title}
                />
              );
            })}
          </div>

          {/* Controls Row */}
          <div className="flex items-center justify-between gap-3 text-white">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#074F57] hover:bg-[#05383E] text-white text-xs font-bold transition-colors cursor-pointer"
                aria-label={isPlaying ? 'Pausar vídeo' : 'Reproduir vídeo'}
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Pausa</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>Reproduir</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleRestart}
                className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                title="Reiniciar vídeo"
                aria-label="Reiniciar vídeo"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <span className="text-xs font-semibold tabular-nums text-white/90 ml-1">
                {formatTime(currentTime)} / {formatTime(video.totalSeconds)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowSubtitles((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer border ${
                showSubtitles
                  ? 'bg-white text-slate-900 border-white'
                  : 'bg-white/10 text-white/80 border-white/25 hover:bg-white/20'
              }`}
              aria-pressed={showSubtitles}
            >
              <Captions className="w-3.5 h-3.5" />
              <span>Subtítols</span>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Scene Selector Bar */}
      <div className="px-6 py-4 bg-slate-50 border-b border-slate-200">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
          Escenes del vídeo (fes clic per saltar):
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {video.scenes.map((scene, idx) => {
            const isCurrent = idx === activeSceneIndex;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => handleSelectScene(scene.startSec)}
                className={`text-left px-3 py-2 rounded-xl border text-xs transition-all cursor-pointer flex items-center justify-between gap-2 ${
                  isCurrent
                    ? 'bg-[#074F57] text-white border-[#074F57] font-bold shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-[#074F57]/50 hover:bg-slate-100'
                }`}
              >
                <span className="truncate">{scene.title}</span>
                <span
                  className={`text-[11px] tabular-nums shrink-0 ${
                    isCurrent ? 'text-[#74A57F]' : 'text-slate-500'
                  }`}
                >
                  {scene.timeRangeLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Collapsible Summary Below Video */}
      <div className="p-6 space-y-3">
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {video.summary}
        </p>

        <div>
          <button
            type="button"
            onClick={() => setIsSummaryOpen((prev) => !prev)}
            aria-expanded={isSummaryOpen}
            className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold transition-colors flex items-center justify-between cursor-pointer"
          >
            <span>
              {isSummaryOpen
                ? 'Amagar resum complet de les escenes'
                : 'Veure resum desplegable sota el vídeo'}
            </span>
            {isSummaryOpen ? (
              <ChevronUp className="w-4 h-4 text-[#074F57]" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#074F57]" />
            )}
          </button>

          {isSummaryOpen && (
            <div className="mt-3 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              {video.scenes.map((scene) => (
                <div key={scene.id} className="pb-3 last:pb-0 border-b last:border-b-0 border-slate-200">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <button
                      type="button"
                      onClick={() => handleSelectScene(scene.startSec)}
                      className="text-xs font-bold text-[#074F57] hover:underline text-left cursor-pointer"
                    >
                      {scene.title}
                    </button>
                    <span className="text-[11px] font-semibold text-slate-500 tabular-nums shrink-0">
                      {scene.timeRangeLabel}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 font-medium">
                    {scene.onScreenHeadline}
                  </p>
                  <ul className="mt-1 space-y-0.5 text-xs text-slate-600">
                    {scene.onScreenPoints.map((pt, i) => (
                      <li key={i}>· {pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
