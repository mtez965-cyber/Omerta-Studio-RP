import React, { useRef, useState } from 'react';
import { Upload, Volume2, VolumeX, X, Trash2 } from 'lucide-react';
import { SceneMeta, PRESENTER_SCENES, formatTimecode } from '../data/presentationData';

interface ScriptPanelProps {
  isOpen: boolean;
  onClose: () => void;
  currentSceneIndex: number;
  onSelectScene: (index: number) => void;
  speechEnabled: boolean;
  onToggleSpeech: () => void;
  customLogoUrl: string | null;
  onUploadLogo: (dataUrl: string) => void;
  onRemoveLogo: () => void;
}

export const ScriptPanel: React.FC<ScriptPanelProps> = ({
  isOpen,
  onClose,
  currentSceneIndex,
  onSelectScene,
  speechEnabled,
  onToggleSpeech,
  customLogoUrl,
  onUploadLogo,
  onRemoveLogo,
}) => {
  const [language, setLanguage] = useState<'fr' | 'derja'>('fr');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!isOpen) return null;

  const activeScene: SceneMeta = PRESENTER_SCENES[currentSceneIndex];

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadLogo(reader.result);
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  let runningStart = 0;
  const starts = PRESENTER_SCENES.map((s) => {
    const current = runningStart;
    runningStart += s.durationSec;
    return current;
  });

  return (
    <aside
      aria-label="Guide de narration et réglages"
      className="fixed inset-y-0 right-0 z-40 flex w-full max-w-md flex-col border-l border-[#262633] bg-[#0e0e14]/98 backdrop-blur-md"
    >
      <div className="flex items-center justify-between border-b border-[#262633] px-5 py-4">
        <div>
          <h2 className="font-display text-base font-semibold text-white">
            Script de présentation
          </h2>
          <p className="text-xs text-[#a1a1aa]">
            Pour enregistrer la vidéo destinée à Madame Soumaya
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer le panneau script"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#262633] bg-[#181822] text-[#e4e4e7] transition-colors hover:border-[#8b5cf6] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
        {/* Logo upload block for the user's future logo */}
        <section className="rounded-xl border border-[#262633] bg-[#14141c] p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-white">Logo OMERTA STUDIO RP</h3>
              <p className="mt-0.5 text-xs text-[#a1a1aa]">
                Importez votre logo (PNG, SVG ou JPG) pour le placer dans toute la vidéo.
              </p>
            </div>
            {customLogoUrl && (
              <button
                type="button"
                onClick={onRemoveLogo}
                aria-label="Supprimer le logo importé"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#262633] text-[#a1a1aa] transition-colors hover:border-red-500/60 hover:text-red-300"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#343448] bg-[#1b1b26] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#8b5cf6] hover:bg-[#232333] whitespace-nowrap"
          >
            <Upload className="h-4 w-4 text-[#a78bfa]" />
            <span>{customLogoUrl ? 'Remplacer le logo' : 'Importer votre logo'}</span>
          </button>
        </section>

        {/* Active scene narration */}
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-1 rounded-lg bg-[#181822] p-1 border border-[#262633]">
              <button
                type="button"
                onClick={() => setLanguage('fr')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  language === 'fr'
                    ? 'bg-[#7c3aed] text-white'
                    : 'text-[#a1a1aa] hover:text-white'
                }`}
              >
                Français
              </button>
              <button
                type="button"
                onClick={() => setLanguage('derja')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  language === 'derja'
                    ? 'bg-[#7c3aed] text-white'
                    : 'text-[#a1a1aa] hover:text-white'
                }`}
              >
                Derja tunisien
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleSpeech}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                speechEnabled
                  ? 'border-[#8b5cf6] bg-[#7c3aed]/20 text-[#ddd6fe]'
                  : 'border-[#262633] bg-[#181822] text-[#a1a1aa] hover:text-white'
              }`}
            >
              {speechEnabled ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              <span>{speechEnabled ? 'Voix FR active' : 'Voix FR'}</span>
            </button>
          </div>

          <div className="rounded-xl border border-[#262633] bg-[#14141c] p-4">
            <p className="text-xs text-[#a1a1aa] tabular-nums">
              Scène {currentSceneIndex + 1} sur {PRESENTER_SCENES.length} · {activeScene.chapter} ·{' '}
              {formatTimecode(starts[currentSceneIndex])}
            </p>
            <h3 className="mt-1 font-display text-base font-semibold text-white">
              {activeScene.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#e4e4e7]">
              {language === 'fr' ? activeScene.narrationFr : activeScene.narrationDerja}
            </p>
          </div>
        </section>

        {/* Scene jump list */}
        <section className="space-y-2">
          <h3 className="text-xs font-medium text-[#a1a1aa]">Chapitres de la vidéo</h3>
          <div className="divide-y divide-[#20202c] rounded-xl border border-[#262633] bg-[#121218]">
            {PRESENTER_SCENES.map((scene, index) => {
              const isActive = index === currentSceneIndex;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => onSelectScene(index)}
                  className={`flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors ${
                    isActive
                      ? 'bg-[#7c3aed]/15 text-white'
                      : 'text-[#b4b4bf] hover:bg-[#1a1a24] hover:text-white'
                  }`}
                >
                  <span className="min-w-0 truncate text-sm font-medium">
                    {String(index + 1).padStart(2, '0')}. {scene.shortLabel}
                  </span>
                  <span className="shrink-0 font-mono text-xs text-[#a1a1aa] tabular-nums">
                    {formatTimecode(starts[index])}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </aside>
  );
};
