import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { LawCategories } from "./components/LawCategories";
import { DiagramSection } from "./components/DiagramSection";
import { NewsSection } from "./components/NewsSection";
import { ForumSection } from "./components/ForumSection";
import { AboutSection } from "./components/AboutSection";
import { Footer } from "./components/Footer";
import { LegalChatWidget } from "./components/LegalChatWidget";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <LawCategories />
        <DiagramSection />
        <NewsSection />
        <ForumSection />
        <AboutSection />
      </main>
      <Footer />
      <LegalChatWidget />
    </div>
  );
}
