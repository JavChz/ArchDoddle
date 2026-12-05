import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Download,
  LayoutGrid,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { getModeDefinition } from '../modes/modes';
import { PALETTES, SEMANTIC_COLOR_ORDER } from '../themes/palettes';
import {
  BorderStyle,
  CustomBoxPreset,
  DiagramMode,
  SemanticColor,
  ShapeElement,
  ThemeId,
} from '../types/diagram';

interface BoxLibraryPanelProps {
  open: boolean;
  mode: DiagramMode;
  boxes: CustomBoxPreset[];
  categories: string[];
  themeId: ThemeId;
  draftFromShape: ShapeElement | null;
  onClearDraftFromShape: () => void;
  onClose: () => void;
  onInsertPreset: (preset: CustomBoxPreset) => void;
  onAddBox: (input: Omit<CustomBoxPreset, 'id'>) => CustomBoxPreset;
  onUpdateBox: (id: string, patch: Partial<Omit<CustomBoxPreset, 'id'>>) => void;
  onDeleteBox: (id: string) => void;
  onResetDefaults: () => void;
  onExportBoxes: () => void;
  onImportBoxes: (rawJson: string) => void;
}

const SHAPE_OPTIONS: { value: CustomBoxPreset['shapeKind']; label: string }[] = [
  { value: 'service', label: 'Block / Card' },
  { value: 'database', label: 'Repository / Cylinder' },
  { value: 'queue', label: 'Flow / Stage' },
  { value: 'cloud', label: 'External / Context' },
  { value: 'actor', label: 'Stakeholder / Person' },
  { value: 'decision', label: 'Decision Gate' },
  { value: 'zone', label: 'Area / Zone / Room' },
];

interface FormDraft {
  name: string;
  category: string;
  shapeKind: CustomBoxPreset['shapeKind'];
  color: SemanticColor;
  borderStyle: BorderStyle;
  width: number;
  height: number;
  defaultLabel: string;
  defaultSublabel: string;
  defaultBadge: string;
}

function makeEmptyForm(defaultCategory: string): FormDraft {
  return {
    name: '',
    category: defaultCategory,
    shapeKind: 'service',
    color: 'primary',
    borderStyle: 'solid',
    width: 172,
    height: 86,
    defaultLabel: '',
    defaultSublabel: '',
    defaultBadge: '',
  };
}

export const BoxLibraryPanel: React.FC<BoxLibraryPanelProps> = ({
  open,
  mode,
  boxes,
  categories,
  themeId,
  draftFromShape,
  onClearDraftFromShape,
  onClose,
  onInsertPreset,
  onAddBox,
  onUpdateBox,
  onDeleteBox,
  onResetDefaults,
  onExportBoxes,
  onImportBoxes,
}) => {
  const modeDef = getModeDefinition(mode);
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormDraft>(() => makeEmptyForm(modeDef.defaultCustomBoxCategory));
  const fileInputRef = useRef<HTMLInputElement>(null);
  const lastModeRef = useRef<DiagramMode | null>(null);

  useEffect(() => {
    if (lastModeRef.current === mode) return;
    lastModeRef.current = mode;
    if (categories.includes(modeDef.defaultCustomBoxCategory)) {
      setActiveCategory(modeDef.defaultCustomBoxCategory);
    } else {
      setActiveCategory('All');
    }
  }, [categories, mode, modeDef.defaultCustomBoxCategory]);

  useEffect(() => {
    if (!draftFromShape) return;
    setEditingId(null);
    setForm({
      name: draftFromShape.label.trim() || 'Custom Box',
      category: modeDef.defaultCustomBoxCategory,
      shapeKind: draftFromShape.type === 'text' ? 'service' : draftFromShape.type,
      color: draftFromShape.color,
      borderStyle: draftFromShape.borderStyle,
      width: Math.round(draftFromShape.width),
      height: Math.round(draftFromShape.height),
      defaultLabel: draftFromShape.label,
      defaultSublabel: draftFromShape.sublabel ?? '',
      defaultBadge: draftFromShape.badge ?? '',
    });
    setFormOpen(true);
    onClearDraftFromShape();
  }, [draftFromShape, modeDef.defaultCustomBoxCategory, onClearDraftFromShape]);

  const palette = PALETTES[themeId];
  const isDark = palette.isDark;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return boxes.filter((b) => {
      if (activeCategory !== 'All' && b.category !== activeCategory) return false;
      if (!q) return true;
      return (
        b.name.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.defaultLabel.toLowerCase().includes(q) ||
        (b.defaultBadge?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [activeCategory, boxes, query]);

  if (!open) return null;

  const panelCls = isDark
    ? 'bg-slate-900/95 border-slate-800 text-slate-100'
    : 'bg-white/95 border-slate-200 text-slate-800';
  const inputCls = isDark
    ? 'bg-slate-800 border-slate-700 text-slate-100 focus:border-sky-500'
    : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-sky-500';
  const cardCls = isDark
    ? 'bg-slate-800/70 border-slate-700 hover:border-sky-500/60'
    : 'bg-slate-50/90 border-slate-200 hover:border-sky-500/60';

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: Omit<CustomBoxPreset, 'id'> = {
      name: form.name.trim() || form.defaultLabel.trim() || 'Custom Box',
      category: form.category.trim() || 'General',
      shapeKind: form.shapeKind,
      color: form.color,
      borderStyle: form.borderStyle,
      width: form.shapeKind === 'zone' ? Math.max(240, form.width) : Math.max(80, form.width),
      height: form.shapeKind === 'zone' ? Math.max(160, form.height) : Math.max(44, form.height),
      defaultLabel: form.defaultLabel,
      defaultSublabel: form.defaultSublabel.trim() || undefined,
      defaultBadge: form.defaultBadge.trim() || undefined,
    };

    if (editingId) {
      onUpdateBox(editingId, payload);
    } else {
      onAddBox(payload);
    }
    setActiveCategory(payload.category);
    setFormOpen(false);
    setEditingId(null);
    setForm(makeEmptyForm(modeDef.defaultCustomBoxCategory));
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    onImportBoxes(text);
    e.target.value = '';
  };

  return (
    <aside
      aria-label="Custom Box Library"
      className={`w-72 shrink-0 border-r flex flex-col overflow-hidden select-none z-20 ${panelCls}`}
    >
      {/* Header */}
      <div className="px-3 py-2.5 border-b border-slate-300/20 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <LayoutGrid className="w-4 h-4 text-sky-500 shrink-0" />
          <span className="text-xs font-bold truncate">Custom Box Library</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setForm(makeEmptyForm(modeDef.defaultCustomBoxCategory));
              setFormOpen((v) => !v);
            }}
            className="flex items-center gap-1 px-2 py-1 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-[11px] font-semibold cursor-pointer"
          >
            <Plus className="w-3 h-3" /> New Box
          </button>
          <button
            type="button"
            onClick={onClose}
            title="Close Library (L)"
            className="p-1 rounded-lg hover:bg-slate-500/15 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Create / Edit Form */}
      {formOpen && (
        <form
          onSubmit={handleSubmitForm}
          className="p-3 border-b border-slate-300/20 flex flex-col gap-2 overflow-y-auto max-h-[60vh] thin-scroll"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-sky-500">
              {editingId ? 'Edit Custom Box' : 'Create Custom Box'}
            </span>
            <button
              type="button"
              onClick={() => {
                setFormOpen(false);
                setEditingId(null);
              }}
              className="text-[11px] opacity-65 hover:opacity-100 cursor-pointer"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <div>
              <label className="block text-[10px] font-semibold opacity-75 mb-0.5">
                Preset Name
              </label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="e.g. Sales Deal"
                className={`w-full px-2 py-1 rounded border text-xs outline-none ${inputCls}`}
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold opacity-75 mb-0.5">
                Category
              </label>
              <input
                list="archdoddle-box-categories"
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                placeholder="e.g. Sales"
                className={`w-full px-2 py-1 rounded border text-xs outline-none ${inputCls}`}
              />
              <datalist id="archdoddle-box-categories">
                {categories.map((cat) => (
                  <option key={cat} value={cat} />
                ))}
              </datalist>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <div>
              <label className="block text-[10px] font-semibold opacity-75 mb-0.5">
                Base Shape
              </label>
              <select
                value={form.shapeKind}
                onChange={(e) => {
                  const kind = e.target.value as CustomBoxPreset['shapeKind'];
                  setForm((f) => ({
                    ...f,
                    shapeKind: kind,
                    width: kind === 'zone' ? 380 : 170,
                    height: kind === 'zone' ? 240 : 86,
                    borderStyle: kind === 'cloud' || kind === 'zone' ? 'dashed' : f.borderStyle,
                  }));
                }}
                className={`w-full px-2 py-1 rounded border text-xs outline-none ${inputCls}`}
              >
                {SHAPE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-semibold opacity-75 mb-0.5">
                Border Style
              </label>
              <select
                value={form.borderStyle}
                onChange={(e) =>
                  setForm((f) => ({ ...f, borderStyle: e.target.value as BorderStyle }))
                }
                className={`w-full px-2 py-1 rounded border text-xs outline-none ${inputCls}`}
              >
                <option value="solid">Solid</option>
                <option value="dashed">Dashed</option>
                <option value="dotted">Dotted</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-semibold opacity-75 mb-1">
              Semantic Color
            </label>
            <div className="grid grid-cols-8 gap-1">
              {SEMANTIC_COLOR_ORDER.map((c) => {
                const tok = palette.tokens[c];
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, color: c }))}
                    title={tok.label}
                    className={`h-6 rounded border flex items-center justify-center cursor-pointer ${
                      form.color === c ? 'ring-2 ring-sky-500 scale-105' : ''
                    }`}
                    style={{ backgroundColor: tok.fill, borderColor: tok.stroke }}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: tok.stroke }}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-semibold opacity-75 mb-0.5">
              Default Text Label (optional)
            </label>
            <input
              value={form.defaultLabel}
              onChange={(e) => setForm((f) => ({ ...f, defaultLabel: e.target.value }))}
              placeholder="Leave empty for blank box"
              className={`w-full px-2 py-1 rounded border text-xs outline-none ${inputCls}`}
            />
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <div>
              <label className="block text-[10px] font-semibold opacity-75 mb-0.5">
                Subtitle (optional)
              </label>
              <input
                value={form.defaultSublabel}
                onChange={(e) => setForm((f) => ({ ...f, defaultSublabel: e.target.value }))}
                placeholder="e.g. Q3 Pipeline"
                className={`w-full px-2 py-1 rounded border text-xs outline-none ${inputCls}`}
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold opacity-75 mb-0.5">
                Tag / Badge
              </label>
              <input
                maxLength={10}
                value={form.defaultBadge}
                onChange={(e) => setForm((f) => ({ ...f, defaultBadge: e.target.value }))}
                placeholder="e.g. DEAL"
                className={`w-full px-2 py-1 rounded border text-xs uppercase outline-none ${inputCls}`}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold cursor-pointer"
          >
            {editingId ? 'Save Changes' : 'Save Custom Box'}
          </button>
        </form>
      )}

      {/* Search + Category Pills */}
      <div className="p-2.5 border-b border-slate-300/20 flex flex-col gap-2">
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 opacity-50" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search custom boxes…"
            className={`w-full pl-8 pr-2.5 py-1 rounded-lg border text-xs outline-none ${inputCls}`}
          />
        </div>
        <div className="flex flex-wrap gap-1">
          {['All', ...categories].map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-2 py-0.5 rounded-full text-[10.5px] font-medium border transition cursor-pointer ${
                  active
                    ? 'bg-sky-600 border-sky-600 text-white'
                    : isDark
                      ? 'border-slate-700 hover:bg-slate-800 text-slate-300'
                      : 'border-slate-200 hover:bg-slate-100 text-slate-600'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Presets List */}
      <div className="flex-1 overflow-y-auto thin-scroll p-2.5 flex flex-col gap-1.5">
        <div className="text-[10.5px] opacity-60 px-0.5">
          Click to drop or drag onto canvas
        </div>
        {filtered.length === 0 ? (
          <div className="text-xs opacity-60 py-6 text-center border border-dashed rounded-xl border-slate-400/30">
            No matching custom boxes.
          </div>
        ) : (
          filtered.map((box) => {
            const tok = palette.tokens[box.color];
            return (
              <div
                key={box.id}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('application/x-archdoddle-preset', box.id);
                  e.dataTransfer.effectAllowed = 'copy';
                }}
                onClick={() => onInsertPreset(box)}
                className={`group rounded-xl border p-2 transition cursor-pointer flex items-center justify-between gap-2 ${cardCls}`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-7 h-5 rounded border shrink-0 flex items-center justify-center text-[8px] font-bold"
                    style={{
                      backgroundColor: tok.fill,
                      borderColor: tok.stroke,
                      color: tok.text,
                      borderStyle: box.borderStyle,
                    }}
                  >
                    {box.defaultBadge ? box.defaultBadge.slice(0, 4) : ''}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold truncate">{box.name}</div>
                    <div className="text-[10px] opacity-65 truncate">
                      {box.category}
                      {box.defaultSublabel ? ` · ${box.defaultSublabel}` : ''}
                    </div>
                  </div>
                </div>

                <div
                  className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition shrink-0"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    title="Edit custom box"
                    onClick={() => {
                      setEditingId(box.id);
                      setForm({
                        name: box.name,
                        category: box.category,
                        shapeKind: box.shapeKind,
                        color: box.color,
                        borderStyle: box.borderStyle,
                        width: box.width,
                        height: box.height,
                        defaultLabel: box.defaultLabel,
                        defaultSublabel: box.defaultSublabel ?? '',
                        defaultBadge: box.defaultBadge ?? '',
                      });
                      setFormOpen(true);
                    }}
                    className="p-1 rounded hover:bg-slate-500/20 cursor-pointer"
                  >
                    <Pencil className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    title="Delete custom box"
                    onClick={() => onDeleteBox(box.id)}
                    className="p-1 rounded text-rose-500 hover:bg-rose-500/15 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Footer */}
      <div className="p-2 border-t border-slate-300/20 flex items-center justify-between gap-1">
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          onChange={handleImportFile}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          title="Import custom boxes JSON"
          className={`flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg border text-[11px] font-medium cursor-pointer ${cardCls}`}
        >
          <Upload className="w-3 h-3" /> Import
        </button>
        <button
          type="button"
          onClick={onExportBoxes}
          title="Export custom boxes JSON"
          className={`flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg border text-[11px] font-medium cursor-pointer ${cardCls}`}
        >
          <Download className="w-3 h-3" /> Export
        </button>
        <button
          type="button"
          onClick={onResetDefaults}
          title="Restore built-in packs"
          className={`px-2 py-1.5 rounded-lg border text-[11px] cursor-pointer ${cardCls}`}
        >
          <RotateCcw className="w-3 h-3" />
        </button>
      </div>
    </aside>
  );
};
