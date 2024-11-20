import { BrowserRouter, Route, Routes } from 'react-router-dom'

import { ThemeProvider } from "@material-tailwind/react";
import HomeIndex from './app/home';
import NavbarComponent from './components/Navbar';
import Footer from './components/Footer';
import LegalIndex from './app/legal';
import ConsultancyIndex from './app/consultancy';
import ListingsIndex from './app/listings';
import VillaIndex from './app/villa-lodundhu-1266712';

function App() {

  return (
    <>
      <ThemeProvider>
        <NavbarComponent />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomeIndex />} />
            <Route path="/consultancy" element={<ConsultancyIndex />} />
            <Route path="/legal" element={<LegalIndex />} />
            <Route path="/listings" element={<ListingsIndex />} />
            <Route path="/property/villa-lodundhu-1266712" element={<VillaIndex />} />
          </Routes>
        </BrowserRouter>
        <Footer />
      </ThemeProvider>
    </>
  )
}

export default App
