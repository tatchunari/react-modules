import "./App.css";
import { Header, MainContent, Footer } from "./components/WebSection";
import { ProductSection } from "./components/ProductSection"; 
import { FAQ } from "./components/FAQ";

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
