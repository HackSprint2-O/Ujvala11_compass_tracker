import { config } from 'dotenv';
import { createClient } from '@supabase/supabase-js';

// Load environment variables from .env.local
config({ path: '.env.local' });

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase credentials in .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function runMigration() {
  try {
    console.log('Creating database schema...');

    // Try to insert a test location to see if tables exist
    const { error: testError } = await supabase
      .from('locations')
      .select('id')
      .limit(1);

    if (testError && testError.message.includes('relation "public.locations" does not exist')) {
      console.log('Tables do not exist. Please run the SQL migration manually in your Supabase dashboard.');
      console.log('Go to https://supabase.com/dashboard/project/voxygotjkkomzezekeet/sql');
      console.log('And execute the SQL from: compass_tracker/supabase/migrations/20251027052251_create_campus_explorer_schema.sql');
      process.exit(1);
    }

    console.log('✅ Database tables already exist!');
    console.log('Testing location insertion...');

    // Test inserting a location
    const { data: testLocation, error: insertError } = await supabase
      .from('locations')
      .insert({
        name: 'Test Location',
        category_id: '00000000-0000-0000-0000-000000000001', // This will fail if categories don't exist
        description: 'Test description',
        latitude: 40.7128,
        longitude: -74.006,
        is_event: false,
        tags: ['test'],
        contributor_name: 'Test User',
      })
      .select()
      .single();

    if (insertError) {
      console.error('❌ Location insertion failed:', insertError.message);
      if (insertError.message.includes('violates foreign key constraint')) {
        console.log('Categories table may not have data. Please check your Supabase dashboard.');
      }
      process.exit(1);
    }

    // Clean up test location
    await supabase.from('locations').delete().eq('id', testLocation.id);

    console.log('✅ Location insertion works!');
    console.log('Database is ready for location uploads.');
  } catch (error) {
    console.error('❌ Migration failed:', error.message);
    process.exit(1);
  }
}

runMigration();