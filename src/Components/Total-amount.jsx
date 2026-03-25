import { useSelector } from "react-redux";
import "../App.css";

const TotalAmount = () => {
  const items = useSelector((store) => store.creditDiaryItems);

  const total = items.reduce((sum, item) => {
    return sum + item.price;
  }, 0);

  return (
    <div className=" p-3.5 text-center font-semibold text-xl md:text-2xl lg:text-3xl">
      Total: ₹{total}
    </div>
  );
};

export default TotalAmount;
