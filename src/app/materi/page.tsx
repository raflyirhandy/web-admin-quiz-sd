'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

type Materi = {
  id: number;
  judul: string;
  kategori: string;
  deskripsi: string;
  file_pdf: string;
};

export default function MateriPage() {
  const [materiList, setMateriList] = useState<Materi[]>([]);
  const [loading, setLoading] = useState(true);

  const [judul, setJudul] = useState('');
  const [kategori, setKategori] = useState('');
  const [deskripsi, setDeskripsi] = useState('');
  const [filePdf, setFilePdf] = useState('');

  useEffect(() => {
    fetchMateri();
  }, []);

  const fetchMateri = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('materi')
      .select('*')
      .order('id', { ascending: false });

    if (error) {
      console.error('Error fetching materi:', error);
      alert('Gagal mengambil data materi. Pastikan tabel "materi" sudah ada di Supabase.');
    } else {
      setMateriList(data || []);
    }
    setLoading(false);
  };

  const handleAddMateri = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const { data, error } = await supabase
      .from('materi')
      .insert([
        { judul, kategori, deskripsi, file_pdf: filePdf }
      ])
      .select();

    if (error) {
      console.error('Error inserting materi:', error);
      alert('Gagal menambah materi!');
    } else if (data) {
      setMateriList([data[0], ...materiList]);
      
      setJudul('');
      setKategori('');
      setDeskripsi('');
      setFilePdf('');
      alert('Materi berhasil ditambahkan!');
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Kelola Materi</h2>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Tambah Materi Baru</h3>
        <form onSubmit={handleAddMateri} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Judul Materi</label>
              <input
                type="text"
                required
                value={judul}
                onChange={(e) => setJudul(e.target.value)}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                placeholder="Contoh: Belajar Next.js"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
              <input
                type="text"
                required
                value={kategori}
                onChange={(e) => setKategori(e.target.value)}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                placeholder="Contoh: Pemrograman Web"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
            <textarea
              required
              rows={3}
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              placeholder="Deskripsi singkat tentang materi ini..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">URL File PDF (Opsional)</label>
            <input
              type="url"
              value={filePdf}
              onChange={(e) => setFilePdf(e.target.value)}
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              placeholder="https://contoh.com/file.pdf"
            />
          </div>
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="bg-indigo-600 text-white px-6 py-2.5 rounded-lg hover:bg-indigo-700 active:bg-indigo-800 transition-colors focus:ring-4 focus:ring-indigo-100 font-medium shadow-sm"
            >
              Simpan Materi
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50/80">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">ID</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Judul & Kategori</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Deskripsi</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">File PDF</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-gray-500">
                    <div className="flex justify-center items-center gap-2">
                      <div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                      Memuat data...
                    </div>
                  </td>
                </tr>
              ) : materiList.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-gray-500">
                    Belum ada data materi. Silakan tambah materi baru di atas.
                  </td>
                </tr>
              ) : (
                materiList.map((materi) => (
                  <tr key={materi.id} className="hover:bg-gray-50/80 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-medium">
                      #{materi.id}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-gray-900">{materi.judul}</div>
                      <div className="text-sm text-gray-500 mt-0.5">{materi.kategori}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-600 line-clamp-2 max-w-md">{materi.deskripsi}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {materi.file_pdf ? (
                        <a 
                          href={materi.file_pdf} 
                          target="_blank" 
                          rel="noreferrer"
                          className="inline-flex items-center text-indigo-600 hover:text-indigo-800 text-sm font-medium bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-md transition-colors"
                        >
                          Buka PDF
                        </a>
                      ) : (
                        <span className="text-gray-400 text-sm italic">Kosong</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
