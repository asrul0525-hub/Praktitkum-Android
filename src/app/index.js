import { useEffect, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import KartuArtikel from '@/components/KartuArtikel';
import { LayarError, LayarMemuat } from '@/components/LayarStatus';
import { WARNA } from '@/constants/warna';
import { ambilDaftarArtikel } from '@/lib/api';

export default function Beranda() {
  const router = useRouter();
  const [daftarArtikel, setDaftarArtikel] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [pesanError, setPesanError] = useState('');
  const [disukai, setDisukai] = useState([]);
  const [kataKunci, setKataKunci] = useState('');
  const [urutPopuler, setUrutPopuler] = useState(false);

  async function muatArtikel() {
    setMemuat(true);
    setPesanError('');
    try {
      const data = await ambilDaftarArtikel();
      setDaftarArtikel(data);
    } catch (error) {
      setPesanError(error.message);
    } finally {
      setMemuat(false);
    }
  }

  useEffect(() => {
    muatArtikel();
  }, []);

  function ubahSuka(id) {
    if (disukai.includes(id)) {
      setDisukai(disukai.filter((idArtikel) => idArtikel !== id));
    } else {
      setDisukai([...disukai, id]);
    }
  }

  if (memuat) {
    return <LayarMemuat />;
  }

  if (pesanError) {
    return <LayarError pesan={pesanError} onCobaLagi={muatArtikel} />;
  }

  const kata = kataKunci.toLowerCase();
  const artikelTersaring = daftarArtikel.filter(
    (artikel) =>
      artikel.title.toLowerCase().includes(kata) ||
      artikel.tags.some((tag) => tag.toLowerCase().includes(kata))
  );

  const artikelTampil = urutPopuler
    ? [...artikelTersaring].sort((a, b) => b.views - a.views)
    : artikelTersaring;

  return (
    <View style={styles.layar}>
      <View style={styles.kepala}>
        <Text style={styles.sapaan}>Halo, selamat datang 👋</Text>
        <Text style={styles.judul}>Baca artikel pilihanmu</Text>

        <View style={styles.kotakCari}>
          <Ionicons name="search" size={20} color={WARNA.teksRedup} />
          <TextInput
            style={styles.inputCari}
            placeholder="Cari judul atau tag..."
            placeholderTextColor={WARNA.teksRedup}
            value={kataKunci}
            onChangeText={setKataKunci}
          />
          {kataKunci !== '' && (
            <Pressable onPress={() => setKataKunci('')} hitSlop={8}>
              <Ionicons name="close-circle" size={20} color={WARNA.teksRedup} />
            </Pressable>
          )}
        </View>

        <View style={styles.barisInfo}>
          <Text style={styles.jumlah}>
            {artikelTampil.length} artikel ditemukan
          </Text>
          <Pressable
            style={[styles.tombolUrut, urutPopuler && styles.tombolUrutAktif]}
            onPress={() => setUrutPopuler(!urutPopuler)}
          >
            <Ionicons
              name="trending-up"
              size={14}
              color={urutPopuler ? '#FFFFFF' : WARNA.teks}
            />
            <Text
              style={[
                styles.teksUrut,
                { color: urutPopuler ? '#FFFFFF' : WARNA.teks },
              ]}
            >
              Terpopuler
            </Text>
          </Pressable>
        </View>
      </View>

      <FlatList
        data={artikelTampil}
        keyExtractor={(artikel) => artikel.id.toString()}
        contentContainerStyle={styles.isiDaftar}
        renderItem={({ item }) => (
          <KartuArtikel
            artikel={item}
            disukai={disukai.includes(item.id)}
            onTekan={() => router.push(`/artikel/${item.id}`)}
            onTekanSuka={() => ubahSuka(item.id)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.kosong}>
            <Ionicons name="search-outline" size={56} color={WARNA.garis} />
            <Text style={styles.judulKosong}>Artikel tidak ditemukan</Text>
            <Text style={styles.teksKosong}>
              Coba kata kunci lain, misalnya "history" atau "magical".
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
  },
  kepala: {
    paddingHorizontal: 16,
    paddingTop: 16,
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
  kotakCari: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: WARNA.kartu,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: WARNA.garis,
    paddingHorizontal: 12,
  },
  inputCari: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
    color: WARNA.teks,
  },
  barisInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 12,
  },
  jumlah: {
    fontSize: 13,
    color: WARNA.teksRedup,
  },
  tombolUrut: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: WARNA.garis,
    backgroundColor: WARNA.kartu,
  },
  tombolUrutAktif: {
    backgroundColor: WARNA.utama,
    borderColor: WARNA.utama,
  },
  teksUrut: {
    fontSize: 12,
    fontWeight: '600',
  },
  isiDaftar: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  kosong: {
    alignItems: 'center',
    paddingTop: 48,
    paddingHorizontal: 32,
  },
  judulKosong: {
    fontSize: 16,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 12,
  },
  teksKosong: {
    fontSize: 14,
    color: WARNA.teksRedup,
    textAlign: 'center',
    marginTop: 4,
  },
});
