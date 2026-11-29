ALTER TABLE tasks
 ADD COLUMN recurrence TEXT NOT NULL DEFAULT 'none'
 CHECK (recurrence IN ('none', 'daily', 'weekly', 'monthly'));
