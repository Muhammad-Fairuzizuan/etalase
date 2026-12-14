import { StyleSheet, Text, View } from 'react-native';
import { WARNA } from '@/constants/warna';

export default function BannerPromo({ judul, keterangan }) {
    return (
        <View style={styles.banner}>
            <Text style={styles.judul} numberOfLines={1}>
                {judul}
            </Text>
            <Text style={styles.keterangan} numberOfLines={1}>
                {keterangan}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    banner: {
        backgroundColor: WARNA.utama,
        borderRadius: 12,
        padding: 16,
        marginBottom: 16
    },
    judul: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold'
    },
    keterangan: {
        color: '#FFFFFF',
        fontSize: 13,
        marginTop: 4
    }
})