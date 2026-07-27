import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://ltylkjtmncfeqnlkkmnv.supabase.co"
const supabaseAnonKey = "sb_publishable_eAKLGTFRKC2GhQ8Wcs2E1A_TH3vFH6z"

export const supabase = createClient(supabaseUrl, supabaseAnonKey)