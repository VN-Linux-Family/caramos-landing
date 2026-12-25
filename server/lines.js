// The lines of CaramOS that the site offers for download. VERSION (server/release.js) is the newest line: the buttons
// of the page and /tai/<edition>. A line kept beside it gets /tai/<line>/<edition>, for computers that the newest line
// leaves behind: CaramOS 1.7 stays for NVIDIA cards that need the driver 470 or older (Kepler: GT 710, GT 730 and the
// like), which Ubuntu 26.04 no longer has, and is supported with Linux Mint 22.3 until April 2029.
//
// THE SWITCH. `version: null` keeps the line closed: /tai/1.7/<edition> answers 404, and no page names it. On the day
// of CaramOS 2.0 (plan-m27/site-report.md, "Ngày phát hành 2.0"): VERSION becomes '2.0.0' in server/release.js and the
// version of 1.7 that people should install stands here, e.g. '1.7.0.3'. Its ISO must be on SourceForge; R2 keeps
// only the highest ISO of 1.x (tools/release/r2_keep.py of CaramOS), so the version here is that one, or /tai/1.7 goes to
// SourceForge.
import { VERSION } from './release.js';

export const KEPT = {
  '1.7': {
    version: null,
    series: 'noble',
    mint: '22.3',
    ubuntu: '24.04',
    supportedUntil: '2029-04',
  },
};

// The version of a kept line, or null when the line is closed, unknown, or would be the newest line itself.
export function keptVersion(line) {
  if (!Object.hasOwn(KEPT, line)) return null;
  const { version } = KEPT[line];
  if (!version || version === VERSION || !version.startsWith(`${line}.`)) return null;
  return version;
}
