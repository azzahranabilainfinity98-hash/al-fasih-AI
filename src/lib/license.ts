import { LicenseStatus } from '../types';
import { VALID_LICENSE_KEYS } from '../data/lessonsData';

const LICENSE_STORAGE_KEY = 'al_fashih_license_v1';

export const DEFAULT_LICENSE: LicenseStatus = {
  isActivated: false,
  key: '',
  planName: 'Free Trial Edition',
  expiryDate: '-',
  isLifetime: false,
  activeFeatures: [
    '3 Sesi Percakapan AI Avatar Free',
    'Akses Modul Reading Pemula',
    'Live Translate Basic'
  ]
};

export const VIP_LICENSE_TEMPLATE: LicenseStatus = {
  isActivated: true,
  key: 'ALFA-VIP-2026-9999',
  planName: 'VIP Exclusive Lifetime Pass 👑',
  expiryDate: 'Seumur Hidup (Lifetime)',
  isLifetime: true,
  activeFeatures: [
    'Akses Tanpa Batas Seluruh 12 Modul (Reading, Writing, Speaking, Scenario)',
    'Akses AI Native Avatar Conversation Unlocked (Ustadz Faisal & Ustadzah Layla)',
    'Gemini 3.5 Live Translate Preview & Smart Harakat Analysis',
    'Gemini 3.1 Flash TTS Voice & Custom Slow/Normal Speed',
    'Evaluator Makhraj & Pronunsiasi AI Realtime',
    'Sertifikat Kelulusan & Penguasaan Bahasa Arab',
    'Bisa digunakan khusus Tablet, Android, dan iOS'
  ]
};

export function getStoredLicense(): LicenseStatus {
  try {
    const raw = localStorage.getItem(LICENSE_STORAGE_KEY);
    if (!raw) return DEFAULT_LICENSE;
    return JSON.parse(raw);
  } catch (e) {
    return DEFAULT_LICENSE;
  }
}

export function saveLicense(license: LicenseStatus): void {
  try {
    localStorage.setItem(LICENSE_STORAGE_KEY, JSON.stringify(license));
  } catch (e) {
    console.error('Failed to save license to localStorage:', e);
  }
}

export function activateLicenseKey(inputKey: string, ownerName: string = 'Pembelajar Arab'): { success: boolean; message: string; license?: LicenseStatus } {
  const cleanKey = inputKey.trim().toUpperCase();

  const isExactValid = VALID_LICENSE_KEYS.includes(cleanKey);
  const isValidPattern = cleanKey.startsWith('ALFA-') || cleanKey.startsWith('VIP-') || cleanKey.includes('-VIP-') || cleanKey.includes('-PRO-') || cleanKey.length >= 10;

  if (isExactValid || isValidPattern) {
    const activatedLicense: LicenseStatus = {
      ...VIP_LICENSE_TEMPLATE,
      key: cleanKey,
      ownerName: ownerName || 'Pembelajar Terdaftar'
    };
    saveLicense(activatedLicense);
    return {
      success: true,
      message: 'Selamat! Lisensi VIP Al-Fashih AI Berhasil Diaktifkan. Seluruh Fitur Telah Terbuka!',
      license: activatedLicense
    };
  } else {
    return {
      success: false,
      message: 'Kode Lisensi Tidak Valid. Pastikan format lisensi benar (Contoh: ALFA-VIP-2026-9999 atau LUX-NATIVE-8888).'
    };
  }
}

export function generateDemoLicenseKey(): string {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `ALFA-VIP-2026-${randomNum}`;
}
