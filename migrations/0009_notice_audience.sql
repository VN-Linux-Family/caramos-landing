-- CaramOS 2.x beside 1.x, part 1 of 2 (part 2: 0010_two_lines.sql). Only a new column: code of before reads the
-- table as before. Apply it before the code that reads it is deployed.

-- Notices for computers in one state of the move (server/notices.js). '' is every computer the other columns name.
-- The computers get it as their "condition": caramos-ota up to 1.7.0.2 knows only all, update-waiting and
-- update-failing and leaves a notice with any other condition out, so these reach only the computers that know them.
--   up-ready    the daily look found nothing that stops (the caramos-ota of 1.x with the offer)
--   up-blocked  the daily look found something that stops (the caramos-ota of 1.x with the offer)
--   up-byhand   Linux Mint's own tool moved the computer (the caramos-ota of 1.x with the offer)
--   upgraded    the computer came to 2.x by the upgrade, not by an installation (caramos-ota 2.x)
ALTER TABLE notices ADD COLUMN audience TEXT NOT NULL DEFAULT '' CHECK (audience IN ('', 'up-ready', 'up-blocked', 'up-byhand', 'upgraded'));
