
const supabase = require("../config/supabaseClient");

async function getALLItems() {
    const { data, error } = await supabase
        .from("items")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        throw error;
    }

    return data;
}

async function getItemById(itemId) {
    const { data, error } = await supabase
        .from("items")
        .select("*")
        .eq("id", itemId)
        .single();

    if (error) {
        if (error.code === "PGRST116") {
            return null;
        }
        throw error;
    }

    return data;
}

module.exports = {
    getALLItems,
    getItemById
};
