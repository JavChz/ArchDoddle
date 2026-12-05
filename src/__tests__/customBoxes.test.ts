import { beforeEach, describe, expect, it } from 'vitest';
import {
  DEFAULT_CUSTOM_BOXES,
  loadCustomBoxes,
  parseImportedCustomBoxes,
  resetCustomBoxes,
  saveCustomBoxes,
  serializeCustomBoxes,
} from '../store/customBoxes';
import { CustomBoxPreset } from '../types/diagram';

describe('custom box library store', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('provides built-in packs across Mental Concepts, Pipelines, CS Engineer, and Physical & Spatial', () => {
    const boxes = loadCustomBoxes();
    expect(boxes.length).toBe(DEFAULT_CUSTOM_BOXES.length);
    const categories = new Set(boxes.map((b) => b.category));
    expect(categories.has('Mental Concepts')).toBe(true);
    expect(categories.has('Pipelines')).toBe(true);
    expect(categories.has('CS Engineer')).toBe(true);
    expect(categories.has('Physical & Spatial')).toBe(true);
  });

  it('persists user-created custom boxes and restores defaults on reset', () => {
    const custom: CustomBoxPreset = {
      id: 'sales-enterprise',
      name: 'Enterprise Deal',
      category: 'Sales',
      shapeKind: 'service',
      color: 'success',
      borderStyle: 'solid',
      width: 170,
      height: 84,
      defaultLabel: '',
      defaultSublabel: 'Q4 Target',
      defaultBadge: 'DEAL',
    };

    saveCustomBoxes([custom, ...DEFAULT_CUSTOM_BOXES]);
    const reloaded = loadCustomBoxes();
    expect(reloaded[0].name).toBe('Enterprise Deal');
    expect(reloaded[0].category).toBe('Sales');
    expect(reloaded[0].defaultLabel).toBe('');
    expect(reloaded[0].defaultBadge).toBe('DEAL');

    const reset = resetCustomBoxes();
    expect(reset.some((b) => b.id === 'sales-enterprise')).toBe(false);
    expect(loadCustomBoxes()).toHaveLength(DEFAULT_CUSTOM_BOXES.length);
  });

  it('exports and imports custom box JSON bundles safely', () => {
    const json = serializeCustomBoxes(DEFAULT_CUSTOM_BOXES.slice(0, 3));
    const parsed = parseImportedCustomBoxes(json);
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.boxes).toHaveLength(3);
      expect(parsed.boxes[0].id).not.toBe(DEFAULT_CUSTOM_BOXES[0].id);
    }

    expect(parseImportedCustomBoxes('{"bad":true}').ok).toBe(false);
  });
});
