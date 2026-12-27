// Notices as /quan-tri stores them, one for each way of reaching one line or one state of the move to CaramOS 2. The
// computers' answer to them (old-computers.json) was made by the code of each caramos-ota release tag
// (scripts/old-computers.py); server/old-computers.test.mjs checks both.
const base = {
  level: 'info', title_vi: 'Tiêu đề', body_vi: 'Nội dung', title_en: '', body_en: '', editions: 'all', min_version: '',
  max_version: '', condition: 'all', audience: '', link_url: '', link_label_vi: '', link_label_en: '',
  starts_at: '2026-12-01T00:00:00Z', ends_at: '', active: 1,
};

export const noticeRows = [
  { ...base, id: 1 },                                                            // every computer
  { ...base, id: 2, max_version: '1.999' },                                      // line 1.x (LINES[1])
  { ...base, id: 3, min_version: '2.0' },                                        // line 2.x (LINES[2])
  { ...base, id: 4, audience: 'up-ready', max_version: '1.999' },                // 1.7 computers whose look is clean
  { ...base, id: 5, audience: 'up-blocked', max_version: '1.999' },
  { ...base, id: 6, audience: 'up-byhand' },
  { ...base, id: 7, audience: 'upgraded', min_version: '2.0' },                  // 2.x computers that came by upgrade
  { ...base, id: 8, max_version: '1.999', condition: 'update-waiting' },         // line 1.x with an older condition
  { ...base, id: 9, min_version: '1.7', max_version: '1.999', editions: 'xfce' }, // 1.7 Xfce only
];
