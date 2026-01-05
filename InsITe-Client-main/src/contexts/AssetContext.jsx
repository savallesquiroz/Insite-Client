const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";
const token = () => localStorage.getItem("token");

export async function getAssets() {
    const res = await fetch(`${BASE_URL}/assets`, {
        method: "GET",
        headers: { 
            "Authorization": `Bearer ${token()}`
        }
    });
    if(!res.ok) {
        throw new Error("Failed to fetch assets");
    }
    return await res.json();
}

// FIXED: Removed duplicate addAsset function, keeping only createAsset for consistency
export async function createAsset(assetData) {
    const res = await fetch(`${BASE_URL}/assets`, {
        method: "POST",
        headers: { 
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token()}`
        },
        body: JSON.stringify(assetData)
    });
    if (!res.ok) {
        throw new Error("Failed to create asset");
    }
    return await res.json();
}

export async function updateAsset(assetId, assetData) {
    const res = await fetch(`${BASE_URL}/assets/${assetId}`, {
        method: "PATCH",
        headers: { 
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token()}`
        },
        body: JSON.stringify(assetData)
    });
    if (!res.ok) {
        throw new Error("Failed to update asset");
    }
    return await res.json();
}

export async function deleteAsset(assetId) {
    const res = await fetch(`${BASE_URL}/assets/${assetId}`, {
        method: "DELETE",
        headers: { 
            "Authorization": `Bearer ${token()}`
        }
    });
    if (!res.ok) {
        throw new Error("Failed to delete asset");
    }
    return { success: true };
}
