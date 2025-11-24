"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import Button from "../ui/Button";
import Container from "../ui/Container";
import { cn, navigateToContactForm } from "@/lib/utils";

const navLinks = [
  { name: "首页", href: "/" },
  { name: "GEO服务", href: "/services/geo" },
  { name: "观点洞察", href: "/blog" },
  { name: "常见问题", href: "/faq" },
  { name: "关于我们", href: "/about" },
];

export default function Header() {
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleContactClick = () => {
    navigateToContactForm(router, 'header');
  };

  const handleMobileContactClick = () => {
    setIsMobileMenuOpen(false);
    navigateToContactForm(router, 'header-mobile');
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-lg border-b border-gray-200 shadow-lg"
          : "bg-white/90 backdrop-blur-md border-b border-gray-100"
      )}
    >
      <Container>
        <div className="flex items-center justify-between h-20">
          {/* 左侧：Logo和导航 */}
          <div className="flex items-center gap-12">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="text-xl sm:text-2xl font-bold text-violet-800 dark:text-violet-300 hover:opacity-90 transition-colors">
                移山科技
              </div>
              <div className="text-xs text-[#64748B] hidden sm:block">
                GEO专家
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => window.dispatchEvent(new CustomEvent('closeAllModals'))}
                  className="text-[#475569] hover:text-[#0EA5E9] transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#0EA5E9] group-hover:w-full transition-all duration-300" />
                </Link>
              ))}
            </nav>
          </div>

          {/* 右侧：电话和按钮 */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="tel:4009909800"
              className="flex items-center gap-2 text-gray-800 hover:text-blue-600 transition-colors font-semibold text-base"
            >
              <Phone size={20} className="text-blue-600" />
              <span>400-990-9800</span>
            </a>
            <Button
              variant="primary"
              size="md"
              onClick={handleContactClick}
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl"
            >
              获取专属诊断
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-gray-900 p-3"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </Container>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white/95 backdrop-blur-lg border-t border-gray-200"
          >
            <Container>
              <nav className="flex flex-col py-5 space-y-5">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-[#475569] hover:text-[#0EA5E9] transition-colors py-2"
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="pt-2 space-y-3">
                  <Button
                    variant="primary"
                    size="md"
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl"
                    onClick={handleMobileContactClick}
                  >
                    获取专属诊断
                  </Button>
                  <a
                    href="tel:4009909800"
                    className="flex items-center justify-center gap-2 text-gray-800 hover:text-blue-600 transition-colors font-semibold text-base py-2"
                  >
                    <Phone size={20} className="text-blue-600" />
                    <span>400-990-9800</span>
                  </a>
                </div>
              </nav>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

