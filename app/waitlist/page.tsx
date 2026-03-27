import { Navbar } from "@/components/navbar";
import { Waitlist } from "@/components/waitlist";
import { Footer } from "@/components/footer";

export const metadata = {
  title: "Join the Waitlist | VCAA",
  description: "Join the VCAA waitlist to get early access to AI-powered deal flow intelligence.",
};

export default function WaitlistPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Waitlist />
      <Footer />
    </main>
  );
}
