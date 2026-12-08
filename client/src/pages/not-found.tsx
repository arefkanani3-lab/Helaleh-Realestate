import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAFAFA] pt-20">
      <div className="text-center px-6">
        <p className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-4 font-medium">
          Page Not Found
        </p>
        <h1 className="font-serif text-5xl md:text-7xl text-[#1A1A1A] mb-4">404</h1>
        <p className="text-[#8E8E93] text-sm mb-8 max-w-md mx-auto leading-relaxed">
          The page you're looking for doesn't exist or has been moved to a new address.
        </p>
        <Link href="/">
          <span
            className="inline-block px-8 py-3 bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] text-[#1A1A1A] rounded-md text-xs tracking-[0.2em] uppercase font-medium cursor-pointer transition-opacity hover:opacity-90"
            data-testid="button-go-home"
          >
            Return Home
          </span>
        </Link>
      </div>
    </div>
  );
}
