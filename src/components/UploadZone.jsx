import { useState } from 'react';
import { parseUploadedFile } from '../utils/parseFile.js';

export default function UploadZone({ onUpload, resetRoster }) {
  const [fileInput, setFileInput] = useState(null);
  const [hint, setHint] = useState('JSON, CSV, atau PDF');
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setProcessing(true);
    setHint('Membaca file...');
    try {
      const data = await parseUploadedFile(file);
      if (data.length === 0) throw new Error('File jadwal kosong');
      onUpload(data);
      setHint(`Berhasil! ${data.length} event jadwal dimuat`);
      setSuccess(true);
    } catch (err) {
      let msg = err.message || 'Error tidak diketahui';
      if (msg.includes('File jadwal kosong')) msg = 'File jadwal kosong';
      else if (msg.includes('Missing required fields')) msg = 'Format JSON tidak valid';
      else if (msg.includes('Missing CSV headers')) msg = 'Header CSV tidak lengkap';
      setHint(`Error: ${msg}`);
    } finally {
      setProcessing(false);
      if (fileInput) fileInput.value = '';
    }
  };

  return (
    <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-100 p-2">
      <input type="file" accept=".json,.csv" ref={setFileInput} className="hidden" onChange={handleFileChange} />
      <button
        className="flex items-center gap-2 rounded-lg border border-transparent px-4 py-1.5 text-sm font-semibold hover:scale-105 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
        onClick={() => fileInput?.click()}
        disabled={processing}
      >
        {processing ? (
          <>
            <span className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></span>
            Memproses...
          </>
        ) : (
          <>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
            Unggah Jadwal
          </>
        )}
      </button>
      <p className="text-xs text-slate-500">{hint}</p>
      {success && (
        <button className="ml-2 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm font-semibold hover:bg-gray-50 transition-colors" onClick={() => window.open('jadwal-shift-supriandi-desember-2026-v2.html', '_blank')}>
          Lihat Jadwal
        </button>
      )}
      {!success && !processing && (
        <a href="#" onClick={(e) => { e.preventDefault(); resetRoster(); setHint('Mengembalikan jadwal bawaan...'); setTimeout(() => setHint('JSON, CSV, atau PDF'), 2000); }} className="text-xs text-blue-600 underline hover:text-blue-800">
          Gunakan jadwal bawaan
        </a>
      )}
    </div>
  );
}
