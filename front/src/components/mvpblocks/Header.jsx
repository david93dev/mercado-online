import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight, LogOut, User } from "lucide-react";
import logo from "../../assets/img/logo2.png";
import { useNavigate } from "react-router-dom";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Produtos", href: "/produtos" },
  { name: "Promoções", href: "/promocoes" },
  { name: "Usuários", href: "/usuarios" },

];

export default function Header() {
  const navigate = useNavigate();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);

    // Carregar usuário
    const user = localStorage.getItem("usuario");
    if (user) setUsuario(JSON.parse(user));

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("usuario");
    setUsuario(null);
    navigate("/login");
  };

  return (
    <motion.header
      className="fixed top-0 right-0 left-0 z-50 transition-all duration-300"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      style={{
        backdropFilter: "blur(20px)",
        backgroundColor: isScrolled
          ? "rgba(255, 255, 255, 0.85)"
          : "transparent",
        boxShadow: isScrolled
          ? "0 8px 32px rgba(0, 0, 0, 0.15)"
          : "none",
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between lg:h-20">
          
          {/* LOGO */}
          <motion.a
            href="/"
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
          >
            <div className="flex items-center justify-center">
              <img src={logo} alt="logo" className="w-5" />
            </div>
            <span className="bg-linear-to-r from-indigo-500 to-indigo-700 bg-clip-text text-xl font-bold text-transparent">
              Mercado Online
            </span>
          </motion.a>

          {/* DESKTOP NAV */}
          <nav className="hidden items-center space-x-8 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-foreground font-medium transition-colors duration-200 hover:text-indigo-500"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* DESKTOP BUTTONS - USUÁRIO LOGADO */}
          <div className="hidden items-center space-x-4 lg:flex">
            {usuario ? (
              <>
                <div className="flex items-center gap-2 text-indigo-600 font-medium">
                  <User className="h-5 w-5" />
                  {usuario.nome}
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-red-600 hover:text-red-700 font-medium"
                >
                  <LogOut className="h-5 w-5" /> Sair
                </button>
              </>
            ) : (
              <>
                <a
                  href="/login"
                  className="text-foreground font-medium transition-colors duration-200 hover:text-indigo-500"
                >
                  Entrar
                </a>

                <motion.a
                  href="/signup"
                  whileHover={{ scale: 1.05 }}
                  className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-indigo-500 to-indigo-700 px-6 py-2.5 font-medium text-white"
                >
                  Criar Conta <ArrowRight className="h-4 w-4" />
                </motion.a>
              </>
            )}
          </div>

          {/* BOTÃO MOBILE */}
          <motion.button
            className="hover:bg-muted rounded-lg p-2 transition-colors duration-200 lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </motion.button>
        </div>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              className="lg:hidden overflow-hidden"
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-white/90 backdrop-blur-lg rounded-xl border mt-4 py-4 shadow-lg">

                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="block px-4 py-3 font-medium text-foreground hover:bg-zinc-100"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                ))}

                <div className="border-t mt-2 pt-2">

                  {usuario ? (
                    <>
                      <div className="flex items-center gap-2 px-4 py-2 text-indigo-600 font-medium">
                        <User className="h-5 w-5" /> {usuario.nome}
                      </div>

                      <button
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          handleLogout();
                        }}
                        className="block w-full text-left text-red-600 px-4 py-2 font-medium hover:bg-zinc-100"
                      >
                        <LogOut className="inline h-4 w-4 mr-2" /> Sair
                      </button>
                    </>
                  ) : (
                    <>
                      <a
                        href="/login"
                        className="block w-full px-4 py-2 font-medium hover:bg-zinc-100"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Entrar
                      </a>

                      <a
                        href="/signup"
                        className="block w-full px-4 py-2 font-medium bg-indigo-600 text-white rounded-lg mx-4 mt-2 text-center hover:bg-indigo-700"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Criar Conta
                      </a>
                    </>
                  )}

                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.header>
  );
}
