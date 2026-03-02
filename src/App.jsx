import React from 'react'
import { fetchPhotos, fetchvideo } from './api/mediaApi'
import SearchBar from './components/SearchBar'
import Tab from './components/Tab'
import ResultGrid from './components/ResultGrid'

const App = () => {
  return (
    <div className=' min-h-screen  text-white w-full bg-gray-950 ' >


<SearchBar/>
<Tab/>
<ResultGrid/>

    </div>
  )
}

export default App