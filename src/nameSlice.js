import {createSlice} from '@reduxjs/toolkit'

const initialState={   
    userName:'',
    isNameSaved:false,
    characterCounter:0
}

const nameSlice = createSlice({
    name:'name',
    initialState,
    reducers:{
   setName:(state,action)=>{
   state.userName = action.payload
   state.isNameSaved = true
   state.characterCounter = action.payload.length
},

  clearName:(state,action)=>{
   state.userName = ''
   state.isNameSaved = false
   state.characterCounter = 0
},
    },
})

export const {setName , clearName} = nameSlice.actions

export const selectuserName = (state)=> state.name.userName
export const selectisNameSaved = (state)=>state.name.isNameSaved
export const selectcharacterCounter = (state)=>state.name.characterCounter


export default nameSlice.reducer