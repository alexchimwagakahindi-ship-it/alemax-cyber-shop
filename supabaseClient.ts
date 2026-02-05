import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://gxhbevdlmclilzazogia.supabase.co';
const supabaseAnonKey = 'sb_publishable_NZgumIpNPDBmHTMCA79Z8Q_bwEFMr2w';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);