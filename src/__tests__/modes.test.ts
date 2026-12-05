import { describe, expect, it } from 'vitest';
import { computeQuickFlowPlacement } from '../engine/layout';
import { DIAGRAM_MODES, MODE_LIST, getModeDefinition, isValidDiagramMode } from '../modes/modes';
import { STARTER_TEMPLATES, buildDocumentFromTemplate } from '../templates/starters';
import { ShapeElement } from '../types/diagram';

describe('diagram modes configuration & templates', () => {
  it('defines four distinct consulting & engineering modes', () => {
    expect(MODE_LIST.map((m) => m.id)).toEqual([
      'concepts',
      'pipelines',
      'cs-engineer',
      'spatial',
    ]);
    expect(DIAGRAM_MODES.concepts.tools.service.label).toBe('Concept');
    expect(DIAGRAM_MODES.pipelines.tools.service.label).toBe('Stage');
    expect(DIAGRAM_MODES['cs-engineer'].tools.service.label).toBe('Service');
    expect(DIAGRAM_MODES.spatial.tools.service.label).toBe('Room / Space');
  });

  it('uses curved routing in Mental Concepts mode and orthogonal in execution modes', () => {
    expect(getModeDefinition('concepts').defaultRouteStyle).toBe('curved');
    expect(getModeDefinition('pipelines').defaultRouteStyle).toBe('orthogonal');
    expect(getModeDefinition('cs-engineer').defaultRouteStyle).toBe('orthogonal');
    expect(getModeDefinition('spatial').defaultRouteStyle).toBe('orthogonal');
    expect(isValidDiagramMode('invalid-mode')).toBe(false);
    expect(getModeDefinition(undefined).id).toBe('concepts');
  });

  it('spawns blank arrow-connected nodes honoring the active mode route style', () => {
    const source: ShapeElement = {
      id: 'src-1',
      type: 'service',
      x: 100,
      y: 100,
      width: 160,
      height: 80,
      label: 'Root Thesis',
      color: 'primary',
      borderStyle: 'solid',
      zIndex: 1,
    };
    const { node, connector } = computeQuickFlowPlacement(
      source,
      'right',
      [source],
      'service',
      20,
      false,
      getModeDefinition('concepts').defaultRouteStyle,
    );
    expect(node.label).toBe('');
    expect(node.sublabel).toBeUndefined();
    expect(node.badge).toBeUndefined();
    expect(connector.routeStyle).toBe('curved');
  });

  it('associates every starter template with its matching diagram mode', () => {
    expect(STARTER_TEMPLATES.some((t) => t.mode === 'concepts')).toBe(true);
    expect(STARTER_TEMPLATES.some((t) => t.mode === 'pipelines')).toBe(true);
    expect(STARTER_TEMPLATES.some((t) => t.mode === 'cs-engineer')).toBe(true);
    expect(STARTER_TEMPLATES.some((t) => t.mode === 'spatial')).toBe(true);

    const doc = buildDocumentFromTemplate('mental-concept-map');
    expect(doc?.mode).toBe('concepts');
  });
});
