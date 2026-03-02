import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTab } from '../redux/features/searchSlice'

const Tab = () => {
    const dispatch = useDispatch()
    const tab = ["photos", "videos"]
    const activeTab = useSelector((state)=>state.search.activetab)
    return (
        <div className=' flex gap-4 p-10 '>
            {tab.map((e) => {
                return (
                    <button className={`${(activeTab === e ? "bg-sky-600": " bg-sky-300")} p-3 rounded-xl active:scale-90 cursor-pointer `} key={e} onClick={() => { dispatch(setActiveTab(e)) }} >{e}</button>
                )
            })}
        </div>
    )
}

export default Tab