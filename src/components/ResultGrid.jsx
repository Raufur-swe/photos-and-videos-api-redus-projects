import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPhotos, fetchvideo } from '../api/mediaApi'
import { setError, setLoading, setResults } from '../redux/features/searchSlice'
import ResultCard from './ResultCard'

const ResultGrid = () => {
    const dispatch = useDispatch()
    const { query, activetab, results, loading, error } = useSelector((store) => store.search)

    useEffect(() => {
        const getData = async () => {

            try {
                dispatch(setLoading())
                let data = [];
            if (activetab == "photos") {
                let res = await fetchPhotos(query)
                data = res.results.map((i)=>({
                    id : i.id,
                    type : "photo",
                    title : i.alt_description,
                    thumbnail : i.urls.small,
                    src : i.urls.full
                }))

            }
            if (activetab == "videos") {
                let res = await fetchvideo(query)
                data = res.videos.map((i)=>({
                    id : i.id,
                    type : "video",
                    title : i.user.name || "video",
                    thumbnail : i.name,
                    src : i.video_files[0].link
                }))
            }
            dispatch(setResults(data))
            } catch (err) {
                dispatch(setError(err.massage))
            }
        }
        getData()
    }, [query , activetab])
    if(error) return <h1>Eroor</h1>
    if(loading) return <h1>loading.......</h1>
    return (
        <div className=' flex w-full justify-between flex-wrap gap-6 overflow-auto px-10' >
          {results.map((e , i)=>{
            return <div key={i}> <ResultCard e={e}/> </div>
          })}
           
        </div>
    )
}

export default ResultGrid