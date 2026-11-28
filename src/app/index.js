import { ScrollView, StyleSheet, Text, View } from 'react-native';
import KartuArtikel from '@/components/KartuArtikel';
import { WARNA } from '@/constants/warna';
import { DAFTAR_ARTIKEL } from '@/data/artikel';

export default function Beranda() {
  return (
    <ScrollView style={styles.layar} contentContainerStyle={styles.isi}>
      <Text style={styles.sapaan}>Halo, selamat datang 👋</Text>
      <Text style={styles.judul}>Baca artikel pilihanmu</Text>

      <View style={styles.daftar}>
        {DAFTAR_ARTIKEL.map((artikel) => (
          <KartuArtikel key={artikel.id} artikel={artikel} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
  },
  isi: {
    padding: 16,
  },
  sapaan: {
    fontSize: 14,
    color: WARNA.teksRedup,
  },
  judul: {
    fontSize: 22,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 4,
    marginBottom: 16,
  },
  daftar: {
    flexDirection: 'column',
  },
});
