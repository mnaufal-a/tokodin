import type { Order, OrderStatus } from "../api/ordersApi";
import  AsyncStorage  from "@react-native-async-storage/async-storage";
import { isSampleMode } from "./sampleMode";
import { seedOrders } from "./seedData";


export const ORDERS_KEY = 'demo_orders';

export async function saveOrders(list: Order[]): Promise<void> {
    try {
        const teks = JSON.stringify(list)
        await AsyncStorage.setItem(ORDERS_KEY, teks);
    } catch (error) {
        console.error('Gagal Menyimpan Ke Storage!', error )
    }
}

export async function getOrders(): Promise<Order[]> {
    try {
        const teks = await AsyncStorage.getItem(ORDERS_KEY)

        if (teks === null) {
            return []
        }

        return JSON.parse(teks)
    } catch (error) {
        console.error('Gagal baca orders dari storage!', error)
        return []
    }
}

let salinanContoh : Order[] | null = null;

export async function getOrdersTampil(): Promise<Order[]> {
    if (await isSampleMode()) {
        if (salinanContoh === null) {
            salinanContoh = seedOrders.map(order => ({...order}))
        }
        return salinanContoh.map(order => ({...order}))
    }

    salinanContoh = null;
    return await getOrders();
}

export async function updateStatusContoh(orderId: string, newStatus: string): Promise<void> {
   const target = salinanContoh?.find(order => order.id === orderId) 

   if (target) {
        target.status = newStatus as OrderStatus
   }
}

export function resetSalinanContoh(): void {
    salinanContoh = null;
}