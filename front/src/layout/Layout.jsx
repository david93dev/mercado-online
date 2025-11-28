import FooterAnimated from "@/components/mvpblocks/footer-animated";
import Header from "@/components/mvpblocks/Header";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="w-full min-h-screen bg-zinc-100">
      {/* Seu Header fixo */}
      <Header />

      <main className="pt-30 px-10 w-full">
        <Outlet />
      </main>

      <FooterAnimated />
    </div>
  );
};

export default Layout;
