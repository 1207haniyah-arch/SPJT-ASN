-- ============================================================================
-- 10_demo_seed.sql — DATA DUMMY untuk demo / portofolio (opsional)
-- Seluruh nama OPD, pemilik, dan nomor polisi di bawah ini FIKTIF.
-- Jalankan setelah 01–06. Tanggal dibuat relatif terhadap current_date,
-- sehingga dashboard selalu menampilkan kendaraan yang masuk periode SPJT.
-- ============================================================================

insert into opd (nama_opd, alamat, kategori) values
  ('Dinas Contoh Pendidikan',           'Jl. Contoh No. 1, Samarinda',  'Pemerintah Provinsi Kalimantan Timur'),
  ('Dinas Contoh Kesehatan',            'Jl. Melati No. 12, Samarinda', 'Pemerintah Provinsi Kalimantan Timur'),
  ('Badan Contoh Perencanaan Daerah',   'Jl. Kenanga No. 8, Samarinda', 'Pemerintah Provinsi Kalimantan Timur'),
  ('Dinas Contoh Pekerjaan Umum',       'Jl. Anggrek No. 21, Samarinda','Pemerintah Provinsi Kalimantan Timur'),
  ('Dinas Contoh Perhubungan Kota',     'Jl. Cempaka No. 5, Samarinda', 'Pemerintah Kota Samarinda'),
  ('Dinas Contoh Lingkungan Hidup Kota','Jl. Mawar No. 17, Samarinda',  'Pemerintah Kota Samarinda'),
  ('Kecamatan Contoh Utara',            'Jl. Dahlia No. 3, Samarinda',  'Pemerintah Kota Samarinda'),
  ('Kecamatan Contoh Seberang',         'Jl. Seroja No. 9, Samarinda',  'Pemerintah Kota Samarinda');

with nama(n) as (
  select unnest(array['Andi Pratama','Budi Santoso, S.E.','Citra Lestari, S.Pd.','Dewi Kusuma','Eko Saputra, S.T.',
    'Fitri Utami','Gilang Permana','Hendra Wijaya, S.H.','Indah Maharani','Joko Nugroho','Kurnia Halim','Lina Rahman, S.Kom.'])
), merk(k, m, md, j) as (
  values (0,'HONDA','BEAT','Sepeda Motor'),(1,'YAMAHA','NMAX','Sepeda Motor'),(2,'TOYOTA','AVANZA 1.5 G','Minibus'),
         (3,'MITSUBISHI','XPANDER 1.5','Minibus'),(4,'TOYOTA','FORTUNER 2.4','Jeep'),(5,'SUZUKI','ERTIGA GL','Minibus')
), gen as (
  select g, o.id as opd_id,
    (select n from nama offset (g % 12) limit 1) as pemilik,
    mk.m, mk.md, mk.j,
    (g * 37 % 9000 + 1000) as no
  from generate_series(1, 160) g
  join merk mk on mk.k = g % 6
  join lateral (select id from opd order by nama_opd offset (g % 8) limit 1) o on true
)
insert into kendaraan (nomor_polisi, nomor_polisi_display, opd_id, plat, nama_pemilik, jenis, merk, model, tahun, jatuh_tempo, status)
select 'KT' || no || chr(65 + g % 26) || chr(65 + (g * 7) % 26),
       'KT ' || no || ' ' || chr(65 + g % 26) || chr(65 + (g * 7) % 26),
       opd_id, 'KT', pemilik,
       j, m, md,
       2012 + g % 14,
       current_date + ((g * 53) % 420 - 180),   -- campuran: sudah lewat, masuk periode SPJT, dan masih lama
       case when g % 23 = 0 then 'Dijual'::status_kendaraan else 'Aktif'::status_kendaraan end
from gen;

-- sebagian kendaraan sudah membayar untuk masa pajak berjalan
insert into transaksi_pembayaran (kendaraan_id, tanggal_bayar, masa_pajak_periode, pokok_pkb, swdkllj, total)
select id, jatuh_tempo - 10, jatuh_tempo,
       case when jenis = 'Sepeda Motor' then 250000 else 2400000 end,
       case when jenis = 'Sepeda Motor' then 35000 else 143000 end,
       null
from kendaraan
where jatuh_tempo < current_date and (hashtext(nomor_polisi) % 3) = 0;

update pengaturan_template set
  nama_pengirim = 'Nama Pejabat (Contoh)', nip_pengirim = '00000000 000000 0 000',
  nama_kepala_uptd = 'Nama Kepala UPTD (Contoh)', nip_kepala_uptd = '00000000 000000 0 000';
