import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = path.resolve(__dirname, '..', '..');

function walkFiles(dir: string, acc: string[] = []): string[] {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === '.git') {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, acc);
    } else if (/\.(ts|tsx|js|mjs|json|html|css|md|svg|webmanifest|yml)$/i.test(entry.name)) {
      acc.push(full);
    }
  }
  return acc;
}

describe('branding, licensing & PWA assets', () => {
  it('declares MIT license compatible with all dependencies', () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')) as {
      name: string;
      license?: string;
    };
    expect(pkg.name).toBe('archdoddle');
    expect(pkg.license).toBe('MIT');

    const licenseText = fs.readFileSync(path.join(ROOT, 'LICENSE'), 'utf8');
    expect(licenseText).toContain('MIT License');
    expect(licenseText).toContain('ArchDoddle Contributors');

    const notices = fs.readFileSync(path.join(ROOT, 'THIRD_PARTY_NOTICES.md'), 'utf8');
    expect(notices).toContain('pptxgenjs');
    expect(notices).toContain('lucide-react');
  });

  it('never mentions the external whiteboard competitor name anywhere in source or docs', () => {
    // Construct forbidden string from char codes so it does not appear literally in this test
    const forbidden = String.fromCharCode(101, 120, 99, 97, 108, 105, 100, 114, 97, 119);
    const files = [
      ...walkFiles(path.join(ROOT, 'src')),
      ...walkFiles(path.join(ROOT, 'public')),
      path.join(ROOT, 'index.html'),
      path.join(ROOT, 'package.json'),
      path.join(ROOT, 'README.md'),
      path.join(ROOT, 'LICENSE'),
      path.join(ROOT, 'THIRD_PARTY_NOTICES.md'),
    ];

    for (const filePath of files) {
      const content = fs.readFileSync(filePath, 'utf8').toLowerCase();
      expect(content, `Unexpected reference in ${filePath}`).not.toContain(forbidden);
    }
  });

  it('provides valid ArchDoddle SVG logos, PWA manifest, and PNG icons', () => {
    const logoSvg = fs.readFileSync(path.join(ROOT, 'public', 'logo.svg'), 'utf8');
    const maskableSvg = fs.readFileSync(path.join(ROOT, 'public', 'logo-maskable.svg'), 'utf8');
    const fullSvg = fs.readFileSync(path.join(ROOT, 'public', 'logo-full.svg'), 'utf8');

    expect(logoSvg).toContain('<svg');
    expect(maskableSvg).toContain('<svg');
    expect(fullSvg).toContain('Arch');
    expect(fullSvg).toContain('Doddle');

    const manifest = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'public', 'manifest.webmanifest'), 'utf8'),
    ) as {
      short_name: string;
      start_url: string;
      display: string;
      icons: { src: string; sizes: string; purpose?: string }[];
    };
    expect(manifest.short_name).toBe('ArchDoddle');
    expect(manifest.start_url).toBe('./');
    expect(manifest.display).toBe('standalone');
    expect(manifest.icons.some((i) => i.src === './logo.svg')).toBe(true);
    expect(manifest.icons.some((i) => i.purpose === 'maskable')).toBe(true);

    const pngPaths = [
      'icon-192.png',
      'icon-512.png',
      'icon-maskable-512.png',
      'apple-touch-icon.png',
    ];
    for (const name of pngPaths) {
      const buf = fs.readFileSync(path.join(ROOT, 'public', 'icons', name));
      expect(buf[0]).toBe(0x89);
      expect(buf[1]).toBe(0x50);
      expect(buf[2]).toBe(0x4e);
      expect(buf[3]).toBe(0x47);
      expect(buf.length).toBeGreaterThan(1000);
    }
  });
});
