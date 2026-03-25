import "../App.css";

const MainCard = ({children}) => {
  return (
    <div className="flex flex-col border border-black mt-1 mb-1 ml-8 mr-8 rounded-2xl shrink-0 w-full md:w-3/5 lg:w-7/12">{children}</div>
  )
}

export default MainCard;