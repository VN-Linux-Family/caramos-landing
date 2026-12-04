-- Why a newer CaramOS version waits to install on a counted computer (server/active.js), from caramos-ota 1.5.4.2 on;
-- NULL when nothing waits, and for older computers. The reason of the last automatic try (caramos_ota.auto_update):
--   'no-network' the start-up update had no network, 'in-use' someone was logged in, 'battery', 'disk', 'metered',
--   'gave-up' (three starts without finishing), 'time-limit', 'failed-before', 'apt-busy', 'ota-busy',
--   'overlayroot' (a frozen drive), 'live', 'failed' (the try failed), 'other' (a code this site does not know yet).
-- It tells why computers keep reporting an old version (1.0.16 on 2026-12-04); it says nothing about who they are.
ALTER TABLE active_machines ADD COLUMN wait TEXT CHECK (wait IS NULL OR (length(wait) <= 32 AND wait NOT GLOB '*[^a-z-]*'));
