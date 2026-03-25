import { useSelector } from "react-redux";
import "../App.css";
import ErrorMessege from "./ErrorMessege";

const ItemsContainer = () => {
  const items = useSelector((store) => store.creditDiaryItems);

  const total = items.reduce((sum, item) => {
    return sum + item.price;
  }, 0);

  return (
    <div className="items-container">
      <div className="diary-items max-h-56 overflow-y-auto">
        <table
          className=" border-separate border-spacing-0 w-full text-center text-[12px] sm:text-[14px] border border-[#d1d5dc] h-30 "
          id="input-table"
        >
          <thead className="bg-[#fef3c6] sticky top-0">
            <tr>
              <th className="p-1 sm:p-1.5 ">Date</th>
              <th className="p-1 sm:p-1.5 ">Name</th>
              <th className="p-1 sm:p-1.5 ">Price</th>
            </tr>
          </thead>

          <tbody className="sm:[&>tr>td]:px-1 md:[&>tr>td]:py-1.5 text-xl divide-y">
            {items.length === 0 ? (
              <ErrorMessege />
            ) : (
              items.map((item) => (
                <tr key={item.id}>
                  <td>{item.date}</td>
                  <td>{item.item}</td>
                  <td className="font-semibold tabular-nums">₹ {item.price}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="p-2 font-semibold bg-gray-200 rounded-b-2xl rounded-bl-2xl border-[0.5px] border-gray-300 text-[15px]">
        Total: ₹{total}
      </div>
    </div>
  );
};

export default ItemsContainer;
