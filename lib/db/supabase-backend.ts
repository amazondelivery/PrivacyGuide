import 'server-only';

import { createClient } from '@supabase/supabase-js';

const supabase = createClient(process.env.PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SECRET_KEY!);

// get all guides
export async function getAllGuides() {
    return supabase
        .from("guides")
        .select("*")
        .order("created_at", { ascending: true });
}

// get single guide by ID
export async function getGuideById(id: string) {
    return supabase
        .from("guides")
        .select("*")
        .eq('id', id)
        .single()
}



