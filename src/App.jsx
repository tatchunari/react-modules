import "./App.css";
import { Header } from "./componants/header";
import { MainContent } from "./componants/main";
import { ProductSection } from "./componants/section";
import { FAQ } from "./componants/faq";
import { Footer } from "./componants/footer";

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
