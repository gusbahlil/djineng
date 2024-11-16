import { BrowserRouter, Route, Routes } from 'react-router-dom'

import { ThemeProvider } from "@material-tailwind/react";
import HomeIndex from './app/home';
import NavbarComponent from './components/Navbar';
import Footer from './components/Footer';
import LegalIndex from './app/legal';
import ConsultancyIndex from './app/consultancy';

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
          </Routes>
        </BrowserRouter>
        <Footer />
      </ThemeProvider>
    </>
  )
}

export default App
