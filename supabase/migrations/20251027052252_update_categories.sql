/*
  # Update Categories

  Replace default categories with campus-specific ones:
  - Library
  - Sports  
  - Hostel
  - Department
  - Workshops
*/

-- Delete old categories and reset sequences
DELETE FROM categories WHERE name IN ('Food', 'Study', 'Event', 'Admin', 'Hangout');

-- Insert new campus categories
INSERT INTO categories (name, icon, color) VALUES
  ('Library', 'book-open', '#3b82f6'),
  ('Sports', 'dumbbell', '#10b981'),
  ('Hostel', 'home', '#ec4899'),
  ('Department', 'building-2', '#f59e0b'),
  ('Workshops', 'wrench', '#8b5cf6')
ON CONFLICT (name) DO NOTHING;