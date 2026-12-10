import { Link } from "wouter";
import { MapPin, Phone, Mail } from "lucide-react";
import { SiWhatsapp, SiInstagram } from "react-icons/si";
import { useQuery } from "@tanstack/react-query";
import type { GlobalSettings } from "@shared/schema";

export default function Footer() {
  const { data } = useQuery<GlobalSettings>({ queryKey: ["/api/global-settings"] });
  const whatsapp = data?.whatsappNumber || "+971 50 203 8457";
  const email = data?.supportEmail || "info@helaleh.com";
  const address = data?.headquartersAddress || "Spain · Dubai, United Arab Emirates";

  return (
    <footer className="bg-[#1A1A1A] text-white" data-testid="footer">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div className="lg:col-span-1">
            <Link href="/">
              <div className="flex items-center mb-6 cursor-pointer">
                <img 
                  src="/helaleh-logo-transparent.png" 
                  alt="Helaleh Real Estate" 
                  className="h-12 w-auto object-contain" 
                />
              </div>
            </Link>
            <p className="text-[#8E8E93] text-sm leading-relaxed max-w-xs">
              Luxury homes and investments in Spain and Dubai, and the bridge between them.
            </p>
            <div className="flex items-center gap-4 mt-8">
              <a href="https://www.instagram.com/helaleh.munfort" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-[#333] flex items-center justify-center transition-colors hover:border-[#D4AF37]" data-testid="link-instagram">
                <SiInstagram size={16} className="text-[#8E8E93]" />
              </a>
              <a href={`https://wa.me/${whatsapp.replace(/[^\d]/g, "")}`} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-[#333] flex items-center justify-center transition-colors hover:border-[#D4AF37]" data-testid="link-whatsapp">
                <SiWhatsapp size={16} className="text-[#8E8E93]" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-[#D4AF37] mb-6 font-medium">Quick Links</h4>
            <ul className="space-y-4">
              {[
                { href: "/", label: "Home" },
                { href: "/buy?market=Spain", label: "Property in Spain" },
                { href: "/buy?market=Dubai", label: "Property in Dubai" },
                { href: "/prestigious-enclaves", label: "Where We Work" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span className="text-sm text-[#8E8E93] cursor-pointer transition-colors hover:text-white" data-testid={`link-footer-${link.label.toLowerCase().replace(/\s/g, '-')}`}>
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-[#D4AF37] mb-6 font-medium">Services</h4>
            <ul className="space-y-4">
              {[
                { label: "Prime Asset Acquisition", href: "/services/acquisition" },
                { label: "Premium Asset Disposition", href: "/services/disposition" },
                { label: "Strategic Advisory", href: "/strategic-advisory" },
                { label: "Golden Visa & Relocation", href: "/services/relocation" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href}>
                    <span className="text-sm text-[#8E8E93] cursor-pointer transition-colors hover:text-[#D4AF37]" data-testid={`link-footer-service-${item.label.toLowerCase().replace(/[\s&]+/g, "-")}`}>
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-[#D4AF37] mb-6 font-medium">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[#D4AF37] mt-0.5 flex-shrink-0" />
                <div className="flex flex-col">
                  <span className="text-sm text-[#8E8E93]">{address}</span>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[#D4AF37] flex-shrink-0" />
                <a href={`tel:${whatsapp.replace(/[^\d+]/g, "")}`} className="text-sm text-[#8E8E93] hover:text-white transition-colors">{whatsapp}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[#D4AF37] flex-shrink-0" />
                <a href={`mailto:${email}`} className="text-sm text-[#8E8E93] hover:text-white transition-colors">{email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#333] py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#8E8E93] tracking-wide">
            &copy; 2026 Helaleh Real Estate. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-xs text-[#8E8E93]">Spain</span>
            <span className="text-xs text-[#8E8E93]">Dubai</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
