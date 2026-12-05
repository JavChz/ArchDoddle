import { describe, expect, it } from 'vitest';
import { generatePptxBlob } from '../exporters/pptxExporter';
import { exportToSvg } from '../exporters/svgExporter';
import { createBlankProject } from '../store/storage';
import { buildDocumentFromTemplate } from '../templates/starters';

describe('diagram exporters (SVG & PPTX)', () => {
  it('exports valid SVG and respects includeNotes flag', () => {
    const doc = buildDocumentFromTemplate('cloud-microservices')!;
    expect(doc).toBeTruthy();

    const svgWithNotes = exportToSvg(doc, {
      includeNotes: true,
      includeBackground: true,
    });
    expect(svgWithNotes.startsWith('<svg ')).toBe(true);
    expect(svgWithNotes).toContain('API Gateway');
    expect(svgWithNotes).toContain('Latency &amp; SLA Target');

    const svgWithoutNotes = exportToSvg(doc, {
      includeNotes: false,
      includeBackground: false,
    });
    expect(svgWithoutNotes).toContain('API Gateway');
    expect(svgWithoutNotes).not.toContain('Latency &amp; SLA Target');
  });

  it('exports Strategic Concept Map and Finance & Operations Pipeline templates cleanly', () => {
    const concepts = buildDocumentFromTemplate('mental-concept-map')!;
    const finance = buildDocumentFromTemplate('finance-ops-pipeline')!;
    expect(concepts.mode).toBe('concepts');
    expect(finance.mode).toBe('pipelines');

    expect(exportToSvg(concepts, { includeNotes: true, includeBackground: true })).toContain(
      'Core Value Thesis',
    );
    expect(exportToSvg(finance, { includeNotes: true, includeBackground: true })).toContain(
      'General Ledger',
    );
  });

  it('exports Business & Sales and Physical Architecture templates cleanly to SVG and editable PPTX', async () => {
    const biz = buildDocumentFromTemplate('business-decision-flow')!;
    const phy = buildDocumentFromTemplate('physical-space-layout')!;
    expect(biz).toBeTruthy();
    expect(phy).toBeTruthy();

    expect(exportToSvg(biz, { includeNotes: true, includeBackground: true })).toContain(
      'Discovery &amp; Proposal',
    );
    expect(exportToSvg(phy, { includeNotes: true, includeBackground: true })).toContain(
      'Main Lobby',
    );

    const bizBlob = await generatePptxBlob(biz, {
      mode: 'editable',
      notesMode: 'speaker-notes',
    });
    expect(bizBlob).toBeInstanceOf(Blob);
    expect(bizBlob.size).toBeGreaterThan(5000);
    const buf = await bizBlob.arrayBuffer();
    const header = new Uint8Array(buf.slice(0, 2));
    expect(header[0]).toBe(0x50);
    expect(header[1]).toBe(0x4b);

    const phyBlob = await generatePptxBlob(phy, {
      mode: 'editable',
      notesMode: 'on-slide',
    });
    expect(phyBlob.size).toBeGreaterThan(5000);
  });

  it('handles blank empty-label boxes cleanly in SVG and PPTX exports', async () => {
    const blankDoc = createBlankProject();
    blankDoc.elements.push(
      {
        id: 'empty-box',
        type: 'service',
        x: 100,
        y: 100,
        width: 168,
        height: 84,
        label: '',
        color: 'primary',
        borderStyle: 'solid',
        zIndex: 1,
      },
      {
        id: 'empty-zone',
        type: 'zone',
        x: 40,
        y: 40,
        width: 300,
        height: 200,
        label: '',
        color: 'neutral',
        borderStyle: 'dashed',
        zIndex: 0,
      },
    );

    const svg = exportToSvg(blankDoc, { includeNotes: true, includeBackground: true });
    expect(svg).toContain('<rect');
    expect(svg).not.toContain('>Zone<');

    const pptx = await generatePptxBlob(blankDoc, {
      mode: 'editable',
      notesMode: 'omit',
    });
    expect(pptx.size).toBeGreaterThan(4000);
  });
});
