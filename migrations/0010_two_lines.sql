-- CaramOS 2.x beside 1.x, part 2 of 2: what the computers of each line report, and the offer to move 1.7 computers
-- to 2.x. Only new columns and new tables: nothing that is there changes, and code of before this migration reads the
-- database as before. Apply it before the code that reads it is deployed.

-- What a counted computer adds to its daily report (server/active.js), from the caramos-ota of 1.x with the offer on; NULL for older
-- computers and whenever it is not sent.
--   series   the Ubuntu series the computer runs: 'noble' (CaramOS 1.x, Linux Mint 22.3), 'resolute' (CaramOS 2.x,
--            Linux Mint 27), or 'other' for a name this site does not know yet. A 1.7 computer that Linux Mint's own
--            tool moved reports 'resolute' with a 1.7 version.
--   up       what the daily look before an upgrade found (the caramos-ota of 1.x with the offer, only while the offer asks for it):
--            the codes, sorted, one space between them, '' when it found nothing that speaks against the upgrade.
--            Unknown codes are kept as 'other'.
--   upgrade  how the last upgrade to 2.x ended, for 30 days after it: a result code of caramos-upgrade (endings.py),
--            for example 'upgraded', 'half', 'no-way-back', or 'went-back' after the way back was taken.
ALTER TABLE active_machines ADD COLUMN series TEXT CHECK (series IS NULL OR (length(series) BETWEEN 1 AND 16 AND series NOT GLOB '*[^a-z]*'));
ALTER TABLE active_machines ADD COLUMN up TEXT CHECK (up IS NULL OR (length(up) <= 400 AND up NOT GLOB '*[^a-z0-9 -]*'));
ALTER TABLE active_machines ADD COLUMN upgrade TEXT CHECK (upgrade IS NULL OR (length(upgrade) BETWEEN 1 AND 32 AND upgrade NOT GLOB '*[^a-z0-9-]*'));

-- The offer to move computers of one line to the next (server/offer.js): GET /api/upgrade-offer?to=2. No row means
-- that nothing is offered, and nothing is looked at: unlike a rollout row, a missing row closes.
--   target      the line the computers are invited to, '2'
--   look        1: the computers of the line before run the daily look and report its codes; nothing is shown to anybody
--   volunteers  1: the computers whose owner has asked for it on that computer (a lab, the test computer) see the offer
--   percent     0 to 100: the offer is shown to the computers whose fixed number (0 to 99, the one of the rollout) is
--               below it, if their look found nothing that stops
--   changed_by, changed_at   as in rollout
CREATE TABLE IF NOT EXISTS upgrade_offer (
  target TEXT PRIMARY KEY CHECK (length(target) BETWEEN 1 AND 8 AND target NOT GLOB '*[^0-9]*'),
  look INTEGER NOT NULL DEFAULT 0 CHECK (look IN (0, 1)),
  volunteers INTEGER NOT NULL DEFAULT 0 CHECK (volunteers IN (0, 1)),
  percent INTEGER NOT NULL DEFAULT 0 CHECK (typeof(percent) = 'integer' AND percent BETWEEN 0 AND 100),
  changed_by TEXT NOT NULL,
  changed_at TEXT NOT NULL
) WITHOUT ROWID;

-- Every change of the offer, newest last: what it was before ('' when there was no row) and after ('' when it was
-- deleted), each as "look volunteers percent", for example "1 1 5".
CREATE TABLE IF NOT EXISTS upgrade_offer_changes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  target TEXT NOT NULL,
  before TEXT NOT NULL,
  after TEXT NOT NULL,
  changed_by TEXT NOT NULL,
  changed_at TEXT NOT NULL
);
