import { useCallback, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { colors } from "../theme/colors";
import { isSampleMode } from "../data/sampleMode";

export default function BannerContoh() {
    const [aktif, setAktif] = useState(false);

    useFocusEffect (
        useCallback(() => {

            const loadPanggil = async () => {
                try {
                  setAktif(await isSampleMode())
                } catch (error) {
                 console.error("Gagal Menampilkan Banner!", error)
                }
                
            }

            loadPanggil();
        }, [])
    );

    if (!aktif) {
        return null;
    }

    return (
        <View style={styles.banner}>
            <Text style={styles.text}>Dibawah ini hanya data contoh bukan data asli</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    banner: {
        backgroundColor: colors.pink,
        paddingVertical: 8,
        alignItems: 'center',
       marginBottom: 12,
    },
    text: {
        color: colors.primaryDark,
        fontSize: 12,
        fontWeight: '600',
    },
})