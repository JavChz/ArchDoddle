import {
  ConnectorRouteStyle,
  DiagramMode,
  SemanticColor,
  ShapeKind,
} from '../types/diagram';

export interface ModeToolMeta {
  label: string;
  defaultLabel: string;
  hint: string;
}

export interface ModeDefinition {
  id: DiagramMode;
  label: string;
  shortLabel: string;
  tagline: string;
  defaultRouteStyle: ConnectorRouteStyle;
  defaultCustomBoxCategory: string;
  labelPlaceholder: string;
  tools: Record<ShapeKind, ModeToolMeta>;
  colorLabels: Record<SemanticColor, string>;
}

export const DIAGRAM_MODES: Record<DiagramMode, ModeDefinition> = {
  concepts: {
    id: 'concepts',
    label: 'Mental Concepts',
    shortLabel: 'Concepts',
    tagline: 'Ideas, mental models, hypotheses & strategy maps',
    defaultRouteStyle: 'curved',
    defaultCustomBoxCategory: 'Mental Concepts',
    labelPlaceholder: 'Idea, concept, or claim…',
    tools: {
      service: {
        label: 'Concept',
        defaultLabel: 'Core Idea',
        hint: 'Concept / Mental Node (2)',
      },
      database: {
        label: 'Insight Pool',
        defaultLabel: 'Knowledge Base',
        hint: 'Knowledge / Evidence Pool (3)',
      },
      queue: {
        label: 'Hypothesis',
        defaultLabel: 'Hypothesis',
        hint: 'Hypothesis / Experiment (4)',
      },
      cloud: {
        label: 'Force / Context',
        defaultLabel: 'Market Force',
        hint: 'External Force / Context (5)',
      },
      actor: {
        label: 'Persona',
        defaultLabel: 'Stakeholder',
        hint: 'Person / Stakeholder (6)',
      },
      decision: {
        label: 'Tradeoff',
        defaultLabel: 'Key Tradeoff?',
        hint: 'Tension / Tradeoff (7)',
      },
      zone: {
        label: 'Theme Cluster',
        defaultLabel: 'Theme Cluster',
        hint: 'Concept Cluster / Frame (8)',
      },
      text: {
        label: 'Callout',
        defaultLabel: 'Annotation',
        hint: 'Annotation / Callout (9)',
      },
    },
    colorLabels: {
      primary: 'Core Concept',
      neutral: 'Supporting Thought',
      compute: 'Mechanism / Driver',
      data: 'Evidence / Insight',
      external: 'External Context',
      warning: 'Risk / Tension',
      success: 'Outcome / Value',
      note: 'Side Note',
    },
  },
  pipelines: {
    id: 'pipelines',
    label: 'Pipelines',
    shortLabel: 'Pipelines',
    tagline: 'Finance, DevOps, sales, hiring & multi-stage flows',
    defaultRouteStyle: 'orthogonal',
    defaultCustomBoxCategory: 'Pipelines',
    labelPlaceholder: 'Stage, ledger step, or job…',
    tools: {
      service: {
        label: 'Stage',
        defaultLabel: 'Pipeline Stage',
        hint: 'Pipeline Stage / Step (2)',
      },
      database: {
        label: 'Ledger / Pool',
        defaultLabel: 'Account / Pool',
        hint: 'Ledger / Treasury / Pool (3)',
      },
      queue: {
        label: 'Intake / Queue',
        defaultLabel: 'Backlog Queue',
        hint: 'Intake Queue / Buffer (4)',
      },
      cloud: {
        label: 'Channel / Feed',
        defaultLabel: 'External Feed',
        hint: 'Market / Partner / Trigger (5)',
      },
      actor: {
        label: 'Owner',
        defaultLabel: 'Stage Owner',
        hint: 'Owner / Approver / Lead (6)',
      },
      decision: {
        label: 'Approval Gate',
        defaultLabel: 'Approved?',
        hint: 'Gate / SLA / Threshold (7)',
      },
      zone: {
        label: 'Phase / Swimlane',
        defaultLabel: 'Phase / Team',
        hint: 'Pipeline Phase / Swimlane (8)',
      },
      text: {
        label: 'KPI / Note',
        defaultLabel: 'SLA / Metric',
        hint: 'KPI / Metric Label (9)',
      },
    },
    colorLabels: {
      primary: 'Active Stage',
      neutral: 'Standard Step',
      compute: 'Automation / Job',
      data: 'Ledger / Balance',
      external: 'External Channel',
      warning: 'Bottleneck / SLA',
      success: 'Settled / Won',
      note: 'Ops Note',
    },
  },
  'cs-engineer': {
    id: 'cs-engineer',
    label: 'CS Engineer',
    shortLabel: 'CS Engineer',
    tagline: 'Cloud, distributed systems, APIs & infrastructure',
    defaultRouteStyle: 'orthogonal',
    defaultCustomBoxCategory: 'CS Engineer',
    labelPlaceholder: 'Service, table, topic, or endpoint…',
    tools: {
      service: {
        label: 'Service',
        defaultLabel: 'Microservice',
        hint: 'Service / Compute Node (2)',
      },
      database: {
        label: 'Database',
        defaultLabel: 'PostgreSQL',
        hint: 'Database / Storage (3)',
      },
      queue: {
        label: 'Queue / Bus',
        defaultLabel: 'Event Queue',
        hint: 'Message Queue / Stream (4)',
      },
      cloud: {
        label: 'Cloud / SaaS',
        defaultLabel: 'External API',
        hint: 'Cloud / Third-Party API (5)',
      },
      actor: {
        label: 'Client / User',
        defaultLabel: 'Web Client',
        hint: 'Client / User / Operator (6)',
      },
      decision: {
        label: 'Gateway / Branch',
        defaultLabel: 'Auth Valid?',
        hint: 'Router / Branch / Policy (7)',
      },
      zone: {
        label: 'VPC / Boundary',
        defaultLabel: 'Private VPC',
        hint: 'VPC / Cluster / Trust Boundary (8)',
      },
      text: {
        label: 'Protocol / Spec',
        defaultLabel: 'HTTPS / gRPC',
        hint: 'Label / Protocol Spec (9)',
      },
    },
    colorLabels: {
      primary: 'Control Plane / API',
      neutral: 'Core Service',
      compute: 'Worker / Runtime',
      data: 'Storage / Cache',
      external: 'Third-Party / Edge',
      warning: 'Alert / Bottleneck',
      success: 'Healthy / Ingress',
      note: 'Tech Debt / ADR',
    },
  },
  spatial: {
    id: 'spatial',
    label: 'Physical & Spatial',
    shortLabel: 'Spatial',
    tagline: 'Floorplans, rooms, campuses & circulation flows',
    defaultRouteStyle: 'orthogonal',
    defaultCustomBoxCategory: 'Physical & Spatial',
    labelPlaceholder: 'Room, zone, hub, or access point…',
    tools: {
      service: {
        label: 'Room / Space',
        defaultLabel: 'Workspace Room',
        hint: 'Room / Functional Space (2)',
      },
      database: {
        label: 'Utility / Vault',
        defaultLabel: 'Core / Utility',
        hint: 'Storage / Utility Core (3)',
      },
      queue: {
        label: 'Corridor',
        defaultLabel: 'Corridor / Hall',
        hint: 'Hallway / Waiting Buffer (4)',
      },
      cloud: {
        label: 'Exterior / Site',
        defaultLabel: 'Outdoor Courtyard',
        hint: 'Exterior / Site Context (5)',
      },
      actor: {
        label: 'Occupant / Flow',
        defaultLabel: 'Visitors',
        hint: 'Occupant / Staff / Traffic (6)',
      },
      decision: {
        label: 'Checkpoint',
        defaultLabel: 'Security Desk',
        hint: 'Entry / Access Checkpoint (7)',
      },
      zone: {
        label: 'Floor / Wing',
        defaultLabel: 'Ground Floor Wing',
        hint: 'Building Wing / Floor Zone (8)',
      },
      text: {
        label: 'Dimension',
        defaultLabel: '120 m² / North',
        hint: 'Dimension / Signpost (9)',
      },
    },
    colorLabels: {
      primary: 'Primary Space',
      neutral: 'General Area',
      compute: 'Active Workshop',
      data: 'Utility / Archive',
      external: 'Exterior / Access',
      warning: 'Restricted / Hazard',
      success: 'Public / Garden',
      note: 'Site Note',
    },
  },
};

export const MODE_LIST: ModeDefinition[] = [
  DIAGRAM_MODES.concepts,
  DIAGRAM_MODES.pipelines,
  DIAGRAM_MODES['cs-engineer'],
  DIAGRAM_MODES.spatial,
];

export function isValidDiagramMode(value: unknown): value is DiagramMode {
  return (
    value === 'concepts' ||
    value === 'pipelines' ||
    value === 'cs-engineer' ||
    value === 'spatial'
  );
}

export function getModeDefinition(mode?: DiagramMode | null): ModeDefinition {
  return mode && isValidDiagramMode(mode) ? DIAGRAM_MODES[mode] : DIAGRAM_MODES.concepts;
}
