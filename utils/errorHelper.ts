import axios from 'axios';

interface ApiErrorBody {
  message?: string;
}

export function getApiErrorMessage(error: unknown): string | null {
  if (axios.isCancel(error)) return null;

  if (!axios.isAxiosError<ApiErrorBody>(error)) {
    return error instanceof Error
      ? error.message
      : 'Terjadi kesalahan yang tidak diketahui.';
  }

  if (error.code === 'ECONNABORTED') {
    return 'Koneksi terlalu lambat (timeout). Silakan coba lagi.';
  }

  if (error.response) {
    const status = error.response.status;
    const serverMsg = error.response.data?.message;

    if (status === 400) return serverMsg || 'Data tidak valid (400).';
    if (status === 401) return 'Sesi berakhir / tidak berizin (401).';
    if (status === 403) return 'Akses fitur ditolak (403).';
    if (status === 404) return 'Data atau endpoint tidak ditemukan (404).';
    if (status >= 500) return 'Gangguan pada server (500). Coba lagi nanti.';
    return serverMsg || `Kesalahan server (Kode: ${status}).`;
  }

  if (error.request) {
    return 'Tidak dapat terhubung ke server. Periksa koneksi internet.';
  }

  return error.message || 'Terjadi kesalahan yang tidak diketahui.';
}