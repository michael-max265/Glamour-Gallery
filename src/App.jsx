import "./index.css";
import Header from "./components/header/Header";
import Body from "./components/body/Body";
import CollectionsApp from "./components/Collections/CollectionsApp";
import Products from "./components/Products/Products";
import Sales from "./components/Sales/Sales";
import Collections2App from "./components/Collections2/Collections2App";
import Shipping from "./components/Shipping/Shipping";
import Footer from "./components/Footer/Footer";

import "./../node_modules/bootstrap/dist/css/bootstrap.min.css";


function App() {
  return (
    <div className="app">
      <Header />
      <Body />
      <CollectionsApp />
      <Products />
      <Sales />
      <Collections2App />
      <Shipping />
      <Footer />
     
    </div>
  );
}

export default App;
