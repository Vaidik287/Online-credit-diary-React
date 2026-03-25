import "../App.css";
import { PiExport } from "react-icons/pi";
import { HiOutlineTrash } from "react-icons/hi";
import { useDispatch } from "react-redux";
import { creditDiaryActions } from "../store/creditDiary";

const Buttons = () => {
  const dispatch = useDispatch();

  const setItemsEmpty = () => {
    dispatch(creditDiaryActions.clearItems());
  };

  const exportPdf = () => {
    const { jsPDF } = window.jspdf;

    const element = document.getElementById("input-table");

    html2canvas(element, { scale: 2, backgroundColor: "#ffffff" }).then(
      (canvas) => {
        const imgData = canvas.toDataURL("image/png");

        const pdf = new jsPDF("p", "mm", "a4");

        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);

        pdf.save("Credit-Diary.pdf");
      },
    );
  };

  return (
    <div className="flex justify-between pl-2 pr-2 sm:pl-3.5 sm:pr-3.5">
      <button
        className="pl-1 pr-1 sm:pl-1.5 sm:pr-1.5 pt-0 pb-0 rounded-[10px] border bg-green-500 hover:bg-[#05df0c] text-white hover:cursor-pointer active:bg-green-600 active:shadow-md active:translate-y-0.5 w-32 sm:w-50 h-8 sm:h-10 flex items-center gap-1 sm:gap-2 justify-center"
        onClick={exportPdf}
      >
        <PiExport />
        Export to PDF
      </button>

      <button
        className="pl-1 pr-1 sm:pl-1.5 sm:pr-1.5 pt-0 pb-0 rounded-[10px] border bg-red-500 hover:bg-[#ff000d] text-white hover:cursor-pointer active:bg-red-600 active:shadow-md active:translate-y-0.5 w-32 sm:w-50 h-8 sm:h-10 flex items-center gap-1 sm:gap-2 justify-center"
        onClick={setItemsEmpty}
      >
        <HiOutlineTrash className="" /> Clear All
      </button>
    </div>
  );
};

export default Buttons;
