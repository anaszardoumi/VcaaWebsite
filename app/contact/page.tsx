import { Navbar } from "@/components/navbar";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export const metadata = {
  title: "Contact Us | VCAA",
  description: "Get in touch with VCAA. We'd love to hear from you.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Contact />
      <Footer />
    </main>
  );
}
