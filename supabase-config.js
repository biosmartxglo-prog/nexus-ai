import { createClient } from
"https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL =
"https://qkdqoxgncpeoskobbvas.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
"sb_publishable_P7RmqVzlzbGNB5T1iqZgYQ_orpxYXPB";

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);
