import KarirKontenEditor from '@/components/admin/cms/KarirKontenEditor';
import { getSiteContentUncached } from '@/lib/cms/server';
import { isSupabaseAdminWriteConfigured } from '@/lib/supabase';

export default async function AdminKontenKarirPage() {
  const initialData = await getSiteContentUncached('karir');
  const supabaseConfigured = isSupabaseAdminWriteConfigured();

  return (
    <KarirKontenEditor
      initialData={initialData}
      supabaseConfigured={supabaseConfigured}
    />
  );
}
