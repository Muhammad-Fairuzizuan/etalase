import { useState } from 'react';
import {
    FlatList,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BannerPromo from '@/components/BannerPromo';
import KartuProduk from '@/components/KartuProduk';
import { WARNA } from '@/constants/warna';
import { DAFTAR_PRODUK } from '@/data/produk';

export default function Beranda() {
    const [favorit, setFavorit] = useState([]);
    const [kataKunci, setKataKunci] = useState('');

    const daftarKategori = [
        'semua',
        ...new Set(DAFTAR_PRODUK.map((produk) => produk.category)),
    ];
    const [kategoriAktif, setKategoriAktif] = useState('semua');

    const [urutTermurah, setUrutTermurah] = useState(false);

    function ubahFavorit(id) {
        if (favorit.includes(id)) {
            setFavorit(favorit.filter((idFavorit) => idFavorit !== id));
        } else {
            setFavorit([...favorit, id]);
        }
    }

    const produkTampil = DAFTAR_PRODUK.filter((produk) => {
        const cocokNama = produk.title
            .toLowerCase()
            .includes(kataKunci.toLowerCase());
        const cocokKategori =
            kategoriAktif === 'semua' || produk.category === kategoriAktif;

        return cocokNama && cocokKategori;
    });

    const produkAkhir = urutTermurah
        ? [...produkTampil].sort((a, b) => a.price - b.price)
        : produkTampil;

    return (
        <View style={styles.layar}>
            <View style={styles.kepala}>
                <Text style={styles.sapaan}>Halo, selamat datang 👋</Text>
                <Text style={styles.judul}>Temukan produk favoritmu</Text>
                <View style={styles.kotakCari}>
                    <Ionicons name="search" size={20} color={WARNA.teksRedup} />
                    <TextInput
                        style={styles.inputCari}
                        placeholder="Cari produk..."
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

                {/* <BannerPromo
                    judul="Diskon Akhir Pekan"
                    keterangan="Hemat hingga 30% untuk produk pilihan"
                /> */}

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.daftarKategori}
                >
                    {daftarKategori.map((kategori) => {
                        const aktif = kategori === kategoriAktif;
                        return (
                            <Pressable
                                key={kategori}
                                onPress={() => setKategoriAktif(kategori)}
                                style={[
                                    styles.tombolKategori,
                                    aktif && styles.tombolKategoriAktif,
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.teksKategori,
                                        aktif && styles.teksKategoriAktif,
                                    ]}
                                >
                                    {kategori.split('-').join(' ')}
                                </Text>
                            </Pressable>
                        );
                    })}
                </ScrollView>

                <View style={styles.barisInfo}>
                    <Text style={styles.jumlah}>{produkAkhir.length} produk ditemukan</Text>
                    <Pressable
                        onPress={() => setUrutTermurah(!urutTermurah)}
                        style={[
                            styles.tombolUrut,
                            urutTermurah && styles.tombolKategoriAktif,
                        ]}
                    >
                        <Ionicons
                            name="swap-vertical"
                            size={14}
                            color={urutTermurah ? WARNA.kartu : WARNA.teks}
                        />
                        <Text
                            style={[
                                styles.teksKategori,
                                urutTermurah && styles.teksKategoriAktif,
                            ]}
                        >
                            Termurah
                        </Text>
                    </Pressable>
                </View>
            </View>

            <FlatList
                data={produkAkhir}
                keyExtractor={(produk) => produk.id.toString()}
                numColumns={2}
                columnWrapperStyle={styles.barisKolom}
                contentContainerStyle={styles.isiDaftar}
                renderItem={({ item }) => (
                    <KartuProduk
                        produk={item}
                        favorit={favorit.includes(item.id)}
                        onTekanFavorit={() => ubahFavorit(item.id)}
                    />
                )}
                ListEmptyComponent={
                    <View style={styles.kosong}>
                        <Ionicons name="search-outline" size={56} color={WARNA.garis} />
                        <Text style={styles.judulKosong}>Produk tidak ditemukan</Text>
                        <Text style={styles.teksKosong}>
                            Coba kata kunci lain, misalnya "watch" atau "apple".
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
        marginBottom: 12,
    },
    inputCari: {
        flex: 1,
        paddingVertical: 12,
        fontSize: 15,
        color: WARNA.teks,
    },
    daftarKategori: {
        gap: 8,
    },
    tombolKategori: {
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: WARNA.kartu,
        borderWidth: 1,
        borderColor: WARNA.garis,
    },
    tombolKategoriAktif: {
        backgroundColor: WARNA.utama,
        borderColor: WARNA.utama,
    },
    teksKategori: {
        fontSize: 13,
        color: WARNA.teks,
        textTransform: 'capitalize',
    },
    teksKategoriAktif: {
        color: WARNA.kartu,
        fontWeight: 'bold',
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
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        backgroundColor: WARNA.kartu,
        borderWidth: 1,
        borderColor: WARNA.garis,
    },
    isiDaftar: {
        paddingHorizontal: 16,
    },
    barisKolom: {
        justifyContent: 'space-between',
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