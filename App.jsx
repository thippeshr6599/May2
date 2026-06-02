import { BrowserRouter, Routes, Route } from "react-router-dom";
import Taskname from "./Taskname";
import Pagination from "./Pagination";

function App() {
  return (
    
    <>
      <Taskname/>

      <BrowserRouter>
        <Routes>
         <Route path="/" element={<Pagination />} />
         <Route path="/Pagination" element={<Pagination />} />
        </Routes>
      </BrowserRouter>
    </>
    
  );
}
export default App;

