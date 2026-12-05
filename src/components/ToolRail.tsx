import React from 'react';
import {
  ArrowUpRight,
  Box,
  Cloud,
  Database,
  Diamond,
  Eraser,
  Hand,
  Layers,
  LayoutGrid,
  MousePointer2,
  SquareDashed,
  StickyNote,
  Type,
  User,
} from 'lucide-react';
import { getModeDefinition } from '../modes/modes';
import { DiagramMode, ShapeKind, ToolType } from '../types/diagram';

interface ToolRailProps {
  activeTool: ToolType;
  mode: DiagramMode;
  isDark: boolean;
  boxLibraryOpen: boolean;
  onSelectTool: (tool: ToolType) => void;
  onToggleBoxLibrary: () => void;
}

interface ToolItem {
  id: ToolType;
  label: string;
  shortcut: string;
  icon: React.ComponentType<{ className?: string }>;
  group: 'nav' | 'arch' | 'annot';
  canQuickDrop?: boolean;
}

const TOOLS: ToolItem[] = [
  { id: 'select', label: 'Select & Move', shortcut: 'V', icon: MousePointer2, group: 'nav' },
  { id: 'hand', label: 'Pan Canvas', shortcut: 'H', icon: Hand, group: 'nav' },
  { id: 'eraser', label: 'Quick Delete / Sweep', shortcut: 'X', icon: Eraser, group: 'nav' },
  {
    id: 'service',
    label: 'Block / Concept',
    shortcut: 'S',
    icon: Box,
    group: 'arch',
    canQuickDrop: true,
  },
  {
    id: 'database',
    label: 'Store / Repository',
    shortcut: 'D',
    icon: Database,
    group: 'arch',
    canQuickDrop: true,
  },
  {
    id: 'queue',
    label: 'Flow / Pipeline',
    shortcut: 'Q',
    icon: Layers,
    group: 'arch',
    canQuickDrop: true,
  },
  {
    id: 'cloud',
    label: 'External / Context',
    shortcut: 'C',
    icon: Cloud,
    group: 'arch',
    canQuickDrop: true,
  },
  {
    id: 'actor',
    label: 'Person / Stakeholder',
    shortcut: 'U',
    icon: User,
    group: 'arch',
    canQuickDrop: true,
  },
  {
    id: 'decision',
    label: 'Decision / Gate',
    shortcut: 'G',
    icon: Diamond,
    group: 'arch',
    canQuickDrop: true,
  },
  {
    id: 'zone',
    label: 'Area / Zone / Room',
    shortcut: 'Z',
    icon: SquareDashed,
    group: 'arch',
    canQuickDrop: true,
  },
  { id: 'connector', label: 'Smart Connector', shortcut: 'A', icon: ArrowUpRight, group: 'annot' },
  { id: 'text', label: 'Heading / Text', shortcut: 'T', icon: Type, group: 'annot', canQuickDrop: true },
  {
    id: 'note',
    label: 'Hideable Note',
    shortcut: 'N',
    icon: StickyNote,
    group: 'annot',
    canQuickDrop: true,
  },
];

export const ToolRail: React.FC<ToolRailProps> = ({
  activeTool,
  mode,
  isDark,
  boxLibraryOpen,
  onSelectTool,
  onToggleBoxLibrary,
}) => {
  const modeDef = getModeDefinition(mode);
  const railCls = isDark
    ? 'bg-slate-900/95 border-slate-800 text-slate-300'
    : 'bg-white/95 border-slate-200 text-slate-700';

  const getToolTitle = (item: ToolItem): string => {
    const shapeTools: ReadonlySet<string> = new Set([
      'service',
      'database',
      'queue',
      'cloud',
      'actor',
      'decision',
      'zone',
      'text',
    ]);
    const label = shapeTools.has(item.id)
      ? modeDef.tools[item.id as ShapeKind].label
      : item.label;
    return `${label} (${item.shortcut})${item.canQuickDrop ? ' · Hold Shift+key to drop immediately' : ''}`;
  };

  const renderGroup = (group: ToolItem['group']) =>
    TOOLS.filter((t) => t.group === group).map((item) => {
      const Icon = item.icon;
      const isActive = activeTool === item.id;
      const isEraser = item.id === 'eraser';
      const activeStyle = isEraser
        ? 'bg-rose-500 text-white shadow-sm'
        : 'bg-sky-600 text-white shadow-sm';
      const idleStyle = isDark ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-100 text-slate-700';
      const tooltip = getToolTitle(item);

      return (
        <button
          key={item.id}
          type="button"
          onClick={() => onSelectTool(item.id)}
          title={tooltip}
          aria-label={tooltip}
          className={`relative w-9 h-9 rounded-lg flex items-center justify-center transition cursor-pointer ${
            isActive ? activeStyle : idleStyle
          }`}
        >
          <Icon className="w-4 h-4" />
          <span className="absolute bottom-0.5 right-1 text-[8px] font-mono opacity-60 pointer-events-none">
            {item.shortcut.split(' ')[0]}
          </span>
        </button>
      );
    });

  return (
    <aside
      aria-label="Diagram Tools"
      className={`w-12 shrink-0 border-r py-2 flex flex-col items-center gap-1 overflow-y-auto thin-scroll z-20 select-none ${railCls}`}
    >
      <div className="flex flex-col items-center gap-1">{renderGroup('nav')}</div>
      <div className={`w-7 h-px my-1 ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`} />
      <div className="flex flex-col items-center gap-1">{renderGroup('arch')}</div>
      <div className={`w-7 h-px my-1 ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`} />
      <div className="flex flex-col items-center gap-1">{renderGroup('annot')}</div>
      <div className={`w-7 h-px my-1 ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`} />
      <button
        type="button"
        onClick={onToggleBoxLibrary}
        title="Custom Box Library — Sales, Physical, Decisions, Software (L)"
        aria-label="Custom Box Library"
        className={`relative w-9 h-9 rounded-lg flex items-center justify-center transition cursor-pointer ${
          boxLibraryOpen
            ? 'bg-sky-600 text-white shadow-sm'
            : isDark
              ? 'hover:bg-slate-800 text-slate-300'
              : 'hover:bg-slate-100 text-slate-700'
        }`}
      >
        <LayoutGrid className="w-4 h-4" />
        <span className="absolute bottom-0.5 right-1 text-[8px] font-mono opacity-60 pointer-events-none">
          L
        </span>
      </button>
    </aside>
  );
};
