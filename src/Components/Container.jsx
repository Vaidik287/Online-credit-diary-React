import "../App.css";

const Container = ({ children }) => {
  return (
    <div className="border m-5 rounded-2xl border-b-gray-400 ">
      {children}
    </div>
  );
};

export default Container;