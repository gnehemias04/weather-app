import { useState } from "react";
import Cards from "./components/cards";
import Footer from "./components/footer";
import Hightlights from "./components/hightlights";
import Modal from "./components/modal";
import SideBar from "./components/SideBar";

function App() {
  const [toggle, setToggle] = useState(false);
  const [selectedCity, setSelectedCity] = useState("london");
  console.log(selectedCity);

  return (
    <div className="bg-[#1e213a] w-screen min-h-screen flex flex-col items-center md:flex-row">
      <Modal
        toggle={toggle}
        setToggle={setToggle}
        onSelectCity={setSelectedCity}
      />
      <SideBar
        toggle={toggle}
        setToggle={setToggle}
        selectedCity={selectedCity}
      />
      <main className="w-full md:w-[70%] bg-[#100E1D] flex flex-col justify-center items-center">
        <Cards selectedCity={selectedCity} />
        <Hightlights selectedCity={selectedCity} />
        <Footer />
      </main>
    </div>
  );
}

export default App;
