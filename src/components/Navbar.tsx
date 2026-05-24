import { useState } from "react";
import { Link, useLocation } from "react-router";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Menu,
  Wrench,
  Zap,
  Droplets,
  Wind,
  Paintbrush,
  Sparkles,
  User,
  LogOut,
  ChevronDown,
  Shield,
} from "lucide-react";

const serviceLinks = [
  { name: "Electrical", slug: "electrical", icon: Zap },
  { name: "Plumbing", slug: "plumbing", icon: Droplets },
  { name: "AC Repairs", slug: "ac-repairs", icon: Wind },
  { name: "Painting", slug: "painting", icon: Paintbrush },
  { name: "Cleaning", slug: "cleaning", icon: Sparkles },
];

export function Navbar() {
  const { isAuthenticated, isAdmin, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-bold text-xl">
          <Wrench className="h-6 w-6 text-emerald-600" />
          <span className="text-emerald-700">Billions</span>
          <span className="text-gray-700">Partner</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <Link
            to="/"
            className={`text-sm font-medium transition-colors hover:text-emerald-600 ${
              isActive("/") ? "text-emerald-600" : "text-gray-600"
            }`}
          >
            Home
          </Link>

          <div className="relative group">
            <button className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-emerald-600 transition-colors">
              Services <ChevronDown className="h-3 w-3" />
            </button>
            <div className="absolute top-full left-0 w-56 bg-white border rounded-lg shadow-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              {serviceLinks.map((service) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                >
                  <service.icon className="h-4 w-4 text-emerald-500" />
                  {service.name}
                </Link>
              ))}
            </div>
          </div>

          <Link
            to="/become-provider"
            className={`text-sm font-medium transition-colors hover:text-emerald-600 ${
              isActive("/become-provider")
                ? "text-emerald-600"
                : "text-gray-600"
            }`}
          >
            Become a Provider
          </Link>

          <Link
            to="/contact"
            className={`text-sm font-medium transition-colors hover:text-emerald-600 ${
              isActive("/contact") ? "text-emerald-600" : "text-gray-600"
            }`}
          >
            Contact
          </Link>
        </div>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-3">
          {isAdmin && (
            <Link to="/admin">
              <Button variant="outline" size="sm" className="gap-2">
                <Shield className="h-4 w-4" />
                Admin
              </Button>
            </Link>
          )}

          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <Link to="/bookings">
                <Button variant="ghost" size="sm" className="gap-2">
                  <User className="h-4 w-4" />
                  My Bookings
                </Button>
              </Link>
              <Button
                variant="ghost"
                size="sm"
                onClick={logout}
                className="gap-2 text-red-500 hover:text-red-600"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login">
                <Button variant="ghost" size="sm">
                  Log In
                </Button>
              </Link>
              <Link to="/register">
                <Button
                  size="sm"
                  className="bg-emerald-600 hover:bg-emerald-700"
                >
                  Get Started
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-80">
            <SheetTitle className="flex items-center gap-2 font-bold text-xl mb-6">
              <Wrench className="h-6 w-6 text-emerald-600" />
              <span className="text-emerald-700">Billions</span>
              <span className="text-gray-700">Partner</span>
            </SheetTitle>

            <div className="flex flex-col gap-4">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-gray-600 hover:text-emerald-600"
              >
                Home
              </Link>

              <div className="text-sm font-medium text-gray-500">Services</div>
              <div className="pl-4 flex flex-col gap-2">
                {serviceLinks.map((service) => (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 text-sm text-gray-600 hover:text-emerald-600"
                  >
                    <service.icon className="h-4 w-4" />
                    {service.name}
                  </Link>
                ))}
              </div>

              <Link
                to="/become-provider"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-gray-600 hover:text-emerald-600"
              >
                Become a Provider
              </Link>

              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-gray-600 hover:text-emerald-600"
              >
                Contact
              </Link>

              {isAdmin && (
                <Link
                  to="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-medium text-emerald-600"
                >
                  Admin Panel
                </Link>
              )}

              <div className="border-t pt-4 mt-2">
                {isAuthenticated ? (
                  <div className="flex flex-col gap-2">
                    <Link to="/bookings" onClick={() => setMobileOpen(false)}>
                      <Button variant="outline" size="sm" className="w-full gap-2">
                        <User className="h-4 w-4" />
                        My Bookings
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        logout();
                        setMobileOpen(false);
                      }}
                      className="w-full gap-2 text-red-500"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2">
                    <Link to="/login" onClick={() => setMobileOpen(false)}>
                      <Button variant="outline" size="sm" className="w-full">
                        Log In
                      </Button>
                    </Link>
                    <Link to="/register" onClick={() => setMobileOpen(false)}>
                      <Button
                        size="sm"
                        className="w-full bg-emerald-600 hover:bg-emerald-700"
                      >
                        Get Started
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
