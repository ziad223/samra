import About from "./components/about/About";
import About2 from "./components/about/About2";
import Footer from "./components/Footer";
import Hero from "./components/hero/Hero";
import LastestOffers from "./components/offers/LastestOffers";
import Services from "./components/services/Services";
import Statistics from "./components/statistics/Statistics";

// App.jsx
function App() {
  return (
    <div className="w-full font-cairo" dir="rtl">
      <Hero/>
      <About/>
      <About2/>
      <LastestOffers/>
      <Services/>
      <Statistics/>
      <Footer/>
    </div>
  );
}

export default App;