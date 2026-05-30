'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

// 1. UPDATE TIPE: Tambahkan 'kelas' di dalam objek users
type Riwayat = {
  id: number;
  id_user: string;
  id_materi: string;
  skor: string;
  created_at: string;
  jawaban_essay: string;
  users?: { nama: string; kelas: string }; // <-- Tambah kelas di sini
  materi?: { judul: string };
};

export default function RiwayatPage() {
  const [riwayatList, setRiwayatList] = useState<Riwayat[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRiwayat();
  }, []);

  const fetchRiwayat = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('riwayat_quiz')
      .select(`
        *,
        users ( nama, kelas ), 
        materi ( judul )
      `) // <-- 2. UPDATE QUERY: Minta Supabase ambil 'kelas' juga
      .order('id', { ascending: false });

    if (error) {
      console.error('Error fetching riwayat:', error);
    } else {
      setRiwayatList(data as Riwayat[]);
    }
    setLoading(false);
  };

  const handleDelete = async (id: number) => {
    const konfirmasi = window.confirm("Yakin ingin menghapus riwayat kuis ini?");
    if (!konfirmasi) return;

    const { error } = await supabase
      .from('riwayat_quiz')
      .delete()
      .eq('id', id);

    if (error) {
      alert("Gagal menghapus riwayat!");
      console.error(error);
    } else {
      alert("Riwayat berhasil dihapus!");
      setRiwayatList(riwayatList.filter((riwayat) => riwayat.id !== id));
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Riwayat & Jawaban Kuis Siswa</h2>
        <button 
          onClick={fetchRiwayat}
          className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-200 transition-colors"
        >
          Refresh Data
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50/80">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Nama Siswa</th>
                {/* 3. UPDATE HEADER TABEL: Tambah kolom Kelas */}
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Kelas</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Materi Ujian</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Skor PG</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Jawaban Essay</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                    Memuat data riwayat...
                  </td>
                </tr>
              ) : riwayatList.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                    Belum ada siswa yang mengerjakan kuis.
                  </td>
                </tr>
              ) : (
                riwayatList.map((riwayat) => (
                  <tr key={riwayat.id} className="hover:bg-gray-50/80 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-indigo-600">
                      {riwayat.users?.nama || `User ID: ${riwayat.id_user || '-'}`}
                    </td>
                    {/* 4. UPDATE ISI TABEL: Tampilkan data kelas */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {riwayat.users?.kelas || '-'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-700">
                      {riwayat.materi?.judul || `Materi ID: ${riwayat.id_materi || '-'}`}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-bold text-sm">
                        {riwayat.skor || '0'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {riwayat.jawaban_essay ? (
                        <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 whitespace-pre-wrap text-sm">
                          {riwayat.jawaban_essay}
                        </div>
                      ) : (
                        <span className="text-gray-400 italic">Tidak ada soal essay</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => handleDelete(riwayat.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-md text-sm font-medium transition-colors shadow-sm"
                      >
                        Hapus
                      </button>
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