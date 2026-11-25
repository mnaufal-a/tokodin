import AsyncStorage from "@react-native-async-storage/async-storage";

const VERSI_KEY = 'data_version';
const VERSI_SEKARANG = '2';

export async function  jalankanMigrasi(): Promise<void>  {
    try {
        const versi = await AsyncStorage.getItem(VERSI_KEY);
        if (versi === VERSI_SEKARANG) {
            return;
        }
        
        await AsyncStorage.removeItem('demo_orders');

        await AsyncStorage.setItem(VERSI_KEY, VERSI_SEKARANG);
    } catch (error) {
        console.error("Gagal migrasi data!", error)
    }
}