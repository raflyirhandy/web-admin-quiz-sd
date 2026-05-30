'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

type Materi = {
  id: number;
  judul: string;
};

type Quiz = {
  id: number;
  id_materi: number;
  pertanyaan: string;
  pilihan_a: string;
  pilihan_b: string;
  pilihan_c: string;
  pilihan_d: string;
  jawaban_benar: string;
  tipe: string;
  materi?: { judul: string };
};

export default function QuizPage() {
  const [quizList, setQuizList] = useState<Quiz[]>([]);
  const [materiList, setMateriList] = useState<Materi[]>([]);
  const [loading, setLoading] = useState(true);

  const [idMateri, setIdMateri] = useState('');
  const [pertanyaan, setPertanyaan] = useState('');
  const [pilihanA, setPilihanA] = useState('');
  const [pilihanB, setPilihanB] = useState('');
  const [pilihanC, setPilihanC] = useState('');
  const [pilihanD, setPilihanD] = useState('');
  const [jawabanBenar, setJawabanBenar] = useState('a');
  const [tipe, setTipe] = useState('pg'); // Default jadi 'pg'

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    
    const { data: materiData } = await supabase
      .from('materi')
      .select('id, judul')
      .order('id', { ascending: false });
      
    if (materiData) setMateriList(materiData);

    const { data: quizData, error } = await supabase
      .from('quiz')
      .select(`
        *,
        materi (
          judul
        )
      `)
      .order('id', { ascending: false });

    if (error) {
      console.error('Error fetching quiz:', error);
    } else {
      setQuizList(quizData as unknown as Quiz[]);
    }
    
    setLoading(false);
  };

  const handleAddQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!idMateri) return alert('Pilih materi terlebih dahulu!');

    // 1. Logika pemisahan antara PG dan Essay
    let teksJawabanBenar = "";
    let finalA = "";
    let finalB = "";
    let finalC = "";
    let finalD = "";

    if (tipe === "pg") {
      finalA = pilihanA;
      finalB = pilihanB;
      finalC = pilihanC;
      finalD = pilihanD;
      
      if (jawabanBenar === "a") teksJawabanBenar = pilihanA;
      else if (jawabanBenar === "b") teksJawabanBenar = pilihanB;
      else if (jawabanBenar === "c") teksJawabanBenar = pilihanC;
      else if (jawabanBenar === "d") teksJawabanBenar = pilihanD;
    } 
    // Kalau essay, variabel finalA-D dan teksJawabanBenar dibiarkan kosong/string kosong

    const payload = {
      id_materi: parseInt(idMateri),
      pertanyaan,
      pilihan_a: finalA,
      pilihan_b: finalB,
      pilihan_c: finalC,
      pilihan_d: finalD,
      jawaban_benar: teksJawabanBenar,
      tipe: tipe // Menggunakan state 'tipe' (bisa "pg" atau "essay")
    };

    const { data, error } = await supabase
      .from('quiz')
      .insert([payload])
      .select(`*, materi(judul)`);

    if (error) {
      console.error('Error insert quiz:', error);
      alert('Gagal menambah quiz!');
    } else if (data) {
      setQuizList([data[0] as unknown as Quiz, ...quizList]);
      
      setPertanyaan('');
      setPilihanA('');
      setPilihanB('');
      setPilihanC('');
      setPilihanD('');
      setJawabanBenar('a');
      // Tipe tidak di-reset biar admin gampang kalau mau input banyak essay
      alert('Quiz berhasil ditambahkan!');
    }
  };

  const handleDeleteQuiz = async (idQuiz: number) => {
    const konfirmasi = window.confirm("Yakin ingin menghapus soal ini?");
    if (!konfirmasi) return;

    const { error } = await supabase
      .from('quiz')
      .delete()
      .eq('id', idQuiz);

    if (error) {
      alert("Gagal menghapus kuis!");
      console.error(error);
    } else {
      alert("Kuis berhasil dihapus!");
      setQuizList(quizList.filter((quiz) => quiz.id !== idQuiz));
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Kelola Quiz</h2>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Tambah Soal Quiz Baru</h3>
        <form onSubmit={handleAddQuiz} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Pilih Materi Induk</label>
              <select
                required
                value={idMateri}
                onChange={(e) => setIdMateri(e.target.value)}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              >
                <option value="" disabled>-- Pilih Materi --</option>
                {materiList.map((m) => (
                  <option key={m.id} value={m.id}>{m.judul}</option>
                ))}
              </select>
            </div>

            {/* 2. Ubah Input Tipe Jadi Dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tipe Soal</label>
              <select
                required
                value={tipe}
                onChange={(e) => setTipe(e.target.value)}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              >
                <option value="pg">Pilihan Ganda</option>
                <option value="essay">Essay</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Pertanyaan</label>
            <textarea
              required
              rows={2}
              value={pertanyaan}
              onChange={(e) => setPertanyaan(e.target.value)}
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              placeholder="Masukkan soal pertanyaan di sini..."
            />
          </div>

          {/* 3. Menyembunyikan Pilihan Ganda & Kunci Jawaban jika tipe == essay */}
          {tipe === "pg" && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 bg-gray-50 p-4 rounded-lg border border-gray-100">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Pilihan A</label>
                  <input type="text" required value={pilihanA} onChange={(e) => setPilihanA(e.target.value)} className="w-full px-4 py-2 border border-gray-200 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Pilihan B</label>
                  <input type="text" required value={pilihanB} onChange={(e) => setPilihanB(e.target.value)} className="w-full px-4 py-2 border border-gray-200 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Pilihan C</label>
                  <input type="text" required value={pilihanC} onChange={(e) => setPilihanC(e.target.value)} className="w-full px-4 py-2 border border-gray-200 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Pilihan D</label>
                  <input type="text" required value={pilihanD} onChange={(e) => setPilihanD(e.target.value)} className="w-full px-4 py-2 border border-gray-200 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
              </div>

              <div className="md:w-1/3">
                <label className="block text-sm font-medium text-gray-700 mb-1">Jawaban Benar</label>
                <select
                  required
                  value={jawabanBenar}
                  onChange={(e) => setJawabanBenar(e.target.value)}
                  className="w-full px-4 py-2 bg-indigo-50 border border-indigo-100 text-indigo-700 font-semibold rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                >
                  <option value="a">A</option>
                  <option value="b">B</option>
                  <option value="c">C</option>
                  <option value="d">D</option>
                </select>
              </div>
            </>
          )}

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="bg-indigo-600 text-white px-6 py-2.5 rounded-lg hover:bg-indigo-700 active:bg-indigo-800 transition-colors focus:ring-4 focus:ring-indigo-100 font-medium shadow-sm"
            >
              Simpan Quiz
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50/80">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Materi</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Pertanyaan</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Kunci Jawaban</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-gray-500">
                    <div className="flex justify-center items-center gap-2">
                      <div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                      Memuat data quiz...
                    </div>
                  </td>
                </tr>
              ) : quizList.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-gray-500">
                    Belum ada data quiz.
                  </td>
                </tr>
              ) : (
                quizList.map((quiz) => (
                  <tr key={quiz.id} className="hover:bg-gray-50/80 transition-colors">
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {quiz.materi?.judul || 'Materi tidak ditemukan'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 mb-2">
                        {/* Label Badge untuk Tipe Soal */}
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${quiz.tipe === 'essay' ? 'bg-purple-100 text-purple-700' : 'bg-gray-200 text-gray-700'}`}>
                          {quiz.tipe === 'essay' ? 'Essay' : 'PG'}
                        </span>
                        <span className="text-sm font-medium text-gray-900">{quiz.pertanyaan}</span>
                      </div>
                      
                      {quiz.tipe === "pg" ? (
                        <div className="text-xs text-gray-500 grid grid-cols-2 gap-1 mt-1">
                          <div>A: {quiz.pilihan_a}</div>
                          <div>B: {quiz.pilihan_b}</div>
                          <div>C: {quiz.pilihan_c}</div>
                          <div>D: {quiz.pilihan_d}</div>
                        </div>
                      ) : (
                        <div className="text-xs text-gray-400 italic mt-1">Jawaban dinilai manual oleh admin</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {quiz.tipe === "pg" ? (
                        <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-green-100 text-green-700 font-bold text-sm border border-green-200">
                          {quiz.jawaban_benar}
                        </span>
                      ) : (
                        <span className="text-gray-400 italic">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => handleDeleteQuiz(quiz.id)}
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