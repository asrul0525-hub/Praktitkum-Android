import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WARNA } from '@/constants/warna';

export default function KartuArtikel({
  artikel,
  disukai,
  onTekan,
  onTekanSuka,
}) {
  const jumlahSuka = artikel.reactions.likes + (disukai ? 1 : 0);
  const populer = jumlahSuka > 1000;

  return (
    <Pressable style={styles.kartu} onPress={onTekan}>
      <View style={styles.barisAtas}>
        <View style={styles.penulis}>
          <Image
            source={{ uri: `https://dummyjson.com/icon/${artikel.userId}/64` }}
            style={styles.avatar}
          />
          <Text style={styles.namaPenulis}>Penulis #{artikel.userId}</Text>
        </View>
        <View style={styles.aksiKanan}>
          {populer && (
            <View style={styles.lencanaPopuler}>
              <Ionicons name="flame" size={12} color={WARNA.bintang} />
              <Text style={styles.teksPopuler}>Populer</Text>
            </View>
          )}
          <Pressable
            style={styles.tombolSuka}
            onPress={onTekanSuka}
            hitSlop={8}
          >
            <Ionicons
              name={disukai ? 'heart' : 'heart-outline'}
              size={20}
              color={disukai ? WARNA.favorit : WARNA.teksRedup}
            />
          </Pressable>
        </View>
      </View>

      <Text style={styles.judul} numberOfLines={2}>
        {artikel.title}
      </Text>
      <Text style={styles.isi} numberOfLines={3}>
        {artikel.body}
      </Text>

      <View style={styles.daftarTag}>
        {artikel.tags.map((tag) => (
          <Text key={tag} style={styles.tag}>
            #{tag}
          </Text>
        ))}
      </View>

      <View style={styles.barisStat}>
        <View style={styles.stat}>
          <Ionicons
            name={disukai ? 'heart' : 'heart-outline'}
            size={16}
            color={WARNA.favorit}
          />
          <Text style={styles.teksStat}>{jumlahSuka}</Text>
        </View>
        <View style={styles.stat}>
          <Ionicons name="eye-outline" size={16} color={WARNA.teksRedup} />
          <Text style={styles.teksStat}>{artikel.views}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  kartu: {
    backgroundColor: WARNA.kartu,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    gap: 10,
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.08)',
  },
  barisAtas: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  penulis: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: WARNA.latarGambar,
  },
  namaPenulis: {
    fontSize: 13,
    fontWeight: '600',
    color: WARNA.teksRedup,
  },
  aksiKanan: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  lencanaPopuler: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FEF3C7',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  teksPopuler: {
    fontSize: 11,
    fontWeight: 'bold',
    color: WARNA.bintang,
  },
  tombolSuka: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: WARNA.latarGambar,
    alignItems: 'center',
    justifyContent: 'center',
  },
  judul: {
    fontSize: 17,
    fontWeight: 'bold',
    color: WARNA.teks,
    lineHeight: 23,
  },
  isi: {
    fontSize: 14,
    color: WARNA.teksRedup,
    lineHeight: 20,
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
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  barisStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginTop: 2,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  teksStat: {
    fontSize: 13,
    color: WARNA.teksRedup,
  },
});
