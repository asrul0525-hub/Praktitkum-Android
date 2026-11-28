import AsyncStorage from '@react-native-async-storage/async-storage';

// Nama "laci" tempat daftar artikel disukai disimpan di HP.
const KUNCI_DISUKAI = 'artikel-disukai';

// Membaca daftar id artikel yang disukai. Jika belum ada, hasilnya [].
export async function muatDisukai() {
  const teks = await AsyncStorage.getItem(KUNCI_DISUKAI);
  if (teks === null) {
    return [];
  }
  return JSON.parse(teks);
}

// Menyimpan daftar id artikel yang disukai ke penyimpanan HP.
export async function simpanDisukai(daftarId) {
  await AsyncStorage.setItem(KUNCI_DISUKAI, JSON.stringify(daftarId));
}
