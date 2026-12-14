import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = "https://gotvmxuigbblvhznuuhr.supabase.co";
const SUPABASE_KEY = "sb_publishable_T_HjT-Lzz5GFmiKZGF2R4A_-A2x64Tl";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
export { supabase };
