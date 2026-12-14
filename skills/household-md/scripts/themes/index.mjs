// Theme registry. To add a theme: copy a theme file, give it a new id,
// import it here, and add the id to the "theme" enum in both schema files.

import calm from './calm.mjs';
import almanac from './almanac.mjs';
import blueprint from './blueprint.mjs';
import label from './label.mjs';
import noticeboard from './noticeboard.mjs';

export const THEMES = Object.fromEntries([calm, almanac, blueprint, label, noticeboard].map((t) => [t.id, t]));
export const THEME_IDS = Object.keys(THEMES);
export const DEFAULT_THEME = 'calm';
