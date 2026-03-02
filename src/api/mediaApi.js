import axios from "axios";

const unsplashKey = import.meta.env.VITE_UNSPLASH_KEY
const pexlKey = import.meta.env.VITE_PEXLS_KEY
const tenorKey = import.meta.env

// fetchphoto
export async function fetchPhotos(query, page = 1, per_page = 20) {
     if (!query) {
    console.log("Query is empty");
    return;
  }
    const res = await axios.get(
        "https://api.unsplash.com/search/photos",
        {
            params: { query, page, per_page },
            headers: {
                Authorization: `Client-ID ${unsplashKey}`, // ✅ FIXED
            },
        }
    );

    return res.data

}

// fetch video
export async function fetchvideo(query , page = 1 , per_page = 20) {
 if (!query) {
    console.log("Query is empty");
    return;
  }
    const res = await axios.get("https://api.pexels.com/videos/search", {
        params : {query , page , per_page},
        headers:{
            Authorization : pexlKey
        }
    } );
    return res.data
}

