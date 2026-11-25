import AsyncStorage from "@react-native-async-storage/async-storage";
import { ORDERS_KEY } from "./demoOrdersStorage";
import { KAS_KEY } from "./demoKasStorage";
import type { RiwayatItem } from "../api/kasHistoryApi";

const TIMESTAMP_SEED_LAMA = [
    '2026-09-10T07:30:00.000Z',
    '2026-09-10T08:30:00.000Z',
    '2026-09-11T08:45:00.000Z',
    '2026-09-11T09:00:00.000Z',
    '2026-09-11T09:45:00.000Z',
]

const VERSI_KEY = 'data_version';
const VERSI_SEKARANG = '2';

export async function  jalankanMigrasi(): Promise<void>  {
    try {
        const versi = await AsyncStorage.getItem(VERSI_KEY);
        if (versi === VERSI_SEKARANG) {
            return;
        }
        
        await AsyncStorage.removeItem(ORDERS_KEY);

        const teksKas = await AsyncStorage.getItem(KAS_KEY);
        if (teksKas !== null) {
            const daftar: RiwayatItem[] = JSON.parse(teksKas);
            const bersih = daftar.filter(item => !TIMESTAMP_SEED_LAMA.includes(item.timestamp));
            await AsyncStorage.setItem(KAS_KEY, JSON.stringify(bersih))
        }

        await AsyncStorage.setItem(VERSI_KEY, VERSI_SEKARANG);
    } catch (error) {
        console.error("Gagal migrasi data!", error)
    }
}