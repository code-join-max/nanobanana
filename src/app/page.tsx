import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ImageUpload from "./components/ImageUpload";
import Features from "./components/Features";
import UseCases from "./components/UseCases";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <Navbar />
      <main>
        <Hero />
        <ImageUpload />
        <Features />
        <UseCases />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
