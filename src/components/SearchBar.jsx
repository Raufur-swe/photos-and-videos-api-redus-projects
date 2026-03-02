import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setQuery } from "../redux/features/searchSlice"

const SearchBar = () => {
    const [text, setText] = useState("")
    const dispatch = useDispatch()
    const submitHandeler = (e) => {

        e.preventDefault()
        dispatch(setQuery(text))
        console.log(text)
        setText("")
    }
    return (
        <div>
            <form onSubmit={(e) => { submitHandeler(e) }} className=' flex p-4 bg-gray-700 gap-5'>
                <input
                    className=' border-2  w-full px-2 py-3 outline-none rounded-2xl text-sm '
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    required
                    type="text"
                    placeholder=' search anything' />
                <button className='border-2  px-2 py-3 outline-none rounded-2xl text-sm active:scale-95' > Search</button>
            </form>
        </div>
    )
}

export default SearchBar