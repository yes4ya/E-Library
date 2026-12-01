import { Hero } from "../components/home/Hero";
import { PopularBooks } from "../components/home/PopularBooks";
import { Features } from "../components/home/Features";
import { About } from "../components/home/About";
import { Testimonials } from "../components/home/Testimonials";
import { Faq } from "../components/home/Faq";
import { Download } from "../components/home/Download";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <About />
      <PopularBooks />
      <Testimonials />
      <Faq />
      <Download />
    </>
  );
}
