import { Link } from "react-router";
import {
  Zap,
  Droplets,
  Wind,
  Paintbrush,
  Sparkles,
  ArrowRight,
  MapPin,
} from "lucide-react";

const services = [
  {
    name: "Electrical Services",
    slug: "electrical",
    description:
      "Expert electrical repairs, installations, and maintenance for homes and businesses across Nigeria. From wiring to troubleshooting, our certified electricians handle it all safely and efficiently.",
    icon: Zap,
    image: "/images/electrical.jpg",
    features: [
      "Home wiring & rewiring",
      "Electrical troubleshooting",
      "Switch & socket installation",
      "Circuit breaker repairs",
      "Generator installation",
      "Solar panel installation",
    ],
    basePrice: "From ₦5,000",
    color: "bg-yellow-50 text-yellow-600",
  },
  {
    name: "Plumbing Services",
    slug: "plumbing",
    description:
      "Professional plumbing solutions including pipe repairs, leak detection, bathroom installations, and drainage services. Available nationwide across Nigeria with guaranteed workmanship.",
    icon: Droplets,
    image: "/images/plumbing.jpg",
    features: [
      "Pipe repairs & replacement",
      "Leak detection & fixing",
      "Bathroom installation",
      "Water heater setup",
      "Drainage cleaning",
      "Toilet repairs",
    ],
    basePrice: "From ₦4,000",
    color: "bg-blue-50 text-blue-600",
  },
  {
    name: "AC Repairs",
    slug: "ac-repairs",
    description:
      "Air conditioning installation, servicing, and repairs. Keep your space cool and comfortable with our expert HVAC technicians available throughout Nigeria.",
    icon: Wind,
    image: "/images/ac-repair.jpg",
    features: [
      "AC installation",
      "Gas refilling",
      "Compressor repairs",
      "Regular maintenance",
      "Duct cleaning",
      "Thermostat installation",
    ],
    basePrice: "From ₦6,000",
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    name: "Painting Services",
    slug: "painting",
    description:
      "Interior and exterior painting services for residential and commercial properties. Transform your space with our skilled painters using premium quality paints.",
    icon: Paintbrush,
    image: "/images/painting.jpg",
    features: [
      "Interior painting",
      "Exterior painting",
      "Wallpaper installation",
      "Decorative painting",
      "Primer application",
      "Color consultation",
    ],
    basePrice: "From ₦15,000",
    color: "bg-purple-50 text-purple-600",
  },
  {
    name: "Cleaning Services",
    slug: "cleaning",
    description:
      "Deep cleaning, regular maintenance cleaning, post-construction cleaning, and specialized cleaning services. Making homes and offices spotless across Nigeria.",
    icon: Sparkles,
    image: "/images/cleaning.jpg",
    features: [
      "Deep home cleaning",
      "Office cleaning",
      "Post-construction cleanup",
      "Carpet & upholstery",
      "Fumigation services",
      "Window cleaning",
    ],
    basePrice: "From ₦8,000",
    color: "bg-emerald-50 text-emerald-600",
  },
];

export default function Services() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-emerald-700 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Our Services</h1>
          <p className="text-emerald-100 max-w-xl">
            Professional home and business services available across all 36
            states in Nigeria. Choose a service category to find trusted
            providers near you.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="space-y-8">
          {services.map((service) => (
            <div
              key={service.slug}
              className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
                {/* Image */}
                <div className="h-56 md:h-auto">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="md:col-span-2 p-6 md:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className={`w-10 h-10 rounded-lg ${service.color} flex items-center justify-center`}
                      >
                        <service.icon className="h-5 w-5" />
                      </div>
                      <h2 className="text-xl font-bold text-gray-900">
                        {service.name}
                      </h2>
                    </div>

                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {service.description}
                    </p>

                    <div className="grid grid-cols-2 gap-2 mb-4">
                      {service.features.map((feature, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 text-sm text-gray-600"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t">
                    <div>
                      <span className="text-xs text-gray-500">Starting from</span>
                      <p className="text-lg font-bold text-emerald-700">
                        {service.basePrice}
                      </p>
                    </div>
                    <Link to={`/services/${service.slug}`}>
                      <button className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors">
                        View Providers
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Coverage Note */}
        <div className="mt-12 bg-emerald-50 rounded-xl p-6 flex items-start gap-4">
          <MapPin className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-emerald-900 mb-1">
              Nationwide Coverage
            </h3>
            <p className="text-sm text-emerald-700">
              Billions Partner operates across all 36 states and the FCT in
              Nigeria. No matter where you are located, we have verified
              service providers ready to assist you.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
