import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { trpc } from "@/providers/trpc";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Calendar,
  Clock,
  Loader2,
  CheckCircle,
  CreditCard,
} from "lucide-react";
import { nigeriaStates, majorCities } from "@contracts/nigeria";

declare global {
  interface Window {
    PaystackPop: any;
  }
}

export default function BookService() {
  const { providerId } = useParams<{ providerId: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [step, setStep] = useState<"form" | "payment" | "success">("form");
  const [bookingId, setBookingId] = useState<number>(0);

  const [formData, setFormData] = useState({
    description: "",
    address: "",
    state: "",
    city: "",
    scheduledDate: "",
    scheduledTime: "",
    amount: "",
  });

  const { data: provider } = trpc.provider.getById.useQuery(
    { id: Number(providerId) },
    { enabled: !!providerId }
  );

  const { data: paystackKey } = trpc.payment.getPublicKey.useQuery();

  const bookingMutation = trpc.booking.create.useMutation({
    onSuccess: (data) => {
      setBookingId(data.id);
      setStep("payment");
    },
  });

  const verifyMutation = trpc.payment.verify.useMutation({
    onSuccess: () => {
      setStep("success");
    },
  });

  const cities = formData.state ? majorCities[formData.state] || [] : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!providerId || !user) return;

    const customerId = "id" in user && typeof user.id === "number" ? user.id : undefined;
    const localCustomerId =
      "unionId" in user ? undefined : user?.id;

    const scheduledDateTime = new Date(
      `${formData.scheduledDate}T${formData.scheduledTime || "09:00"}`
    );

    bookingMutation.mutate({
      customerId,
      localCustomerId,
      providerId: Number(providerId),
      serviceCategoryId: provider?.serviceCategoryId || 1,
      description: formData.description,
      address: formData.address,
      state: formData.state,
      city: formData.city,
      scheduledDate: scheduledDateTime.toISOString(),
      amount: formData.amount || undefined,
    });
  };

  const handlePaystackPayment = () => {
    if (!paystackKey?.publicKey || !user?.email) return;

    const amountInKobo = Math.round(
      parseFloat(formData.amount || "5000") * 100
    );

    const handler = window.PaystackPop.setup({
      key: paystackKey.publicKey,
      email: user.email || "customer@billionspartner.ng",
      amount: amountInKobo,
      currency: "NGN",
      ref: `BP_${Date.now()}_${bookingId}`,
      callback: function () {
        verifyMutation.mutate({
          reference: `BP_${Date.now()}_${bookingId}`,
        });
      },
      onClose: function () {
        // User closed payment modal
      },
    });
    handler.openIframe();
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-xl p-8 max-w-md w-full text-center shadow-sm border">
          <CreditCard className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">Login Required</h2>
          <p className="text-gray-600 mb-6">
            Please login or create an account to book a service.
          </p>
          <div className="flex gap-3 justify-center">
            <Button variant="outline" onClick={() => navigate("/login")}>
              Login
            </Button>
            <Button
              className="bg-emerald-600 hover:bg-emerald-700"
              onClick={() => navigate("/register")}
            >
              Register
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (step === "success") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-xl p-8 max-w-md w-full text-center shadow-sm border">
          <CheckCircle className="h-16 w-16 text-emerald-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Booking Confirmed!</h2>
          <p className="text-gray-600 mb-6">
            Your service has been booked successfully. The provider will contact
            you shortly to confirm the details.
          </p>
          <div className="flex gap-3 justify-center">
            <Button variant="outline" onClick={() => navigate("/bookings")}>
              View My Bookings
            </Button>
            <Button
              className="bg-emerald-600 hover:bg-emerald-700"
              onClick={() => navigate("/")}
            >
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (step === "payment") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-xl p-8 max-w-md w-full shadow-sm border">
          <h2 className="text-xl font-bold mb-4">Complete Payment</h2>
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">Service</span>
              <span className="font-medium">{provider?.serviceName}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">Provider</span>
              <span className="font-medium">{provider?.name}</span>
            </div>
            <div className="border-t pt-2 flex justify-between">
              <span className="font-semibold">Total</span>
              <span className="font-bold text-emerald-700">
                ₦{parseFloat(formData.amount || "5000").toLocaleString()}
              </span>
            </div>
          </div>
          <Button
            className="w-full bg-emerald-600 hover:bg-emerald-700 h-12"
            onClick={handlePaystackPayment}
            disabled={verifyMutation.isPending}
          >
            {verifyMutation.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
            ) : (
              <CreditCard className="h-4 w-4 mr-2" />
            )}
            Pay with Paystack
          </Button>
          <Button
            variant="ghost"
            className="w-full mt-2"
            onClick={() => setStep("form")}
          >
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        {/* Provider Info */}
        {provider && (
          <div className="bg-white rounded-xl p-5 mb-6 border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold text-lg">
              {provider.name?.charAt(0)}
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">{provider.name}</h2>
              <p className="text-sm text-gray-500">
                {provider.serviceName} - {provider.city}, {provider.state}
              </p>
            </div>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-gray-100 space-y-6"
        >
          <h1 className="text-2xl font-bold text-gray-900 mb-6">
            Book Service
          </h1>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="description">Service Description *</Label>
              <Textarea
                id="description"
                required
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Describe what you need..."
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Service Address *</Label>
              <Input
                id="address"
                required
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                placeholder="Enter the address where service is needed"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>State *</Label>
                <Select
                  value={formData.state}
                  onValueChange={(v) =>
                    setFormData({ ...formData, state: v, city: "" })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select state" />
                  </SelectTrigger>
                  <SelectContent>
                    {nigeriaStates.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>City *</Label>
                <Select
                  value={formData.city}
                  onValueChange={(v) =>
                    setFormData({ ...formData, city: v })
                  }
                  disabled={!formData.state}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select city" />
                  </SelectTrigger>
                  <SelectContent>
                    {cities.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date" className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Preferred Date *
                </Label>
                <Input
                  id="date"
                  type="date"
                  required
                  value={formData.scheduledDate}
                  onChange={(e) =>
                    setFormData({ ...formData, scheduledDate: e.target.value })
                  }
                  min={new Date().toISOString().split("T")[0]}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time" className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Preferred Time *
                </Label>
                <Input
                  id="time"
                  type="time"
                  required
                  value={formData.scheduledTime}
                  onChange={(e) =>
                    setFormData({ ...formData, scheduledTime: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount" className="flex items-center gap-2">
                <CreditCard className="h-4 w-4" />
                Budget Amount (₦)
              </Label>
              <Input
                id="amount"
                type="number"
                value={formData.amount}
                onChange={(e) =>
                  setFormData({ ...formData, amount: e.target.value })
                }
                placeholder="Enter your budget (optional)"
                min="1000"
              />
            </div>
          </div>

          <Button
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 h-12"
            disabled={bookingMutation.isPending}
          >
            {bookingMutation.isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                Processing...
              </>
            ) : (
              "Continue to Payment"
            )}
          </Button>
        </form>
      </div>
    </div>
  );
}
