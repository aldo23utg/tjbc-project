import LandingKontenEditor from '@/components/admin/cms/LandingKontenEditor';
import { getSiteContentUncached } from '@/lib/cms/server';
import { isSupabaseAdminWriteConfigured } from '@/lib/supabase';

export default async function AdminKontenPage() {
  const initialData = await getSiteContentUncached('landing');
  const supabaseConfigured = isSupabaseAdminWriteConfigured();

  return (
    <LandingKontenEditor
      initialData={initialData}
      supabaseConfigured={supabaseConfigured}
    />
  );
}
