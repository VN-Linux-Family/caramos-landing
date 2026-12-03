-- Where a counted computer is used (server/active.js), from caramos-ota 1.5.4.1 on; NULL for older computers.
--   setting  'home': no Computer Lab and no CaramOS Business role; 'school': in a Computer Lab (Phòng máy);
--            'business': in CaramOS Business (CaramOS Doanh nghiệp)
--   role     'teacher' or 'student' in a lab, 'admin' or 'employee' in a business; NULL at home
--   org      16 hex digits the computers of one lab, or of one business, share on one UTC day: a SHA-256 of the
--            lab's pairing code or the business admin's key fingerprint, salted with the day. It tells how many
--            computers one place has that day, and changes every day; it names no school, company or computer.
ALTER TABLE active_machines ADD COLUMN setting TEXT CHECK (setting IN ('home', 'school', 'business'));
ALTER TABLE active_machines ADD COLUMN role TEXT CHECK (role IN ('teacher', 'student', 'admin', 'employee'));
ALTER TABLE active_machines ADD COLUMN org TEXT CHECK (org IS NULL OR (length(org) = 16 AND org NOT GLOB '*[^0-9a-f]*'));
