import "./App.css";
import FlipkartNavbar from "./FlipkartNavbar";
import ProductCard from "./ProductCard";

function App() {
  return (
    <>
      <FlipkartNavbar />

      <div className="product-container">
        <ProductCard
          image="https://cdn.mos.cms.futurecdn.net/eX6Rte42SVcQ6hYNiRAXx5.jpg"
          name="Smart Phone"
          price="₹15,999"
        />

        <ProductCard
          image="https://png.pngtree.com/png-vector/20250522/ourmid/pngtree-modern-laptop-computer-with-screen-open-technology-digital-device-png-image_16345445.png"
          name="Laptop"
          price="₹55,999"
        />

        <ProductCard
          image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDeJDWXx8-NQcMfBfuHO_s-FwE7ey5k-ZIyDGKcyWFLUTGK-OSuBSPj3w&s"
          name="Running Shoes"
          price="₹2,999"
        />

        <ProductCard
          image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThVpyylEknDru2ToyxXCnNl026yBj-QNRUBtu8_EnwfkNxUID9aEqsu4I&s"
          name="Trendy Watch"
          price="₹1,500"
        />
  
      </div>
    </>
  );
}

export default App;

