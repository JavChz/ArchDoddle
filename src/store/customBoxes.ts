import { CustomBoxPreset } from '../types/diagram';

const STORAGE_KEY = 'archdoddle:custom-boxes:v2';

export const DEFAULT_CUSTOM_BOXES: CustomBoxPreset[] = [
  // Mental Concepts
  {
    id: 'preset-core-idea',
    name: 'Core Idea',
    category: 'Mental Concepts',
    shapeKind: 'service',
    color: 'primary',
    borderStyle: 'solid',
    width: 172,
    height: 86,
    defaultLabel: 'Core Idea',
    defaultSublabel: 'Primary Hypothesis',
    defaultBadge: 'IDEA',
  },
  {
    id: 'preset-evidence-pool',
    name: 'Evidence / Insight',
    category: 'Mental Concepts',
    shapeKind: 'database',
    color: 'data',
    borderStyle: 'solid',
    width: 158,
    height: 88,
    defaultLabel: 'Evidence Pool',
    defaultSublabel: 'Research & Signals',
  },
  {
    id: 'preset-hypothesis-test',
    name: 'Hypothesis / Bet',
    category: 'Mental Concepts',
    shapeKind: 'queue',
    color: 'compute',
    borderStyle: 'solid',
    width: 174,
    height: 76,
    defaultLabel: 'Testable Bet',
    defaultSublabel: 'Assumption to Validate',
  },
  {
    id: 'preset-market-force',
    name: 'External Force',
    category: 'Mental Concepts',
    shapeKind: 'cloud',
    color: 'external',
    borderStyle: 'dashed',
    width: 176,
    height: 90,
    defaultLabel: 'Market Force',
    defaultSublabel: 'Trend / Constraint',
  },
  {
    id: 'preset-tradeoff-gate',
    name: 'Tradeoff / Lens',
    category: 'Mental Concepts',
    shapeKind: 'decision',
    color: 'warning',
    borderStyle: 'solid',
    width: 160,
    height: 100,
    defaultLabel: 'Tradeoff?',
  },
  {
    id: 'preset-theme-cluster',
    name: 'Theme Cluster',
    category: 'Mental Concepts',
    shapeKind: 'zone',
    color: 'primary',
    borderStyle: 'dashed',
    width: 420,
    height: 260,
    defaultLabel: 'Mental Model / Theme',
  },

  // Pipelines (Finance, DevOps, Sales, Ops)
  {
    id: 'preset-finance-ledger',
    name: 'Finance / Ledger',
    category: 'Pipelines',
    shapeKind: 'database',
    color: 'data',
    borderStyle: 'solid',
    width: 160,
    height: 88,
    defaultLabel: 'Treasury / Ledger',
    defaultSublabel: 'Settlement & Audit',
  },
  {
    id: 'preset-devops-deploy',
    name: 'CI/CD Job Stage',
    category: 'Pipelines',
    shapeKind: 'service',
    color: 'compute',
    borderStyle: 'solid',
    width: 172,
    height: 84,
    defaultLabel: 'Build & Deploy',
    defaultSublabel: 'Automated Check',
    defaultBadge: 'CI/CD',
  },
  {
    id: 'preset-sales-stage',
    name: 'Sales / Deal Stage',
    category: 'Pipelines',
    shapeKind: 'service',
    color: 'primary',
    borderStyle: 'solid',
    width: 172,
    height: 86,
    defaultLabel: 'Sales Stage',
    defaultSublabel: 'Qualification & Next Step',
    defaultBadge: 'SALES',
  },
  {
    id: 'preset-lead-prospect',
    name: 'Owner / Stakeholder',
    category: 'Pipelines',
    shapeKind: 'actor',
    color: 'external',
    borderStyle: 'solid',
    width: 150,
    height: 90,
    defaultLabel: 'Stage Owner',
    defaultSublabel: 'Approver / Lead',
  },
  {
    id: 'preset-go-nogo',
    name: 'Approval Gate',
    category: 'Pipelines',
    shapeKind: 'decision',
    color: 'warning',
    borderStyle: 'solid',
    width: 156,
    height: 100,
    defaultLabel: 'Approved?',
  },
  {
    id: 'preset-kpi-metric',
    name: 'Settled / KPI Target',
    category: 'Pipelines',
    shapeKind: 'service',
    color: 'success',
    borderStyle: 'solid',
    width: 164,
    height: 82,
    defaultLabel: 'Target KPI',
    defaultSublabel: 'Target vs Baseline',
    defaultBadge: 'KPI',
  },
  {
    id: 'preset-department-zone',
    name: 'Pipeline Swimlane',
    category: 'Pipelines',
    shapeKind: 'zone',
    color: 'neutral',
    borderStyle: 'dashed',
    width: 440,
    height: 260,
    defaultLabel: 'Pipeline Phase / Swimlane',
  },

  // Physical & Spatial
  {
    id: 'preset-room-space',
    name: 'Floor / Wing',
    category: 'Physical & Spatial',
    shapeKind: 'zone',
    color: 'neutral',
    borderStyle: 'solid',
    width: 360,
    height: 240,
    defaultLabel: 'Floor / Wing Zone',
  },
  {
    id: 'preset-entrance-access',
    name: 'Room / Entrance',
    category: 'Physical & Spatial',
    shapeKind: 'service',
    color: 'primary',
    borderStyle: 'solid',
    width: 160,
    height: 78,
    defaultLabel: 'Main Entrance',
    defaultSublabel: 'Lobby / Check-in',
    defaultBadge: 'ENTRY',
  },
  {
    id: 'preset-storage-utility',
    name: 'Storage / Utility',
    category: 'Physical & Spatial',
    shapeKind: 'database',
    color: 'data',
    borderStyle: 'solid',
    width: 152,
    height: 88,
    defaultLabel: 'Utility / Storage',
    defaultSublabel: 'Core / Mechanical',
  },
  {
    id: 'preset-circulation-path',
    name: 'Circulation / Path',
    category: 'Physical & Spatial',
    shapeKind: 'queue',
    color: 'compute',
    borderStyle: 'solid',
    width: 178,
    height: 72,
    defaultLabel: 'Corridor / Flow',
    defaultSublabel: 'Foot Traffic',
  },
  {
    id: 'preset-site-exterior',
    name: 'Site / Exterior',
    category: 'Physical & Spatial',
    shapeKind: 'cloud',
    color: 'external',
    borderStyle: 'dashed',
    width: 178,
    height: 92,
    defaultLabel: 'Exterior / Street',
    defaultSublabel: 'Site Boundary',
  },

  // CS Engineer
  {
    id: 'preset-api-service',
    name: 'API / Service',
    category: 'CS Engineer',
    shapeKind: 'service',
    color: 'primary',
    borderStyle: 'solid',
    width: 170,
    height: 86,
    defaultLabel: 'API Service',
    defaultSublabel: 'REST / gRPC',
    defaultBadge: 'API',
  },
  {
    id: 'preset-database',
    name: 'Database',
    category: 'CS Engineer',
    shapeKind: 'database',
    color: 'data',
    borderStyle: 'solid',
    width: 152,
    height: 88,
    defaultLabel: 'Database',
    defaultSublabel: 'SQL / NoSQL',
  },
  {
    id: 'preset-message-queue',
    name: 'Message Queue',
    category: 'CS Engineer',
    shapeKind: 'queue',
    color: 'warning',
    borderStyle: 'solid',
    width: 176,
    height: 76,
    defaultLabel: 'Event Queue',
    defaultSublabel: 'Async Stream',
  },
  {
    id: 'preset-vpc-cluster',
    name: 'VPC / Cluster',
    category: 'CS Engineer',
    shapeKind: 'zone',
    color: 'compute',
    borderStyle: 'dashed',
    width: 440,
    height: 280,
    defaultLabel: 'VPC / Private Network',
  },
];

const VALID_SHAPES: ReadonlySet<string> = new Set([
  'service',
  'database',
  'queue',
  'cloud',
  'actor',
  'decision',
  'zone',
]);

const VALID_COLORS: ReadonlySet<string> = new Set([
  'primary',
  'neutral',
  'compute',
  'data',
  'external',
  'warning',
  'success',
  'note',
]);

function normalizePreset(raw: unknown): CustomBoxPreset | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  if (typeof obj.name !== 'string' || !obj.name.trim()) return null;
  const shapeKind =
    typeof obj.shapeKind === 'string' && VALID_SHAPES.has(obj.shapeKind)
      ? (obj.shapeKind as CustomBoxPreset['shapeKind'])
      : 'service';
  const color =
    typeof obj.color === 'string' && VALID_COLORS.has(obj.color)
      ? (obj.color as CustomBoxPreset['color'])
      : 'primary';
  const borderStyle =
    obj.borderStyle === 'dashed' || obj.borderStyle === 'dotted' ? obj.borderStyle : 'solid';

  return {
    id: typeof obj.id === 'string' && obj.id.trim() ? obj.id : crypto.randomUUID(),
    name: obj.name.trim(),
    category:
      typeof obj.category === 'string' && obj.category.trim() ? obj.category.trim() : 'General',
    shapeKind,
    color,
    borderStyle,
    width: typeof obj.width === 'number' && obj.width >= 60 ? obj.width : 168,
    height: typeof obj.height === 'number' && obj.height >= 40 ? obj.height : 84,
    defaultLabel: typeof obj.defaultLabel === 'string' ? obj.defaultLabel : '',
    defaultSublabel:
      typeof obj.defaultSublabel === 'string' && obj.defaultSublabel.trim()
        ? obj.defaultSublabel.trim()
        : undefined,
    defaultBadge:
      typeof obj.defaultBadge === 'string' && obj.defaultBadge.trim()
        ? obj.defaultBadge.trim()
        : undefined,
  };
}

export function loadCustomBoxes(): CustomBoxPreset[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_CUSTOM_BOXES);
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return structuredClone(DEFAULT_CUSTOM_BOXES);
    const normalized = parsed
      .map(normalizePreset)
      .filter((p): p is CustomBoxPreset => p !== null);
    return normalized.length > 0 ? normalized : structuredClone(DEFAULT_CUSTOM_BOXES);
  } catch {
    return structuredClone(DEFAULT_CUSTOM_BOXES);
  }
}

export function saveCustomBoxes(boxes: CustomBoxPreset[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(boxes));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetCustomBoxes(): CustomBoxPreset[] {
  const defaults = structuredClone(DEFAULT_CUSTOM_BOXES);
  saveCustomBoxes(defaults);
  return defaults;
}

export function serializeCustomBoxes(boxes: CustomBoxPreset[]): string {
  return JSON.stringify(
    {
      format: 'archdoddle-boxes',
      version: 1,
      exportedAt: new Date().toISOString(),
      boxes,
    },
    null,
    2,
  );
}

export function parseImportedCustomBoxes(
  rawJson: string,
): { ok: true; boxes: CustomBoxPreset[] } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(rawJson) as unknown;
    const rawList = Array.isArray(parsed)
      ? parsed
      : parsed &&
          typeof parsed === 'object' &&
          Array.isArray((parsed as Record<string, unknown>).boxes)
        ? ((parsed as Record<string, unknown>).boxes as unknown[])
        : null;

    if (!rawList) {
      return {
        ok: false,
        error: 'Unrecognized custom box library format. Expected an ArchDoddle boxes JSON file.',
      };
    }

    const boxes = rawList
      .map(normalizePreset)
      .filter((p): p is CustomBoxPreset => p !== null)
      .map((p) => ({ ...p, id: crypto.randomUUID() }));

    if (boxes.length === 0) {
      return { ok: false, error: 'Imported file contained no valid custom boxes.' };
    }
    return { ok: true, boxes };
  } catch {
    return { ok: false, error: 'Invalid JSON syntax in custom box file.' };
  }
}
