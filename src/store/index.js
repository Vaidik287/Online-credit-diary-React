import { configureStore } from '@reduxjs/toolkit'
import creditDiarySlice from './creditDiary'

const creditDiaryStore = configureStore({
  reducer: {
    creditDiaryItems: creditDiarySlice.reducer
  }
})

export default creditDiaryStore;