import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from './components/Header/Header';
import Home from './components/Home/Home';
import Products from './components/Products/Products';

function App() {

  return (
    <>
    <Header></Header>
      <BrowserRouter>
        <Routes>
          {/* подстановочный путь */}
          <Route path="/home" element={<Home />} />
          <Route path="/products" element={<Products />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
