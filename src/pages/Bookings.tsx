import { useState } from "react";
import { Link } from "react-router";
import { trpc } from "@/providers/trpc";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  MapPin,
  Phone,
  MessageSquare,
  Loader2,
  ArrowRight,
  PackageOpen,
} from "lucide-react";

export default function Bookings() {
  const { user, isAuthenticated } = useAuth();
  const [selectedBooking, setSelectedBooking] = useState<number | null>(null);

  const customerId =
    user && "unionId" in user && user.unionId ? user.id : undefined;
  const localCustomerId =
    user && !("unionId" in user) ? user?.id : undefined;

  const { data: bookings, isLoading } = trpc.booking.listByCustomer.useQuery(
    { customerId, localCustomerId },
    { enabled: isAuthenticated }
  );

  const { data: messages } = trpc.message.getByBooking.useQuery(
    { bookingId: selectedBooking || 0 },
    { enabled: !!selectedBooking }
  );

  const sendMessageMutation = trpc.message.send.useMutation({
    onSuccess: () => {
      // Refetch messages
    },
  });

  const [chatInput, setChatInput] = useState("");

  const handleSendMessage = () => {
    if (!chatInput.trim() || !selectedBooking || !user) return;

    sendMessageMutation.mutate({
      bookingId: selectedBooking,
      senderId: customerId,
      localSenderId: localCustomerId,
      senderType: "customer",
      content: chatInput,
    });
    setChatInput("");
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-xl p-8 max-w-md w-full text-center shadow-sm border">
          <PackageOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">Login Required</h2>
          <p className="text-gray-600 mb-6">
            Please login to view your bookings.
          </p>
          <Link to="/login">
            <Button className="bg-emerald-600 hover:bg-emerald-700">Login</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
      </div>
    );
  }

  const selectedBookingData = bookings?.find((b) => b.id === selectedBooking);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-2xl font-bold mb-6">My Bookings</h1>

        {!bookings || bookings.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center border border-gray-100">
            <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 mb-2">No bookings yet</p>
            <p className="text-sm text-gray-400 mb-4">
              Browse our services and book a professional
            </p>
            <Link to="/services">
              <Button className="bg-emerald-600 hover:bg-emerald-700">
                Browse Services
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Booking List */}
            <div className="lg:col-span-1 space-y-4">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  onClick={() => setSelectedBooking(booking.id)}
                  className={`bg-white rounded-xl p-4 border cursor-pointer transition-all ${
                    selectedBooking === booking.id
                      ? "border-emerald-500 shadow-md"
                      : "border-gray-100 hover:shadow-sm"
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {booking.serviceName}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {booking.providerName}
                      </p>
                    </div>
                    <span
                      className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                        booking.status === "completed"
                          ? "bg-emerald-100 text-emerald-700"
                          : booking.status === "cancelled"
                          ? "bg-red-100 text-red-700"
                          : booking.status === "in_progress"
                          ? "bg-blue-100 text-blue-700"
                          : booking.status === "confirmed"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <MapPin className="h-3.5 w-3.5" />
                    {booking.city}, {booking.state}
                  </div>

                  <div className="flex items-center justify-between mt-3 pt-3 border-t">
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Calendar className="h-3.5 w-3.5" />
                      {booking.scheduledDate
                        ? new Date(booking.scheduledDate).toLocaleDateString()
                        : "N/A"}
                    </div>
                    {booking.amount && (
                      <span className="font-medium text-emerald-700">
                        ₦{parseFloat(booking.amount).toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Booking Detail & Chat */}
            <div className="lg:col-span-2">
              {selectedBookingData ? (
                <div className="space-y-4">
                  {/* Booking Info */}
                  <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                    <h2 className="text-lg font-semibold mb-4">
                      Booking Details
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Service</span>
                        <p className="font-medium">
                          {selectedBookingData.serviceName}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-500">Provider</span>
                        <p className="font-medium">
                          {selectedBookingData.providerName}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-500">Phone</span>
                        <p className="font-medium flex items-center gap-1">
                          <Phone className="h-3.5 w-3.5" />
                          {selectedBookingData.providerPhone}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-500">Location</span>
                        <p className="font-medium flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {selectedBookingData.address}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-500">Status</span>
                        <p className="font-medium capitalize">
                          {selectedBookingData.status}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-500">Payment</span>
                        <p className="font-medium capitalize">
                          {selectedBookingData.paymentStatus}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Chat */}
                  <div className="bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col h-96">
                    <div className="p-4 border-b flex items-center gap-2">
                      <MessageSquare className="h-5 w-5 text-emerald-600" />
                      <h3 className="font-semibold">Chat with Provider</h3>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                      {messages?.length === 0 && (
                        <p className="text-center text-gray-400 text-sm py-8">
                          No messages yet. Start a conversation!
                        </p>
                      )}
                      {messages?.map((msg) => (
                        <div
                          key={msg.id}
                          className={`flex ${
                            msg.senderType === "customer"
                              ? "justify-end"
                              : "justify-start"
                          }`}
                        >
                          <div
                            className={`max-w-[70%] rounded-lg px-3 py-2 text-sm ${
                              msg.senderType === "customer"
                                ? "bg-emerald-600 text-white"
                                : "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {msg.content}
                            <div
                              className={`text-xs mt-1 ${
                                msg.senderType === "customer"
                                  ? "text-emerald-200"
                                  : "text-gray-400"
                              }`}
                            >
                              {msg.createdAt
                                ? new Date(msg.createdAt).toLocaleTimeString()
                                : ""}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 border-t flex gap-2">
                      <input
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        onKeyDown={(e) =>
                          e.key === "Enter" && handleSendMessage()
                        }
                        placeholder="Type a message..."
                        className="flex-1 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                      <Button
                        size="sm"
                        className="bg-emerald-600 hover:bg-emerald-700"
                        onClick={handleSendMessage}
                        disabled={sendMessageMutation.isPending}
                      >
                        Send
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-xl p-12 text-center border border-gray-100 h-full flex items-center justify-center">
                  <div>
                    <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">
                      Select a booking to view details
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
