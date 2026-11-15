import  AsyncStorage  from "@react-native-async-storage/async-storage";


const SAMPLE_KEY = 'demo_sample_mode';


export async function isSampleMode(): Promise<boolean> {
    
    try {
        const teks = await AsyncStorage.getItem(SAMPLE_KEY);
        return teks === 'true'

    } catch (error) {
        console.error('Gagal membaca sample mode!', error)
        return false;
    }
}

export async function setSampleMode(aktif: boolean): Promise<void> {
    try {
        await AsyncStorage.setItem(SAMPLE_KEY, aktif ? 'true' : 'false');

    }catch (error){
        console.error('Gagal menyimpan sample mode', error);
    }
}