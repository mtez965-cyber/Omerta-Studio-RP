import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Maximize,
  Minimize,
  Volume2,
  VolumeX,
  FileText,
  Captions,
} from 'lucide-react';
import {
  CostItem,
  DEFAULT_COSTS,
  PRESENTER_SCENES,
  STORE_SHOWCASES,
  StoreShowcase,
  TOTAL_DURATION_SEC,
  formatTimecode,
} from './data/presentationData';
import { BrandMark } from './components/BrandMark';
import { LightboxModal } from './components/LightboxModal';
import { ScriptPanel } from './components/ScriptPanel';
import { IntroScene } from './components/scenes/IntroScene';
import { ConceptScene } from './components/scenes/ConceptScene';
import { ArchitectureScene } from './components/scenes/ArchitectureScene';
import { ChargesScene } from './components/scenes/ChargesScene';
import { StoreShowcaseScene } from './components/scenes/StoreShowcaseScene';
import { SubscriptionScene } from './components/scenes/SubscriptionScene';
import { OutroScene } from './components/scenes/OutroScene';

const STORAGE_LOGO_KEY = 'omerta_studio_rp_logo';
const STORAGE_COSTS_KEY = 'omerta_studio_rp_costs';

function loadSavedLogo(): string | null {
  try {
    return localStorage.getItem(STORAGE_LOGO_KEY);
  } catch {
    return null;
  }
}

function loadSavedCosts(): CostItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_COSTS_KEY);
    if (!raw) return DEFAULT_COSTS;
    const parsed = JSON.parse(raw) as Record<string, number>;
    return DEFAULT_COSTS.map((item) => ({
      ...item,
      monthlyEur:
        typeof parsed[item.id] === 'number' && parsed[item.id] >= 0
          ? parsed[item.id]
          : item.monthlyEur,
    }));
  } catch {
    return DEFAULT_COSTS;
  }
}

export default function App() {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [sceneElapsedSec, setSceneElapsedSec] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isScriptOpen, setIsScriptOpen] = useState(false);
  const [showCaptions, setShowCaptions] = useState(true);
  const [speechEnabled, setSpeechEnabled] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<StoreShowcase | null>(null);
  const [customLogoUrl, setCustomLogoUrl] = useState<string | null>(() => loadSavedLogo());
  const [costs, setCosts] = useState<CostItem[]>(() => loadSavedCosts());

  const rootRef = useRef<HTMLDivElement | null>(null);
  const activeScene = PRESENTER_SCENES[sceneIndex];

  const totalMonthlyCharges = useMemo(
    () => costs.reduce((sum, item) => sum + item.monthlyEur, 0),
    [costs]
  );

  // Elapsed global timecode across all scenes
  const globalElapsedSec = useMemo(() => {
    let elapsed = 0;
    for (let i = 0; i < sceneIndex; i += 1) {
      elapsed += PRESENTER_SCENES[i].durationSec;
    }
    return elapsed + Math.min(sceneElapsedSec, activeScene.durationSec);
  }, [sceneIndex, sceneElapsedSec, activeScene.durationSec]);

  const stopSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const speakScene = useCallback((text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'fr-FR';
    utterance.rate = 0.98;
    const voices = window.speechSynthesis.getVoices();
    const frVoice = voices.find((v) => v.lang.toLowerCase().startsWith('fr'));
    if (frVoice) utterance.voice = frVoice;
    window.speechSynthesis.speak(utterance);
  }, []);

  // Auto-advance timer when playing
  useEffect(() => {
    if (!isPlaying || lightboxItem) return;
    const tickMs = 100;
    const timer = window.setInterval(() => {
      setSceneElapsedSec((prev) => {
        const next = prev + tickMs / 1000;
        if (next >= activeScene.durationSec) {
          if (sceneIndex < PRESENTER_SCENES.length - 1) {
            setSceneIndex((idx) => idx + 1);
            return 0;
          }
          setIsPlaying(false);
          return activeScene.durationSec;
        }
        return next;
      });
    }, tickMs);

    return () => window.clearInterval(timer);
  }, [isPlaying, sceneIndex, activeScene.durationSec, lightboxItem]);

  // Synchronize French voice narration with playback & scene changes
  useEffect(() => {
    if (!isPlaying || !speechEnabled || lightboxItem) {
      stopSpeech();
      return;
    }
    speakScene(activeScene.narrationFr);
    return () => stopSpeech();
  }, [isPlaying, speechEnabled, sceneIndex, activeScene.narrationFr, lightboxItem, speakScene, stopSpeech]);

  // Fullscreen listener
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const goToScene = useCallback((nextIndex: number) => {
    const bounded = Math.max(0, Math.min(PRESENTER_SCENES.length - 1, nextIndex));
    setSceneIndex(bounded);
    setSceneElapsedSec(0);
  }, []);

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      if (!prev && sceneIndex === PRESENTER_SCENES.length - 1 && sceneElapsedSec >= activeScene.durationSec - 0.2) {
        setSceneIndex(0);
        setSceneElapsedSec(0);
      }
      return !prev;
    });
  }, [sceneIndex, sceneElapsedSec, activeScene.durationSec]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement && rootRef.current) {
        await rootRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial inside restricted iframes
    }
  }, []);

  // Keyboard shortcuts for effortless screen recording
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isFormField =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT');
      if (isFormField || lightboxItem) return;

      if (event.code === 'Space') {
        event.preventDefault();
        togglePlay();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goToScene(sceneIndex + 1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goToScene(sceneIndex - 1);
      } else if (event.key.toLowerCase() === 's') {
        setIsScriptOpen((prev) => !prev);
      } else if (event.key.toLowerCase() === 'c') {
        setShowCaptions((prev) => !prev);
      } else if (event.key.toLowerCase() === 'f') {
        void toggleFullscreen();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goToScene, sceneIndex, toggleFullscreen, togglePlay, lightboxItem]);

  const handleUploadLogo = useCallback((dataUrl: string) => {
    setCustomLogoUrl(dataUrl);
    try {
      localStorage.setItem(STORAGE_LOGO_KEY, dataUrl);
    } catch {
      // Ignore quota errors on large images
    }
  }, []);

  const handleRemoveLogo = useCallback(() => {
    setCustomLogoUrl(null);
    try {
      localStorage.removeItem(STORAGE_LOGO_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleCostChange = useCallback((id: string, value: number) => {
    setCosts((prev) => {
      const next = prev.map((item) =>
        item.id === id ? { ...item, monthlyEur: value } : item
      );
      try {
        const map: Record<string, number> = {};
        next.forEach((entry) => {
          map[entry.id] = entry.monthlyEur;
        });
        localStorage.setItem(STORAGE_COSTS_KEY, JSON.stringify(map));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const handleResetCosts = useCallback(() => {
    setCosts(DEFAULT_COSTS);
    try {
      localStorage.removeItem(STORAGE_COSTS_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleSelectStoreCategory = useCallback((storeId: StoreShowcase['id']) => {
    const targetIdx = PRESENTER_SCENES.findIndex((scene) => scene.id === storeId);
    if (targetIdx !== -1) {
      goToScene(targetIdx);
    }
  }, [goToScene]);

  const navTargets = [
    { label: 'Concept', targetIndex: 1, matchIds: ['concept', 'architecture'] },
    { label: 'Charges', targetIndex: 3, matchIds: ['charges'] },
    {
      label: 'Boutique',
      targetIndex: 4,
      matchIds: ['store-cars', 'store-houses', 'store-businesses', 'store-scripts'],
    },
    { label: 'Abonnement', targetIndex: 8, matchIds: ['subscription', 'outro'] },
  ];

  const activeShowcase = STORE_SHOWCASES.find((item) => item.id === activeScene.id);

  return (
    <div
      ref={rootRef}
      className="flex min-h-screen flex-col bg-[#09090d] text-[#f4f4f7]"
    >
      {/* Top Bar Contract: 3 clean zones separated by gap-8 */}
      <header className="sticky top-0 z-30 flex items-center justify-between gap-8 border-b border-[#1d1d27] bg-[#09090d]/95 px-5 py-3.5 backdrop-blur-md lg:px-10">
        <button
          type="button"
          onClick={() => goToScene(0)}
          className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6] rounded-md"
        >
          <BrandMark customLogoUrl={customLogoUrl} size="sm" />
        </button>

        <nav
          aria-label="Navigation des chapitres"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {navTargets.map((item) => {
            const isActive = item.matchIds.includes(activeScene.id);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => goToScene(item.targetIndex)}
                className={`relative pb-1 transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-white' : 'text-[#a1a1aa] hover:text-white'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#8b5cf6] transition-opacity ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={togglePlay}
          className="inline-flex items-center gap-2 rounded-lg bg-[#7c3aed] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#6d28d9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a78bfa] whitespace-nowrap shrink-0"
        >
          {isPlaying ? (
            <>
              <Pause className="h-3.5 w-3.5 fill-current" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Lire la vidéo</span>
            </>
          )}
        </button>
      </header>

      {/* Main cinematic presentation stage */}
      <main className="relative flex flex-1 flex-col justify-center px-5 py-7 lg:px-10 lg:py-9">
        <div
          key={activeScene.id}
          className="mx-auto flex w-full max-w-[1340px] flex-1 flex-col justify-center"
        >
          {activeScene.id === 'intro' && (
            <IntroScene
              customLogoUrl={customLogoUrl}
              onStartVideo={() => {
                goToScene(1);
                setIsPlaying(true);
              }}
              onOpenScript={() => setIsScriptOpen(true)}
              onUploadLogo={handleUploadLogo}
              totalDurationLabel={formatTimecode(TOTAL_DURATION_SEC)}
            />
          )}

          {activeScene.id === 'concept' && <ConceptScene />}

          {activeScene.id === 'architecture' && <ArchitectureScene />}

          {activeScene.id === 'charges' && (
            <ChargesScene
              costs={costs}
              onChangeCost={handleCostChange}
              onResetCosts={handleResetCosts}
            />
          )}

          {activeShowcase && (
            <StoreShowcaseScene
              showcase={activeShowcase}
              isPlaying={isPlaying}
              onSelectCategory={handleSelectStoreCategory}
              onInspectImage={(item) => {
                setIsPlaying(false);
                setLightboxItem(item);
              }}
            />
          )}

          {activeScene.id === 'subscription' && (
            <SubscriptionScene totalMonthlyCharges={totalMonthlyCharges} />
          )}

          {activeScene.id === 'outro' && (
            <OutroScene
              customLogoUrl={customLogoUrl}
              totalMonthlyCharges={totalMonthlyCharges}
              onReplay={() => {
                goToScene(0);
                setIsPlaying(true);
              }}
              onToggleFullscreen={() => void toggleFullscreen()}
            />
          )}
        </div>

        {/* Synchronized bottom caption subtitle bar */}
        {showCaptions && activeScene.id !== 'intro' && activeScene.id !== 'outro' && (
          <div className="mx-auto mt-6 w-full max-w-4xl">
            <p
              key={`sub-${activeScene.id}`}
              className="animate-subtitle rounded-lg border border-[#242432] bg-[#101018]/92 px-4 py-2.5 text-center text-sm leading-relaxed text-[#e4e4e7]"
            >
              {activeScene.subtitleFr}
            </p>
          </div>
        )}
      </main>

      {/* Bottom Video Timeline & Presenter Controls */}
      <footer className="sticky bottom-0 z-20 border-t border-[#1d1d27] bg-[#0b0b11]/95 px-5 py-3 backdrop-blur-md lg:px-10">
        <div className="mx-auto flex w-full max-w-[1340px] flex-col gap-2.5">
          {/* Segmented clickable chapter progress bar */}
          <div
            className="grid gap-1"
            style={{
              gridTemplateColumns: PRESENTER_SCENES.map((s) => `${s.durationSec}fr`).join(' '),
            }}
            aria-label="Progression des chapitres"
          >
            {PRESENTER_SCENES.map((scene, index) => {
              const fillRatio =
                index < sceneIndex
                  ? 1
                  : index === sceneIndex
                    ? Math.min(1, sceneElapsedSec / scene.durationSec)
                    : 0;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => goToScene(index)}
                  title={`${index + 1}. ${scene.shortLabel}`}
                  aria-label={`Aller à la scène ${index + 1} : ${scene.shortLabel}`}
                  className="group py-1 focus-visible:outline-none"
                >
                  <span className="block h-1.5 w-full overflow-hidden rounded-full bg-[#242432] transition-colors group-hover:bg-[#343448]">
                    <span
                      style={{ transform: `scaleX(${fillRatio})`, transformOrigin: 'left' }}
                      className="block h-full w-full bg-[#8b5cf6] transition-transform duration-100 ease-linear"
                    />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Controls row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goToScene(sceneIndex - 1)}
                disabled={sceneIndex === 0}
                aria-label="Scène précédente"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#262633] bg-[#14141c] text-[#e4e4e7] transition-colors hover:border-[#8b5cf6] disabled:opacity-40 disabled:hover:border-[#262633]"
              >
                <SkipBack className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Mettre en pause' : 'Lancer la lecture'}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#7c3aed] text-white transition-colors hover:bg-[#6d28d9]"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4 fill-current" />
                ) : (
                  <Play className="h-4 w-4 fill-current" />
                )}
              </button>

              <button
                type="button"
                onClick={() => goToScene(sceneIndex + 1)}
                disabled={sceneIndex === PRESENTER_SCENES.length - 1}
                aria-label="Scène suivante"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#262633] bg-[#14141c] text-[#e4e4e7] transition-colors hover:border-[#8b5cf6] disabled:opacity-40 disabled:hover:border-[#262633]"
              >
                <SkipForward className="h-4 w-4" />
              </button>

              <div className="ml-2 flex items-center gap-2 text-xs">
                <span className="font-mono text-[#e4e4e7] tabular-nums whitespace-nowrap">
                  {formatTimecode(globalElapsedSec)} / {formatTimecode(TOTAL_DURATION_SEC)}
                </span>
                <span className="hidden sm:inline text-[#6b7280]" aria-hidden="true">
                  ·
                </span>
                <span className="hidden sm:inline text-[#a1a1aa] whitespace-nowrap">
                  {String(sceneIndex + 1).padStart(2, '0')}/{PRESENTER_SCENES.length}{' '}
                  {activeScene.shortLabel}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSpeechEnabled((prev) => !prev)}
                aria-label="Activer ou couper la voix off française"
                className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  speechEnabled
                    ? 'border-[#8b5cf6] bg-[#7c3aed]/20 text-[#ddd6fe]'
                    : 'border-[#262633] bg-[#14141c] text-[#b4b4bf] hover:text-white'
                }`}
              >
                {speechEnabled ? (
                  <Volume2 className="h-3.5 w-3.5" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5" />
                )}
                <span className="hidden sm:inline">Audio FR</span>
              </button>

              <button
                type="button"
                onClick={() => setShowCaptions((prev) => !prev)}
                aria-label="Afficher ou masquer les sous-titres"
                className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  showCaptions
                    ? 'border-[#8b5cf6] bg-[#7c3aed]/20 text-[#ddd6fe]'
                    : 'border-[#262633] bg-[#14141c] text-[#b4b4bf] hover:text-white'
                }`}
              >
                <Captions className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Sous-titres</span>
              </button>

              <button
                type="button"
                onClick={() => setIsScriptOpen((prev) => !prev)}
                aria-label="Ouvrir le script de narration et le logo"
                className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isScriptOpen
                    ? 'border-[#8b5cf6] bg-[#7c3aed]/20 text-[#ddd6fe]'
                    : 'border-[#262633] bg-[#14141c] text-[#b4b4bf] hover:text-white'
                }`}
              >
                <FileText className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Script & Logo</span>
              </button>

              <button
                type="button"
                onClick={() => void toggleFullscreen()}
                aria-label={isFullscreen ? 'Quitter le plein écran' : 'Passer en plein écran'}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#262633] bg-[#14141c] text-[#b4b4bf] transition-colors hover:border-[#8b5cf6] hover:text-white"
              >
                {isFullscreen ? (
                  <Minimize className="h-4 w-4" />
                ) : (
                  <Maximize className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Narration teleprompter & custom logo uploader */}
      <ScriptPanel
        isOpen={isScriptOpen}
        onClose={() => setIsScriptOpen(false)}
        currentSceneIndex={sceneIndex}
        onSelectScene={goToScene}
        speechEnabled={speechEnabled}
        onToggleSpeech={() => setSpeechEnabled((prev) => !prev)}
        customLogoUrl={customLogoUrl}
        onUploadLogo={handleUploadLogo}
        onRemoveLogo={handleRemoveLogo}
      />

      {/* Full-resolution lightbox for the 4 store screenshots */}
      <LightboxModal
        isOpen={Boolean(lightboxItem)}
        onClose={() => setLightboxItem(null)}
        src={lightboxItem?.imagePath ?? ''}
        alt={lightboxItem?.imageAlt ?? ''}
        title={lightboxItem?.title ?? ''}
        caption={
          lightboxItem
            ? `${lightboxItem.catalogCount} · ${lightboxItem.priceRange}`
            : ''
        }
      />
    </div>
  );
}
