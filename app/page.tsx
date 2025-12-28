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
        {/* <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
            December Support Request
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">Quick application • 2-3 minutes • Zero interest</p>
        </div> */}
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
