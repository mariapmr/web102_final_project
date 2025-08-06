import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://mrzscpovuypsocamgjsr.supabase.co';

const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1yenNjcG92dXlwc29jYW1nanNyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ0NDQ0NDksImV4cCI6MjA3MDAyMDQ0OX0.SC-7SF533O2psdyb5Z8EYVuxR5E5xNzaAd8MZgXG0Y0';

export const supabase = createClient(supabaseUrl, supabaseKey);