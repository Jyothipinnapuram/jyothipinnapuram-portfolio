import Footer from "@/components/Footer";

export const metadata = {
  title: "Jyothi | About"
};
export default function Layout({ children }) {
  return (
    <>
      {children}
      <Footer />
    </>
  );
}
