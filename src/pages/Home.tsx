import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import {
  Zap,
  Droplets,
  Wind,
  Paintbrush,
  Sparkles,
  Star,
  CheckCircle,
  MapPin,
  Phone,
  ArrowRight,
  Shield,
  Clock,
  Award,
} from "lucide-react";

const services = [
  {
    name: "Electrical",
    slug: "electrical",
    description: "Wiring, installations, repairs & maintenance",
    icon: Zap,
    image: "/images/electrical.jpg",
    color: "bg-yellow-50 text-yellow-600",
  },
  {
    name: "Plumbing",
    slug: "plumbing",
    description: "Leak repairs, pipe fitting, installations",
    icon: Droplets,
    image: "/images/plumbing.jpg",
    color: "bg-blue-50 text-blue-600",
  },
  {
    name: "AC Repairs",
    slug: "ac-repairs",
    description: "Installation, servicing & AC troubleshooting",
    icon: Wind,
    image: "/images/ac-repair.jpg",
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    name: "Painting",
    slug: "painting",
    description: "Interior & exterior painting services",
    icon: Paintbrush,
    image: "/images/painting.jpg",
    color: "bg-purple-50 text-purple-600",
  },
  {
    name: "Cleaning",
    slug: "cleaning",
    description: "Deep cleaning, home & office maintenance",
    icon: Sparkles,
    image: "/images/cleaning.jpg",
    color: "bg-emerald-50 text-emerald-600",
  },
];

const steps = [
  {
    icon: MapPin,
    title: "Choose Your Location",
    description: "Select your state and city anywhere in Nigeria",
  },
  {
    icon: Zap,
    title: "Pick a Service",
    description: "Browse our professional service categories",
  },
  {
    icon: Phone,
    title: "Book a Provider",
    description: "Connect with verified service professionals",
  },
  {
    icon: CheckCircle,
    title: "Get It Done",
    description: "Enjoy quality service with satisfaction guarantee",
  },
];

const stats = [
  { value: "500+", label: "Verified Providers" },
  { value: "10k+", label: "Completed Jobs" },
  { value: "36", label: "States Covered" },
  { value: "4.8", label: "Average Rating" },
];

const testimonials = [
  {
    name: "Chinedu Okafor",
    location: "Lagos",
    text: "Billions Partner connected me with an excellent electrician who fixed my wiring issues within hours. Highly professional service!",
    rating: 5,
  },
  {
    name: "Amaka Nwosu",
    location: "Abuja",
    text: "I found a great plumber through this platform. The booking process was seamless and the work quality exceeded my expectations.",
    rating: 5,
  },
  {
    name: "Ibrahim Musa",
    location: "Kano",
    text: "The AC repair service was top-notch. The technician was knowledgeable and fixed my unit quickly. Will definitely use again!",
    rating: 4,
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-700 via-emerald-800 to-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/hero.jpg')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 to-transparent" />

        <div className="container mx-auto px-4 py-20 md:py-28 relative">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-400/30 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-sm text-emerald-100">
                Now serving all 36 states across Nigeria
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Get Professional Services
              <span className="block text-emerald-400">
                Delivered to Your Door
              </span>
            </h1>

            <p className="text-lg text-gray-200 mb-8 leading-relaxed">
              Connect with trusted electricians, plumbers, AC technicians,
              painters, and cleaners. Quality service professionals available
              nationwide in Nigeria.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/services/electrical">
                <Button
                  size="lg"
                  className="bg-emerald-500 hover:bg-emerald-600 text-white gap-2"
                >
                  Book a Service
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/become-provider">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 gap-2"
                >
                  Become a Provider
                </Button>
              </Link>
            </div>

            <div className="flex items-center gap-6 mt-10 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-emerald-400" />
                <span>Verified Pros</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-emerald-400" />
                <span>Fast Response</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-emerald-400" />
                <span>Guaranteed Quality</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((stat, i) => (
              <div key={i}>
                <div className="text-2xl md:text-3xl font-bold text-emerald-700">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Our Services
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Professional services for your home and business needs. Choose from
              our range of expert service categories.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <div
                    className={`inline-flex items-center justify-center w-10 h-10 rounded-lg ${service.color} mb-3`}
                  >
                    <service.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {service.name}
                  </h3>
                  <p className="text-sm text-gray-500 mb-3">
                    {service.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-emerald-600 group-hover:gap-2 transition-all">
                    Book Now <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              How It Works
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Getting quality service is easy. Follow these simple steps to book
              a professional.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="text-center relative">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <step.icon className="h-7 w-7 text-emerald-600" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center text-white text-sm font-bold hidden lg:flex">
                  {i + 1}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-500">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Become Provider CTA */}
      <section className="py-16 bg-emerald-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Are You a Service Professional?
          </h2>
          <p className="text-emerald-100 max-w-xl mx-auto mb-8">
            Join our network of trusted providers and grow your business. Get
            access to customers across Nigeria and manage your bookings easily.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/become-provider">
              <Button
                size="lg"
                className="bg-white text-emerald-700 hover:bg-gray-100 gap-2"
              >
                Register as Provider
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              What Our Customers Say
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Real feedback from satisfied customers across Nigeria.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
              >
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star
                      key={j}
                      className={`h-4 w-4 ${
                        j < t.rating
                          ? "text-yellow-400 fill-yellow-400"
                          : "text-gray-200"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">
                      {t.name}
                    </p>
                    <p className="text-xs text-gray-500">{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="bg-gray-900 rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-emerald-600/10" />
            <div className="relative">
              <h2 className="text-3xl font-bold mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-gray-300 max-w-lg mx-auto mb-8">
                Book a trusted service professional today and experience the
                Billions Partner difference.
              </p>
              <Link to="/services/electrical">
                <Button
                  size="lg"
                  className="bg-emerald-500 hover:bg-emerald-600 gap-2"
                >
                  Book a Service Now
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
