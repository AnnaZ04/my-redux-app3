import {createSlice, createAsyncThunk} from "@reduxjs/toolkit"

export const fetchUsers = createAsyncThunk(
    'counter/fetchUsers',
  async (_, {rejectWithValue}) =>{
    try {
        const response = await fetch ('https://jsonplaceholder.typicode.com/users')
        if (!response.ok) {
            throw new Error ('Server Error')
        }
        return await response.json()
    } catch (error) {
        return rejectWithValue(error.message)
    }
  }
)





const initialState={
    value: 0,
    users:[],
    status:'idle',
    error:null,
}

const counterSlice = createSlice({
    name:'counter', 
    initialState,
    reducers: {
        increment:(state)=> {
            state.value += 1
         },

        decrement: (state)=>{
            state.value -=1
        },
     },

     extraReducers:(builder) => {
        builder 
           .addCase(fetchUsers.pending,(state) => {
              state.status = 'loading'
           })
           
           .addCase(fetchUsers.fulfilled,(state, action) => {
               state.status = 'succeeded'
               state.users = action.payload
           })

           .addCase(fetchUsers.rejected,(state, action) => {
                state.status = 'failed'
                state.error = action.error.message
           })
     }
})

export const {increment, decrement} = counterSlice.actions
export default counterSlice.reducer

