import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Masters from "./components/Masters";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import Booking from "./components/Booking";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Header />
      <Hero />
      <About />
      <Services />
      <Masters />
      <Gallery />
      <Reviews />
      <Booking />
      <Footer />
    </div>
  );
}