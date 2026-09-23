import { afterEach, describe, expect, it } from 'vitest';
import { isLiveSiteBuild } from '../../src/lib/buildContext';

describe('isLiveSiteBuild', () => {
  const saved = process.env['CONTEXT'];
  afterEach(() => {
    if (saved === undefined) delete process.env['CONTEXT'];
    else process.env['CONTEXT'] = saved;
  });

  it('is true only for the build Netlify runs for i2i.illinois.gov', () => {
    process.env['CONTEXT'] = 'production';
    expect(isLiveSiteBuild()).toBe(true);
  });

  it('is false on the draft, deploy previews and local builds', () => {
    for (const context of ['branch-deploy', 'deploy-preview', 'dev', '']) {
      process.env['CONTEXT'] = context;
      expect(isLiveSiteBuild(), `CONTEXT=${context}`).toBe(false);
    }
    delete process.env['CONTEXT'];
    expect(isLiveSiteBuild()).toBe(false);
  });
});
