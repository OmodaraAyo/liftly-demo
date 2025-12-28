import ContactSection from "@/components/contact";
import Footer from "@/components/footer";
import HeroSection from "@/components/hero-section";
import HowItWorksSection from "@/components/how-it-works";
import MissionSection from "@/components/mission";
import SeasonGreetingsSection from "@/components/season-greetings";
import UseCasesSection from "@/components/use-case";

export default function Page() {
  return (
    <main className="min-h-screen bg-background font-inter">
      <div className="mx-auto max-w-full">
        <HeroSection />
        <MissionSection />
        <SeasonGreetingsSection />
        <UseCasesSection />
        <HowItWorksSection />
        <ContactSection />
        <Footer />
      </div>
    </main>
  );
}
