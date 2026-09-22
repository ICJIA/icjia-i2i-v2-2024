import { describe, expect, it } from 'vitest';
import { separateAtPropertyBlocks, splitAtProperty } from '../../src/integrations/checkerFriendlyCss';

// Siteimprove's engine rejects a whole style block that contains an @property
// rule; a separate block for those rules keeps every other rule readable.
describe('checker-friendly CSS: @property rules get their own style block', () => {
  it('splits the @property rules out, keeping everything else in order', () => {
    const css =
      '@layer base{a{color:red}}@property --tw-x{syntax:"*";inherits:false}.b{color:blue}' +
      '\n@property --tw-y{syntax:"*";inherits:false;initial-value:solid}.site-footer a{color:#fff}';
    expect(splitAtProperty(css)).toEqual({
      rest: '@layer base{a{color:red}}.b{color:blue}\n.site-footer a{color:#fff}',
      props: '@property --tw-x{syntax:"*";inherits:false}@property --tw-y{syntax:"*";inherits:false;initial-value:solid}',
    });
  });
  it('turns one inline block into two, the second holding only the registrations', () => {
    const html = '<head><style>.a{color:red}@property --tw-x{syntax:"*";inherits:false}.b{color:blue}</style></head>';
    expect(separateAtPropertyBlocks(html)).toBe(
      '<head><style>.a{color:red}.b{color:blue}</style><style>@property --tw-x{syntax:"*";inherits:false}</style></head>',
    );
  });
  it('leaves a block without @property untouched', () => {
    const html = '<style>.a{color:red}</style>';
    expect(separateAtPropertyBlocks(html)).toBe(html);
    expect(splitAtProperty('.a{color:red}')).toEqual({ rest: '.a{color:red}', props: '' });
  });
});
