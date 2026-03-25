import { createSlice } from "@reduxjs/toolkit";

const loadItems = () => {
  const savedItems = localStorage.getItem("creditDiaryItems");
  return savedItems ? JSON.parse(savedItems) : [];
}

const creditDiarySlice = createSlice({
  name: "creditDiaryItems",
  initialState: loadItems(),
  reducers: {
    addItem: (state, action) => {
      state.push(action.payload);
      localStorage.setItem("creditDiaryItems", JSON.stringify(state));
    },

    clearItems: () => {
      localStorage.removeItem("creditDiaryItems");
      return [];
    },
  },
});

export const creditDiaryActions = creditDiarySlice.actions;

export default creditDiarySlice;
