import { createClient } from "@/lib/supabase/server";
import { Settings } from "lucide-react";

export const revalidate = 0;

export default async function PengaturanPage() {
  const supabase = createClient();
  const { data: pengaturan } = await supabase.from("pengaturan_template").select("*").limit(1).single();

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-xl font-bold">Pengaturan template SPJT</h1>
        <p className="text-sm text-muted">
          Kata-kata surat dan nama penandatangan yang dipakai setiap kali Generate SPJT.
        </p>
      </div>

      <form action="/api/pengaturan" method="post" className="panel">
        <div className="panel-head">
          <Settings size={16} className="text-primary-600" />
          Isi & penandatangan surat
        </div>
        <div className="p-5 space-y-5">
          <Field label="Isi surat (paragraf, gunakan ${nama_opd} dsb sebagai placeholder)">
            <textarea
              name="isi_surat"
              defaultValue={pengaturan?.isi_surat}
              rows={8}
              className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-200"
            />
          </Field>

          <Field label="Teks lampiran">
            <input name="lampiran_teks" defaultValue={pengaturan?.lampiran_teks} className="w-full border border-line rounded-lg px-3 py-2 text-sm" />
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Nama pengirim (Kepala)">
              <input name="nama_pengirim" defaultValue={pengaturan?.nama_pengirim} className="w-full border border-line rounded-lg px-3 py-2 text-sm" />
            </Field>
            <Field label="NIP pengirim">
              <input name="nip_pengirim" defaultValue={pengaturan?.nip_pengirim} className="w-full border border-line rounded-lg px-3 py-2 text-sm" />
            </Field>
            <Field label="Nama Kepala UPTD PPRD Samarinda">
              <input name="nama_kepala_uptd" defaultValue={pengaturan?.nama_kepala_uptd} className="w-full border border-line rounded-lg px-3 py-2 text-sm" />
            </Field>
            <Field label="NIP Kepala UPTD">
              <input name="nip_kepala_uptd" defaultValue={pengaturan?.nip_kepala_uptd} className="w-full border border-line rounded-lg px-3 py-2 text-sm" />
            </Field>
            <Field label="Nama Penanggungjawab Jasa Raharja">
              <input name="nama_pj_jasaraharja" defaultValue={pengaturan?.nama_pj_jasaraharja} className="w-full border border-line rounded-lg px-3 py-2 text-sm" />
            </Field>
            <Field label="NPP Penanggungjawab Jasa Raharja">
              <input name="npp_pj_jasaraharja" defaultValue={pengaturan?.npp_pj_jasaraharja} className="w-full border border-line rounded-lg px-3 py-2 text-sm" />
            </Field>
          </div>

          <button className="bg-primary-600 text-white text-sm rounded-lg px-4 py-2 hover:bg-primary-700">
            Simpan pengaturan
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-sm text-muted block mb-1.5">{label}</label>
      {children}
    </div>
  );
}
