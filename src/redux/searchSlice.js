import { createSlice } from "@reduxjs/toolkit";

export const searchSlice = createSlice({
    name: "search",
    initialState: { // initial satate
        query: "",
        activetab: "photos",
        results: [],
        loading: false,
        error: null
    },
    reducers: {
        setQuery(state, action) {

            state.query = action.payload
        },
        setActiveTab(state, action) {
            state.activetab = action.payload
        },
        setResults(state, action) {
            state.loading = false
            state.results = action.payload
        },
        setLoading(state, action) {
            state.loading = true 
            state.error = null
        },
        setError(state, action) {
            state.error = action.payload
            state.loading = false
        },
        clearResults(state){
            state.results = ""
        }
    }
})

export const { setActiveTab , setError , setLoading , setQuery , setResults , clearResults } = searchSlice.actions
export default searchSlice.reducer