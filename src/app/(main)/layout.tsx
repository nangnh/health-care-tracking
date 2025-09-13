import { Metadata } from "next";

import TopBar from "@/components/layout/topbar";
import Footer from "@/components/layout/footer";
import GoTopButton from "@/components/layout/go-top-button";
import { AuthGuard } from "@/components/auth-guard";

export const metadata: Metadata = {
  title: "Arent Health Care | Digital Healthcare Platform",
  description: "Arent Health Care is a modern web application for healthcare.",
};

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-light font-sans transition-colors duration-300">
        <TopBar />
        <main className="pt-20 pb-32 mx-auto">
          {children}
        </main>
        <Footer />
        <GoTopButton />
      </div>
    </AuthGuard>
  );
}
