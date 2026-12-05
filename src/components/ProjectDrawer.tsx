import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Brain,
  CheckCircle2,
  Compass,
  Copy,
  Cpu,
  Download,
  FilePlus2,
  GitMerge,
  MonitorDown,
  Pencil,
  Search,
  Sparkles,
  Trash2,
  Upload,
  WifiOff,
  X,
} from 'lucide-react';
import { PwaInstallState } from '../hooks/usePwaInstall';
import { MODE_LIST, getModeDefinition } from '../modes/modes';
import { STARTER_TEMPLATES } from '../templates/starters';
import { PALETTES } from '../themes/palettes';
import { DiagramMode, ProjectMeta } from '../types/diagram';
import { BrandLogo } from './BrandLogo';

const MODE_ICONS: Record<DiagramMode, React.ComponentType<{ className?: string }>> = {
  concepts: Brain,
  pipelines: GitMerge,
  'cs-engineer': Cpu,
  spatial: Compass,
};

interface ProjectDrawerProps {
  open: boolean;
  activeProjectId: string;
  defaultMode: DiagramMode;
  savedProjects: ProjectMeta[];
  isDark: boolean;
  pwa?: PwaInstallState;
  onClose: () => void;
  onNewProject: (mode?: DiagramMode) => void;
  onOpenProject: (id: string) => void;
  onOpenTemplate: (templateId: string) => void;
  onRenameProject: (id: string, name: string) => void;
  onDuplicateProject: (id: string) => void;
  onDeleteProject: (id: string) => void;
  onExportSingleJson: (id: string, name: string) => void;
  onExportAllBackup: () => void;
  onImportJsonFile: (rawJson: string) => void;
}

function formatShortDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

export const ProjectDrawer: React.FC<ProjectDrawerProps> = ({
  open,
  activeProjectId,
  defaultMode,
  savedProjects,
  isDark,
  pwa,
  onClose,
  onNewProject,
  onOpenProject,
  onOpenTemplate,
  onRenameProject,
  onDuplicateProject,
  onDeleteProject,
  onExportSingleJson,
  onExportAllBackup,
  onImportJsonFile,
}) => {
  const [query, setQuery] = useState('');
  const [selectedNewMode, setSelectedNewMode] = useState<DiagramMode>(defaultMode);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameDraft, setRenameDraft] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setSelectedNewMode(defaultMode);
    }
  }, [defaultMode, open]);

  const sortedTemplates = useMemo(() => {
    return [...STARTER_TEMPLATES].sort((a, b) => {
      if (a.mode === selectedNewMode && b.mode !== selectedNewMode) return -1;
      if (b.mode === selectedNewMode && a.mode !== selectedNewMode) return 1;
      return 0;
    });
  }, [selectedNewMode]);

  if (!open) return null;

  const filtered = savedProjects.filter((p) =>
    p.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const surfaceCls = isDark
    ? 'bg-slate-900 border-slate-800 text-slate-100'
    : 'bg-white border-slate-200 text-slate-900';
  const cardCls = isDark
    ? 'bg-slate-800/70 border-slate-700 hover:border-slate-600'
    : 'bg-slate-50/90 border-slate-200 hover:border-slate-300';

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    onImportJsonFile(text);
    e.target.value = '';
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      <div
        className="fixed inset-0 bg-slate-950/45 backdrop-blur-[1px]"
        onClick={onClose}
      />

      <div
        className={`relative z-10 w-full max-w-md h-full border-r shadow-2xl flex flex-col ${surfaceCls}`}
      >
        <div className="px-4 py-3 border-b border-slate-300/20 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <BrandLogo className="w-7 h-7 shrink-0" />
            <div>
              <h2 className="text-sm font-bold">ArchDoddle Projects</h2>
              <p className="text-[11px] opacity-65">
                100% local browser storage · Switch, template, import or backup
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-500/15 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3 flex flex-col gap-2.5 border-b border-slate-300/20">
          <div>
            <div className="text-[10.5px] font-bold uppercase tracking-wider opacity-60 mb-1.5">
              Choose Mode for New Project
            </div>
            <div className="grid grid-cols-2 gap-1.5 mb-2">
              {MODE_LIST.map((m) => {
                const Icon = MODE_ICONS[m.id];
                const selected = m.id === selectedNewMode;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedNewMode(m.id)}
                    title={m.tagline}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-left text-[11px] font-semibold transition cursor-pointer ${
                      selected
                        ? 'border-sky-500 bg-sky-500/15 text-sky-500'
                        : cardCls
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{m.label}</span>
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => {
                onNewProject(selectedNewMode);
                onClose();
              }}
              className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold shadow-sm cursor-pointer"
            >
              <FilePlus2 className="w-4 h-4" /> New {getModeDefinition(selectedNewMode).label} Project
            </button>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 opacity-50" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter saved projects…"
              className={`w-full pl-8 pr-3 py-1.5 rounded-lg border text-xs outline-none ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-slate-100 focus:border-sky-500'
                  : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-sky-500'
              }`}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto thin-scroll p-3 flex flex-col gap-4">
          {/* Saved Projects List */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider opacity-60 mb-2">
              Saved in Local Storage ({savedProjects.length})
            </div>
            {filtered.length === 0 ? (
              <div className="text-xs opacity-60 py-4 text-center border border-dashed rounded-xl border-slate-400/30">
                {savedProjects.length === 0
                  ? 'No saved diagrams yet. Draw on the blank canvas to auto-save, or pick a template below.'
                  : 'No matching projects.'}
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {filtered.map((proj) => {
                  const isActive = proj.id === activeProjectId;
                  const pal = PALETTES[proj.themeId] ?? PALETTES['executive-slate'];
                  const isRenaming = renamingId === proj.id;
                  const isConfirmingDel = confirmDeleteId === proj.id;

                  return (
                    <div
                      key={proj.id}
                      className={`rounded-xl border p-2.5 transition ${
                        isActive
                          ? 'border-sky-500 bg-sky-500/10'
                          : cardCls
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div
                          className="min-w-0 flex-1 cursor-pointer"
                          onClick={() => {
                            if (!isRenaming) {
                              onOpenProject(proj.id);
                              onClose();
                            }
                          }}
                        >
                          <div className="flex items-center gap-1.5">
                            <span
                              className="w-2.5 h-2.5 rounded-full border shrink-0"
                              style={{
                                backgroundColor: pal.canvasBg,
                                borderColor: pal.tokens.primary.stroke,
                              }}
                            />
                            {isRenaming ? (
                              <input
                                autoFocus
                                value={renameDraft}
                                onClick={(e) => e.stopPropagation()}
                                onChange={(e) => setRenameDraft(e.target.value)}
                                onBlur={() => {
                                  if (renameDraft.trim()) {
                                    onRenameProject(proj.id, renameDraft);
                                  }
                                  setRenamingId(null);
                                }}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') {
                                    if (renameDraft.trim()) {
                                      onRenameProject(proj.id, renameDraft);
                                    }
                                    setRenamingId(null);
                                  }
                                  if (e.key === 'Escape') setRenamingId(null);
                                }}
                                className={`px-1.5 py-0.5 rounded border text-xs font-semibold w-full outline-none ${
                                  isDark
                                    ? 'bg-slate-900 border-sky-500 text-white'
                                    : 'bg-white border-sky-500 text-slate-900'
                                }`}
                              />
                            ) : (
                              <span className="text-xs font-semibold truncate">
                                {proj.name}
                              </span>
                            )}
                            {isActive && (
                              <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-sky-600 text-white shrink-0">
                                ACTIVE
                              </span>
                            )}
                            <span
                              className={`px-1.5 py-0.5 rounded text-[9px] font-semibold shrink-0 ${
                                isDark
                                  ? 'bg-slate-700 text-slate-300'
                                  : 'bg-slate-200 text-slate-700'
                              }`}
                            >
                              {getModeDefinition(proj.mode).shortLabel}
                            </span>
                          </div>
                          <div className="text-[10.5px] opacity-65 mt-1">
                            {proj.elementCount} items · {proj.noteCount} notes ·{' '}
                            {formatShortDate(proj.updatedAt)}
                          </div>
                        </div>

                        <div className="flex items-center gap-0.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              setRenamingId(proj.id);
                              setRenameDraft(proj.name);
                            }}
                            title="Rename"
                            className="p-1.5 rounded-lg hover:bg-slate-500/15 cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDuplicateProject(proj.id)}
                            title="Duplicate"
                            className="p-1.5 rounded-lg hover:bg-slate-500/15 cursor-pointer"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onExportSingleJson(proj.id, proj.name)}
                            title="Export .archdoddle.json"
                            className="p-1.5 rounded-lg hover:bg-slate-500/15 cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setConfirmDeleteId(isConfirmingDel ? null : proj.id)
                            }
                            title="Delete"
                            className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/15 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {isConfirmingDel && (
                        <div className="mt-2 pt-2 border-t border-rose-500/20 flex items-center justify-between text-[11px]">
                          <span className="text-rose-500 font-medium">Delete permanently?</span>
                          <div className="flex gap-1.5">
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2 py-0.5 rounded bg-slate-500/15 cursor-pointer"
                            >
                              Cancel
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteProject(proj.id);
                                setConfirmDeleteId(null);
                              }}
                              className="px-2 py-0.5 rounded bg-rose-600 text-white font-semibold cursor-pointer"
                            >
                              Confirm
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Starter Consulting Templates */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider opacity-60 mb-2 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-sky-500" /> Consulting Starter Templates
            </div>
            <div className="flex flex-col gap-2">
              {sortedTemplates.map((tpl) => {
                const tplMode = getModeDefinition(tpl.mode);
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => {
                      onOpenTemplate(tpl.id);
                      onClose();
                    }}
                    className={`w-full text-left p-2.5 rounded-xl border transition cursor-pointer ${cardCls}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold">{tpl.name}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded text-[9.5px] font-semibold shrink-0 ${
                          tpl.mode === selectedNewMode
                            ? 'bg-sky-500/20 text-sky-500'
                            : isDark
                              ? 'bg-slate-700 text-slate-300'
                              : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {tplMode.shortLabel}
                      </span>
                    </div>
                    <div className="text-[11px] opacity-65 mt-0.5">{tpl.subtitle}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Local App (PWA) Status & Install Card */}
        {pwa && (
          <div className="px-3 pt-2.5 pb-2 border-t border-slate-300/20">
            <div className={`rounded-xl border p-2.5 flex flex-col gap-2 ${cardCls}`}>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold flex items-center gap-1.5">
                  <MonitorDown className="w-3.5 h-3.5 text-sky-500" />
                  Local App (PWA)
                </span>
                <span
                  className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${
                    pwa.isOfflineReady
                      ? isDark
                        ? 'bg-emerald-950/70 text-emerald-300'
                        : 'bg-emerald-50 text-emerald-700'
                      : isDark
                        ? 'bg-slate-700 text-slate-300'
                        : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {pwa.isOfflineReady ? (
                    <>
                      <CheckCircle2 className="w-3 h-3" /> Offline Ready
                    </>
                  ) : (
                    <>
                      <WifiOff className="w-3 h-3" /> Local Storage
                    </>
                  )}
                </span>
              </div>

              {pwa.isInstalled ? (
                <div className="text-[11px] text-emerald-500 font-medium flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  Installed locally as a standalone desktop/mobile app.
                </div>
              ) : pwa.canPromptInstall ? (
                <button
                  type="button"
                  onClick={() => void pwa.promptInstall()}
                  className="w-full flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer"
                >
                  <MonitorDown className="w-3.5 h-3.5" /> Install ArchDoddle Locally
                </button>
              ) : (
                <p className="text-[10.5px] opacity-70 leading-snug">
                  {pwa.isIos
                    ? 'In Safari, tap Share → "Add to Home Screen" to install offline.'
                    : 'Use your browser address bar Install icon (or browser menu → Install ArchDoddle) for an offline desktop shortcut.'}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Import / Backup Footer */}
        <div className="p-3 border-t border-slate-300/20 grid grid-cols-2 gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,.archdoddle.json"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border text-xs font-medium cursor-pointer ${cardCls}`}
          >
            <Upload className="w-3.5 h-3.5" /> Import JSON
          </button>
          <button
            type="button"
            onClick={onExportAllBackup}
            className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border text-xs font-medium cursor-pointer ${cardCls}`}
          >
            <Download className="w-3.5 h-3.5" /> Backup All
          </button>
        </div>
      </div>
    </div>
  );
};
