import "./App.css";
import MainCard from "./Components/Main-card";
import Heading from "./Components/Heading";
import Container from "./Components/Container";
import ItemsContainer from "./Components/Items-container";
import InputContainer from "./Components/Input-container";
import Buttons from "./Components/Buttons";
import TotalAmount from "./Components/Total-amount";

function App() {
  return (
    <>
    <div className="flex items-center justify-center min-h-screen p-6">
      <MainCard>
        <Heading></Heading>

        <Container>
          <InputContainer />
          <ItemsContainer/>
        </Container>
          
        <Buttons />
        <TotalAmount />
      </MainCard>
    </div>
    </>
  );
}

export default App;
