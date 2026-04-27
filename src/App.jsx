import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import CTAsection from "./Components/CTAsection";
import HomeSolutions from "./Components/HomeSolutions";
import Footer from "./Components/Footer";
import Navbar from "./Components/Navbar";
import OurProjects from "./Components/OurProjects";
import Testimonials from "./Components/Testimonials";
import CoreValues from "./Components/Corevalues";
import Blog from "./Pages/Blog";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <HomeSolutions />
              <OurProjects />
              <CoreValues />
              <Testimonials />
              <CTAsection />
            </>
          }
        />
        <Route path="/blog" element={<Blog />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
export default App;
