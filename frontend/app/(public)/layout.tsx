import Header from "@/components/public/Header";
import Footer from "@/components/public/Footer";

/* The public website: every page in app/(public) gets the same header and footer. */
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
