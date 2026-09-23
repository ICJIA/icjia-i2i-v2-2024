// One switch for the visible captions under pictures.
//
// Built 2026-09-22 (a caption under every picture from the content system:
// the media library's caption field, else the alt text) and switched OFF the
// same day at i2i's request. Alt text is untouched either way — it is what
// screen readers use and what the accessibility assessment verifies.
//
// To show captions again, set this to true and rebuild. Every picture path
// (CmsImage, the gallery's full-size photo, the detail-page hero logo, and
// pictures inside CMS-written text) reads this one value.
export const SHOW_CAPTIONS = false;
