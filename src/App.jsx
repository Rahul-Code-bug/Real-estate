
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="home-page flex-1">
        <Home />
      </main>

      <Footer />
    </div>
  );
}

export default App;
