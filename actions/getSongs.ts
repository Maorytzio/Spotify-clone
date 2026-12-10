import { Song } from "@/types";
import { createServerComponentClient } from '@/libs/supabaseServer';

const getSongs = async (): Promise<Song[]> => {
    const supabase = await createServerComponentClient();

    const { data, error } = await supabase
        .from("songs")
        .select("*")
        .order("created_at", { ascending: false })

    if (error) {
        console.log(error);
    }

    return (data as any) || [];
}


export default getSongs;