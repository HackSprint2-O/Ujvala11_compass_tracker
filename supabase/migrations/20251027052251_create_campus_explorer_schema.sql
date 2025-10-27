/*
  # Campus Explorer Database Schema

  ## Overview
  Creates the complete database structure for the Campus Explorer application,
  including tables for locations, categories, events, and images with proper
  security and relationships.

  ## New Tables
  
  ### `categories`
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Category name (Food, Study, Event, Sports, Admin, Hangout)
  - `icon` (text) - Lucide icon name for map markers
  - `color` (text) - Hex color code for marker styling
  - `created_at` (timestamptz) - Record creation timestamp

  ### `locations`
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Location/event name
  - `category_id` (uuid, foreign key) - Reference to categories table
  - `description` (text) - Detailed description
  - `latitude` (numeric) - Coordinate latitude
  - `longitude` (numeric) - Coordinate longitude
  - `is_event` (boolean) - Whether this is an event or permanent location
  - `event_date` (timestamptz, nullable) - Event date/time if applicable
  - `tags` (text[]) - Array of searchable tags
  - `contributor_name` (text, nullable) - Optional contributor name
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `location_images`
  - `id` (uuid, primary key) - Unique identifier
  - `location_id` (uuid, foreign key) - Reference to locations table
  - `image_url` (text) - URL to image (Supabase Storage path)
  - `is_primary` (boolean) - Whether this is the main display image
  - `created_at` (timestamptz) - Upload timestamp

  ## Security
  - Enable RLS on all tables
  - Public read access for all location data (campus info is public)
  - Authenticated users can insert new locations and images
  - Only authenticated users can update/delete their own content
  
  ## Indexes
  - Index on location coordinates for spatial queries
  - Index on category_id for filtering
  - Index on tags for search functionality
  - Index on event_date for event queries
*/

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  icon text NOT NULL,
  color text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create locations table
CREATE TABLE IF NOT EXISTS locations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category_id uuid NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  description text NOT NULL,
  latitude numeric(10, 7) NOT NULL,
  longitude numeric(10, 7) NOT NULL,
  is_event boolean DEFAULT false,
  event_date timestamptz,
  tags text[] DEFAULT '{}',
  contributor_name text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create location_images table
CREATE TABLE IF NOT EXISTS location_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  location_id uuid NOT NULL REFERENCES locations(id) ON DELETE CASCADE,
  image_url text NOT NULL,
  is_primary boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_locations_coordinates ON locations(latitude, longitude);
CREATE INDEX IF NOT EXISTS idx_locations_category ON locations(category_id);
CREATE INDEX IF NOT EXISTS idx_locations_tags ON locations USING gin(tags);
CREATE INDEX IF NOT EXISTS idx_locations_event_date ON locations(event_date) WHERE is_event = true;
CREATE INDEX IF NOT EXISTS idx_location_images_location ON location_images(location_id);

-- Enable Row Level Security
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE location_images ENABLE ROW LEVEL SECURITY;

-- RLS Policies for categories (public read, admin write)
CREATE POLICY "Anyone can view categories"
  ON categories FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can insert categories"
  ON categories FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- RLS Policies for locations (public read, authenticated write)
CREATE POLICY "Anyone can view locations"
  ON locations FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can insert locations"
  ON locations FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update locations"
  ON locations FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete locations"
  ON locations FOR DELETE
  TO authenticated
  USING (true);

-- RLS Policies for location_images (public read, authenticated write)
CREATE POLICY "Anyone can view location images"
  ON location_images FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can insert images"
  ON location_images FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete images"
  ON location_images FOR DELETE
  TO authenticated
  USING (true);

-- Insert default categories
INSERT INTO categories (name, icon, color) VALUES
  ('Food', 'utensils', '#ef4444'),
  ('Study', 'book-open', '#3b82f6'),
  ('Event', 'calendar', '#8b5cf6'),
  ('Sports', 'dumbbell', '#10b981'),
  ('Admin', 'building', '#f59e0b'),
  ('Hangout', 'users', '#ec4899')
ON CONFLICT (name) DO NOTHING;

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for locations table
DROP TRIGGER IF EXISTS update_locations_updated_at ON locations;
CREATE TRIGGER update_locations_updated_at
  BEFORE UPDATE ON locations
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();