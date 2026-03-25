import "react-datepicker/dist/react-datepicker.css";
import "../App.css";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { creditDiaryActions } from "../store/creditDiary";

const InputContainer = () => {
  const dispatch = useDispatch();

  const [itemName, setItemName] = useState("");
  const [userDate, setUserDate] = useState("");
  const [itemPrice, setItemPrice] = useState("");

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { day:'numeric', month:'numeric', year:'numeric'});
  }

  const handleAddItem = () => {
    if (!itemName || !userDate || !itemPrice ) {
      alert("Please Enter Data");
      return;
    }

    dispatch(
      creditDiaryActions.addItem({
        id: Date.now(),
        item: itemName,
        date: formatDate(userDate),
        price: Number(itemPrice),
      }),
    );

    setItemName("");
    setUserDate("");
    setItemPrice("");
  };

  return (
    <div className="p-2.5">
      <input
        type="text"
        id="input-btn"
        value={itemName}
        placeholder="Item Name..."
        onChange={(event) => setItemName(event.target.value)}
        className="p-1 w-full border rounded-[10px] text-center border-gray-500 focus:outline-none focus:border-gray-900"
      />

      <div className="flex flex-col sm:flex-row justify-between">
        <input
          type="date"
          id="date-btn"
          value={userDate}
          onChange={(event) => setUserDate(event.target.value)}
          className="border mt-2 mb-2 mr-1 ml-1 rounded-[10px] w-full sm:w-1/2 text-center p-1 border-gray-500 focus:outline-none focus:border-gray-900"
        />

        <input
          type="number"
          id="price-btn"
          value={itemPrice}
          placeholder="Price"
          onChange={(event) => setItemPrice(event.target.value)}
          className="border mt-2 mb-2 mr-1 ml-1 rounded-[10px] text-center w-full sm:w-1/2 p-1 border-gray-500 focus:outline-none focus:border-gray-900"
        />
      </div>

      <button
        id="add-btn"
        className="w-full border border-gray-500 p-1 rounded-[13px] bg-blue-500 text-white font-semibold shadow-md hover:cursor-pointer hover:bg-[#2054f0] active:bg-blue-700 active:shadow-md active:translate-y-0.5"
        onClick={handleAddItem}
      >
        Add
      </button>
    </div>
  );
};

export default InputContainer;
