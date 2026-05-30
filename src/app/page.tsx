export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl border border-indigo-100/50 p-12 text-center space-y-6">
      <div className="w-20 h-20 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200 transform -rotate-6">
        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      </div>
      
      <div className="space-y-2">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Selamat Datang di Admin Panel</h1>
        <p className="text-lg text-gray-600 max-w-xl mx-auto">
          Sistem CMS Backend untuk mengelola data Materi dan Quiz pada Aplikasi Android Anda yang terhubung dengan Supabase.
        </p>
      </div>

      <div className="pt-4 flex gap-4">
        <a href="/materi" className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 shadow-sm transition-all hover:shadow-indigo-200 hover:-translate-y-0.5">
          Kelola Materi
        </a>
        <a href="/quiz" className="px-6 py-3 bg-white text-indigo-600 font-medium rounded-xl border border-gray-200 hover:border-indigo-200 hover:bg-indigo-50 shadow-sm transition-all hover:-translate-y-0.5">
          Kelola Quiz
        </a>
      </div>
    </div>
  );
}
