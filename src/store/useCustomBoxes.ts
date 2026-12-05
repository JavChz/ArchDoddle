import { useCallback, useMemo, useState } from 'react';
import { CustomBoxPreset } from '../types/diagram';
import {
  loadCustomBoxes,
  parseImportedCustomBoxes,
  resetCustomBoxes,
  saveCustomBoxes,
} from './customBoxes';

export function useCustomBoxes() {
  const [boxes, setBoxes] = useState<CustomBoxPreset[]>(() => loadCustomBoxes());

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const box of boxes) {
      set.add(box.category);
    }
    return Array.from(set);
  }, [boxes]);

  const updateStore = useCallback((updater: (prev: CustomBoxPreset[]) => CustomBoxPreset[]) => {
    setBoxes((prev) => {
      const next = updater(prev);
      saveCustomBoxes(next);
      return next;
    });
  }, []);

  const addBox = useCallback(
    (input: Omit<CustomBoxPreset, 'id'>): CustomBoxPreset => {
      const created: CustomBoxPreset = {
        ...input,
        id: crypto.randomUUID(),
        name: input.name.trim() || 'Custom Box',
        category: input.category.trim() || 'General',
        defaultLabel: input.defaultLabel,
        defaultSublabel: input.defaultSublabel?.trim() || undefined,
        defaultBadge: input.defaultBadge?.trim() || undefined,
      };
      updateStore((prev) => [created, ...prev]);
      return created;
    },
    [updateStore],
  );

  const updateBox = useCallback(
    (id: string, patch: Partial<Omit<CustomBoxPreset, 'id'>>) => {
      updateStore((prev) =>
        prev.map((box) =>
          box.id === id
            ? {
                ...box,
                ...patch,
                name: patch.name !== undefined ? patch.name.trim() || box.name : box.name,
                category:
                  patch.category !== undefined
                    ? patch.category.trim() || box.category
                    : box.category,
                defaultSublabel:
                  patch.defaultSublabel !== undefined
                    ? patch.defaultSublabel.trim() || undefined
                    : box.defaultSublabel,
                defaultBadge:
                  patch.defaultBadge !== undefined
                    ? patch.defaultBadge.trim() || undefined
                    : box.defaultBadge,
              }
            : box,
        ),
      );
    },
    [updateStore],
  );

  const deleteBox = useCallback(
    (id: string) => {
      updateStore((prev) => prev.filter((b) => b.id !== id));
    },
    [updateStore],
  );

  const resetDefaults = useCallback(() => {
    setBoxes(resetCustomBoxes());
  }, []);

  const importBoxesJson = useCallback(
    (rawJson: string): { ok: true; count: number } | { ok: false; error: string } => {
      const res = parseImportedCustomBoxes(rawJson);
      if (!res.ok) return res;
      updateStore((prev) => [...res.boxes, ...prev]);
      return { ok: true, count: res.boxes.length };
    },
    [updateStore],
  );

  return {
    boxes,
    categories,
    addBox,
    updateBox,
    deleteBox,
    resetDefaults,
    importBoxesJson,
  };
}
