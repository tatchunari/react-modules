import "./App.css";
import {Header, MainContent, ProductSection, Footer} from "./components/componentsMain.jsx";
import FAQ from "./components/Foq.jsx";




function App() {
  return (
    <div>
      <Header />
      <MainContent />
      <ProductSection />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;