import "./App.css";
import { Header, MainContent, ProductSection, Footer} from "./components/webpage";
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
