import Banner from "@/components/Banner";
import Demo from "@/components/Demo";
import Evaluate from "@/components/Evaluate";
import Faq from "@/components/Faq";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Testimonial from "@/components/Testimonial";

export default function Home() {
  return (
    <>
      <Header />
      <Evaluate />
      <Features />
      <Demo />
      <Faq />
      <Testimonial />
      <Banner />
      <Footer />
    </>
  );
}
