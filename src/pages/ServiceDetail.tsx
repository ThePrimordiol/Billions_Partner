import { useState } from "react";
import { useParams, Link } from "react-router";
import { trpc } from "@/providers/trpc";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import {
  Zap,
  Droplets,
  Wind,
  Paintbrush,
  Sparkles,
  Star,
  MapPin,
  Phone,
  Search,
  Filter,
  ArrowRight,
  Loader2,
  User,
} from "lucide-react";
import { nigeriaStates, majorCities } from "@contracts/nigeria";

const serviceIcons: Record<string, React.ElementType> = {
  electrical: Zap,
  plumbing: Droplets,
  "ac-repairs": Wind,
  painting: Paintbrush,
  cleaning: Sparkles,
};

const serviceImages: Record<string, string> = {
  electrical: "/images/electrical.jpg",
  plumbing: "/images/plumbing.jpg",
  "ac-repairs": "/images/ac-repair.jpg",
  painting: "/images/painting.jpg",
  cleaning: "/images/cleaning.jpg",
};

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: service, isLoading: serviceLoading } =
    trpc.service.getBySlug.useQuery({ slug: slug || "" }, { enabled: !!slug });

  const { data: providers, isLoading: providersLoading } =
    trpc.provider.listByService.useQuery(
      { serviceSlug: slug || "" },
      { enabled: !!slug }
    );

  const IconComponent = serviceIcons[slug || ""] || Zap;
  const serviceImage = serviceImages[slug || ""] || "/images/electrical.jpg";
  const cities = selectedState ? majorCities[selectedState] || [] : [];

  // Filter providers
  const filteredProviders = (providers || []).filter((p) => {
    const matchesState = !selectedState || p.state === selectedState;
    const matchesCity = !selectedCity || p.city === selectedCity;
    const matchesSearch =
      !searchQuery ||
      p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.city?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesState && matchesCity && matchesSearch;
  });


  if (serviceLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <img
          src={serviceImage}
          alt={service?.name || "Service"}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <div className="container mx-auto">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-lg flex items-center justify-center">
                <IconComponent className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-white">
                {service?.name || slug}
              </h1>
            </div>
            <p className="text-white/80 max-w-xl">
              {service?.description}
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Filters */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search providers by name or city..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-3">
              <Select value={selectedState} onValueChange={setSelectedState}>
                <SelectTrigger className="w-44">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="All States" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All States</SelectItem>
                  {nigeriaStates.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedCity} onValueChange={setSelectedCity}>
                <SelectTrigger className="w-44">
                  <MapPin className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="All Cities" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Cities</SelectItem>
                  {cities.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Provider List */}
          <div className="lg:col-span-2">
            <h2 className="text-lg font-semibold mb-4">
              Available Providers ({filteredProviders.length})
            </h2>

            {providersLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-6 w-6 animate-spin text-emerald-600" />
              </div>
            ) : filteredProviders.length === 0 ? (
              <div className="bg-white rounded-xl p-8 text-center border border-gray-100">
                <User className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500 mb-2">No providers found</p>
                <p className="text-sm text-gray-400">
                  Try adjusting your filters or check back later
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredProviders.map((provider) => (
                  <div
                    key={provider.id}
                    className="bg-white rounded-xl p-5 border border-gray-100 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">
                          {provider.name?.charAt(0) || "P"}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">
                            {provider.name}
                          </h3>
                          <p className="text-sm text-gray-500">
                            {provider.serviceName}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-full">
                        <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
                        <span className="text-sm font-medium text-yellow-700">
                          {provider.rating || "0.0"}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 mb-3">
                      {provider.bio || "Professional service provider"}
                    </p>

                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {provider.city}, {provider.state}
                      </span>
                      {provider.experience && (
                        <span>{provider.experience} experience</span>
                      )}
                      {provider.completedJobs ? (
                        <span>{provider.completedJobs} jobs completed</span>
                      ) : null}
                    </div>

                    <div className="flex items-center gap-3 pt-3 border-t">
                      <Link
                        to={`/book/${provider.id}`}
                        className="flex-1"
                      >
                        <Button
                          size="sm"
                          className="w-full bg-emerald-600 hover:bg-emerald-700"
                        >
                          Book Now
                          <ArrowRight className="h-4 w-4 ml-1" />
                        </Button>
                      </Link>
                      {provider.phone && (
                        <a href={`tel:${provider.phone}`}>
                          <Button variant="outline" size="sm" className="gap-2">
                            <Phone className="h-4 w-4" />
                            Call
                          </Button>
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Map & Info */}
          <div className="space-y-6">
            {/* Map */}
            <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
              <h3 className="font-semibold mb-3">Provider Locations</h3>
              <div
                id="provider-map"
                className="w-full h-72 rounded-lg bg-gray-100 overflow-hidden relative"
              >
                {/* Nigeria Map Placeholder - In production, integrate Leaflet here */}
                <iframe
                  title="Provider Locations"
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=2.5,4.0,14.5,14.0&layer=mapnik${
                    filteredProviders[0]?.latitude && filteredProviders[0]?.longitude
                      ? `&marker=${filteredProviders[0].latitude},${filteredProviders[0].longitude}`
                      : ""
                  }`}
                  className="w-full h-full border-0"
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Showing provider locations across Nigeria
              </p>
            </div>

            {/* Service Info */}
            <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
              <h3 className="font-semibold mb-3">Service Details</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Base Price</span>
                  <span className="font-medium">
                    ₦{Number(service?.basePrice || 0).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Coverage</span>
                  <span className="font-medium">Nationwide</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Providers</span>
                  <span className="font-medium">
                    {filteredProviders.length} available
                  </span>
                </div>
              </div>
            </div>

            {/* Become Provider CTA */}
            <div className="bg-emerald-50 rounded-xl p-5">
              <h3 className="font-semibold text-emerald-900 mb-2">
                Are you a {service?.name?.toLowerCase()} professional?
              </h3>
              <p className="text-sm text-emerald-700 mb-4">
                Join our network and reach more customers across Nigeria.
              </p>
              <Link to="/become-provider">
                <Button
                  variant="outline"
                  className="w-full border-emerald-600 text-emerald-700 hover:bg-emerald-100"
                >
                  Become a Provider
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
