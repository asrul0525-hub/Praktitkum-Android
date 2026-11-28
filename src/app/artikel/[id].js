import { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LayarError, LayarMemuat } from '@/components/LayarStatus';
import { WARNA } from '@/constants/warna';
import { ambilDetailArtikel, ambilKomentarArtikel } from '@/lib/api';

export default function DetailArtikel() {
  const { id } = useLocalSearchParams();
  const [artikel, setArtikel] = useState(null);
  const [komentar, setKomentar] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [pesanError, setPesanError] = useState('');

  async function muatDetail() {
    setMemuat(true);
    setPesanError('');
    try {
      const [dataArtikel, dataKomentar] = await Promise.all([
        ambilDetailArtikel(id),
        ambilKomentarArtikel(id),
      ]);
      setArtikel(dataArtikel);
      setKomentar(dataKomentar);
    } catch (error) {
      setPesanError(error.message);
    } finally {
      setMemuat(false);
    }
  }

  useEffect(() => {
    muatDetail();
  }, [id]);

  if (memuat) {
    return <LayarMemuat />;
  }

  if (pesanError) {
    return <LayarError pesan={pesanError} onCobaLagi={muatDetail} />;
  }

  return (
    <ScrollView style={styles.layar} contentContainerStyle={styles.isi}>
      <View style={styles.kartuArtikel}>
        <View style={styles.penulis}>
          <Image
            source={{ uri: `https://dummyjson.com/icon/${artikel.userId}/64` }}
            style={styles.avatar}
          />
          <View>
            <Text style={styles.namaPenulis}>Penulis #{artikel.userId}</Text>
            <Text style={styles.infoPenulis}>Artikel #{artikel.id}</Text>
          </View>
        </View>

        <Text style={styles.judul}>{artikel.title}</Text>

        <View style={styles.daftarTag}>
          {artikel.tags.map((tag) => (
            <Text key={tag} style={styles.tag}>
              #{tag}
            </Text>
          ))}
        </View>

        <Text style={styles.isiArtikel}>{artikel.body}</Text>

        <View style={styles.barisStat}>
          <View style={styles.stat}>
            <Ionicons name="heart" size={18} color={WARNA.favorit} />
            <Text style={styles.teksStat}>{artikel.reactions.likes} suka</Text>
          </View>
          <View style={styles.stat}>
            <Ionicons
              name="thumbs-down-outline"
              size={18}
              color={WARNA.teksRedup}
            />
            <Text style={styles.teksStat}>
              {artikel.reactions.dislikes} tidak suka
            </Text>
          </View>
          <View style={styles.stat}>
            <Ionicons name="eye-outline" size={18} color={WARNA.teksRedup} />
            <Text style={styles.teksStat}>{artikel.views} dilihat</Text>
          </View>
        </View>
      </View>

      <Text style={styles.subjudul}>Komentar ({komentar.length})</Text>

      {komentar.length === 0 ? (
        <Text style={styles.tanpaKomentar}>Belum ada komentar.</Text>
      ) : (
        komentar.map((item) => (
          <View key={item.id} style={styles.kartuKomentar}>
            <Text style={styles.namaKomentator}>{item.user.fullName}</Text>
            <Text style={styles.isiKomentar}>{item.body}</Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
  },
  isi: {
    padding: 16,
    paddingBottom: 32,
  },
  kartuArtikel: {
    backgroundColor: WARNA.kartu,
    borderRadius: 16,
    padding: 20,
    gap: 14,
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.08)',
  },
  penulis: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: WARNA.latarGambar,
  },
  namaPenulis: {
    fontSize: 14,
    fontWeight: 'bold',
    color: WARNA.teks,
  },
  infoPenulis: {
    fontSize: 12,
    color: WARNA.teksRedup,
  },
  judul: {
    fontSize: 22,
    fontWeight: 'bold',
    color: WARNA.teks,
    lineHeight: 28,
  },
  daftarTag: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tag: {
    backgroundColor: WARNA.utamaMuda,
    color: WARNA.utama,
    fontSize: 12,
    fontWeight: '600',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  isiArtikel: {
    fontSize: 15,
    color: WARNA.teks,
    lineHeight: 24,
  },
  barisStat: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: WARNA.garis,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  teksStat: {
    fontSize: 13,
    color: WARNA.teksRedup,
  },
  subjudul: {
    fontSize: 17,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 24,
    marginBottom: 12,
  },
  tanpaKomentar: {
    fontSize: 14,
    color: WARNA.teksRedup,
  },
  kartuKomentar: {
    backgroundColor: WARNA.kartu,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: WARNA.garis,
    gap: 4,
  },
  namaKomentator: {
    fontSize: 14,
    fontWeight: 'bold',
    color: WARNA.teks,
  },
  isiKomentar: {
    fontSize: 14,
    color: WARNA.teksRedup,
    lineHeight: 20,
  },
});
