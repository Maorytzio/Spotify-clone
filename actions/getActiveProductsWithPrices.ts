import { ProductWithPrice } from "@/types";
import { createServerComponentClient } from '@/libs/supabaseServer';

const getActiveProductsWithPrices = async (): Promise<ProductWithPrice[]> => {
    const supabase = await createServerComponentClient();

    const { data, error } = await supabase
        .from("products")
        .select("*,prices(*)")
        .eq("active", true)
        .eq("prices.active", true)
        .order("metadata->index")
        .order("unit_amount", { foreignTable: "prices" });

    if (error) {
        console.log(error);
    }

    return (data as any) || [];
}


export default getActiveProductsWithPrices;