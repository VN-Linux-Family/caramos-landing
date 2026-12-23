-- At how many percent a CaramOS release is open (server/rollout.js). From caramos-ota 1.7.0 on, a computer asks
-- GET /api/rollout?release=<release> before it takes a new version, and takes it when its own fixed number (0 to 99)
-- is below the percentage. A release without a row is open to every computer (100); 0 stops it.
--   release     exactly as the computers ask, e.g. '1.7.0.2' or '1.7.0~test5'; compared as text, so '1.7.0' and
--               '1.7.0.0' are two releases
--   percent     a whole number from 0 to 100
--   changed_by  who changed the row last: the account signed in at /quan-tri, or 'lệnh tải lên' (POST /api/rollout,
--               the upload command, which can only create a 5% row)
--   changed_at  when, UTC, "YYYY-MM-DDTHH:MM:SSZ"
-- Apply this migration to a database before the code that reads it is deployed there.
CREATE TABLE IF NOT EXISTS rollout (
  release TEXT PRIMARY KEY CHECK (length(release) BETWEEN 1 AND 32),
  percent INTEGER NOT NULL CHECK (typeof(percent) = 'integer' AND percent BETWEEN 0 AND 100),
  changed_by TEXT NOT NULL,
  changed_at TEXT NOT NULL
) WITHOUT ROWID;

-- Every change of a row, deletions too, newest last: old_percent NULL means the row was made, new_percent NULL that it
-- was deleted (which opens the release to every computer).
CREATE TABLE IF NOT EXISTS rollout_changes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  release TEXT NOT NULL,
  old_percent INTEGER CHECK (old_percent IS NULL OR (typeof(old_percent) = 'integer' AND old_percent BETWEEN 0 AND 100)),
  new_percent INTEGER CHECK (new_percent IS NULL OR (typeof(new_percent) = 'integer' AND new_percent BETWEEN 0 AND 100)),
  changed_by TEXT NOT NULL,
  changed_at TEXT NOT NULL
);
