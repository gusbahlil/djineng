import { BrowserRouter, Route, Routes } from 'react-router-dom'

import { ThemeProvider } from "@material-tailwind/react";
import HomeIndex from './app/home';
import NavbarComponent from './components/Navbar';
import Footer from './components/Footer';

function App() {

  return (
    <>
      <ThemeProvider>
        <NavbarComponent />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomeIndex />} />
          </Routes>
        </BrowserRouter>
        <Footer />
      </ThemeProvider>
    </>
  )
}

export default App
