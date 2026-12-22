import LayananKontenEditor from '@/components/admin/cms/LayananKontenEditor';
import { getSiteContentUncached } from '@/lib/cms/server';
import { isSupabaseAdminWriteConfigured } from '@/lib/supabase';

export default async function AdminKontenLayananPage() {
  const initialData = await getSiteContentUncached('layanan');
  const supabaseConfigured = isSupabaseAdminWriteConfigured();

  return (
    <LayananKontenEditor
      initialData={initialData}
      supabaseConfigured={supabaseConfigured}
    />
  );
}
