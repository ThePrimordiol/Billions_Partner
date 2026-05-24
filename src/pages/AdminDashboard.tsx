import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { trpc } from "@/providers/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Users,
  UserCheck,
  UserPlus,
  Calendar,
  MessageSquare,
  CreditCard,
  Shield,
  LogOut,
  CheckCircle,
  XCircle,
  Loader2,
  Search,
  MapPin,
  Mail,
  AlertCircle,
  BarChart3,
} from "lucide-react";

type TabValue = "dashboard" | "providers" | "bookings" | "users" | "messages" | "contacts";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabValue>("dashboard");
  const [providerFilter, setProviderFilter] = useState("pending");
  const [searchQuery, setSearchQuery] = useState("");

  const adminToken = localStorage.getItem("admin_token");

  useEffect(() => {
    if (!adminToken) {
      navigate("/admin/login");
    }
  }, [adminToken, navigate]);

  const { data: stats, isLoading: statsLoading } = trpc.admin.getStats.useQuery(
    undefined,
    { enabled: !!adminToken, refetchInterval: 30000 }
  );

  const { data: providers, refetch: refetchProviders } =
    trpc.admin.listProviders.useQuery(
      { status: providerFilter as "pending" | "approved" | "rejected", search: searchQuery },
      { enabled: !!adminToken && activeTab === "providers", refetchInterval: 15000 }
    );

  const { data: bookings } = trpc.admin.listBookings.useQuery(
    undefined,
    { enabled: !!adminToken && activeTab === "bookings", refetchInterval: 15000 }
  );

  const { data: usersList } = trpc.admin.listUsers.useQuery(
    undefined,
    { enabled: !!adminToken && activeTab === "users" }
  );

  const { data: messagesList } = trpc.admin.listMessages.useQuery(
    undefined,
    { enabled: !!adminToken && activeTab === "messages" }
  );

  const { data: contacts } = trpc.admin.listContacts.useQuery(
    undefined,
    { enabled: !!adminToken && activeTab === "contacts" }
  );

  const updateProviderMutation = trpc.admin.updateProviderStatus.useMutation({
    onSuccess: () => refetchProviders(),
  });

  const utils = trpc.useUtils();

  const markReadMutation = trpc.admin.markContactRead.useMutation({
    onSuccess: () => utils.admin.listContacts.invalidate(),
  });

  const logout = () => {
    localStorage.removeItem("admin_token");
    navigate("/admin/login");
  };

  if (!adminToken) return null;

  const statCards = [
    {
      title: "Total Users",
      value: stats?.totalUsers || 0,
      icon: Users,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Total Providers",
      value: stats?.totalProviders || 0,
      icon: UserCheck,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Pending Approvals",
      value: stats?.pendingProviders || 0,
      icon: UserPlus,
      color: "bg-yellow-50 text-yellow-600",
    },
    {
      title: "Total Bookings",
      value: stats?.totalBookings || 0,
      icon: Calendar,
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Total Revenue",
      value: `₦${(stats?.totalRevenue || 0).toLocaleString()}`,
      icon: CreditCard,
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Unread Messages",
      value: stats?.unreadMessages || 0,
      icon: MessageSquare,
      color: "bg-red-50 text-red-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gray-900 text-white sticky top-0 z-50">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="h-5 w-5 text-emerald-400" />
            <h1 className="font-semibold">Billions Partner Admin</h1>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={logout}
            className="text-gray-300 hover:text-white"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as TabValue)}>
          <TabsList className="mb-6 flex flex-wrap h-auto">
            <TabsTrigger value="dashboard" className="gap-2">
              <BarChart3 className="h-4 w-4" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="providers" className="gap-2">
              <UserCheck className="h-4 w-4" />
              Providers
            </TabsTrigger>
            <TabsTrigger value="bookings" className="gap-2">
              <Calendar className="h-4 w-4" />
              Bookings
            </TabsTrigger>
            <TabsTrigger value="users" className="gap-2">
              <Users className="h-4 w-4" />
              Users
            </TabsTrigger>
            <TabsTrigger value="messages" className="gap-2">
              <MessageSquare className="h-4 w-4" />
              Messages
            </TabsTrigger>
            <TabsTrigger value="contacts" className="gap-2">
              <Mail className="h-4 w-4" />
              Contacts
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {statCards.map((stat, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center`}>
                      <stat.icon className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-gray-900">
                    {statsLoading ? (
                      <Loader2 className="h-5 w-5 animate-spin text-gray-400" />
                    ) : (
                      stat.value
                    )}
                  </div>
                  <div className="text-sm text-gray-500 mt-1">{stat.title}</div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Providers Tab */}
          <TabsContent value="providers">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
              <div className="p-4 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h2 className="font-semibold text-lg">Service Providers</h2>
                <div className="flex gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search providers..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 w-56"
                    />
                  </div>
                  <select
                    value={providerFilter}
                    onChange={(e) => setProviderFilter(e.target.value)}
                    className="border rounded-md px-3 py-2 text-sm"
                  >
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
              </div>

              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Service</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>ID</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {providers?.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                          No providers found
                        </TableCell>
                      </TableRow>
                    )}
                    {providers?.map((p) => (
                      <TableRow key={p.id}>
                        <TableCell>
                          <div className="font-medium">{p.name}</div>
                          {p.bio && (
                            <div className="text-xs text-gray-500 truncate max-w-40">
                              {p.bio}
                            </div>
                          )}
                        </TableCell>
                        <TableCell>{p.serviceName}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-sm">
                            <MapPin className="h-3 w-3" />
                            {p.city}, {p.state}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>{p.phone}</div>
                            <div className="text-xs text-gray-500">{p.email}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-xs">
                            <div className="text-gray-500">{p.idType}</div>
                            <div>{p.idNumber}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span
                            className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                              p.status === "approved"
                                ? "bg-emerald-100 text-emerald-700"
                                : p.status === "rejected"
                                ? "bg-red-100 text-red-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {p.status}
                          </span>
                        </TableCell>
                        <TableCell>
                          {p.status === "pending" && (
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                className="text-emerald-600 border-emerald-200 hover:bg-emerald-50"
                                onClick={() =>
                                  updateProviderMutation.mutate({
                                    id: p.id,
                                    status: "approved",
                                  })
                                }
                                disabled={updateProviderMutation.isPending}
                              >
                                <CheckCircle className="h-3.5 w-3.5 mr-1" />
                                Approve
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="text-red-600 border-red-200 hover:bg-red-50"
                                onClick={() =>
                                  updateProviderMutation.mutate({
                                    id: p.id,
                                    status: "rejected",
                                  })
                                }
                                disabled={updateProviderMutation.isPending}
                              >
                                <XCircle className="h-3.5 w-3.5 mr-1" />
                                Reject
                              </Button>
                            </div>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </TabsContent>

          {/* Bookings Tab */}
          <TabsContent value="bookings">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
              <div className="p-4 border-b">
                <h2 className="font-semibold text-lg">All Bookings</h2>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Service</TableHead>
                      <TableHead>Provider</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bookings?.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                          No bookings yet
                        </TableCell>
                      </TableRow>
                    )}
                    {bookings?.map((b) => (
                      <TableRow key={b.id}>
                        <TableCell>#{b.id}</TableCell>
                        <TableCell>{b.serviceName}</TableCell>
                        <TableCell>{b.providerName}</TableCell>
                        <TableCell>
                          <div className="text-sm">
                            {b.city}, {b.state}
                          </div>
                        </TableCell>
                        <TableCell>
                          {b.scheduledDate
                            ? new Date(b.scheduledDate).toLocaleDateString()
                            : "N/A"}
                        </TableCell>
                        <TableCell>
                          ₦{parseFloat(b.amount || "0").toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <span
                            className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                              b.status === "completed"
                                ? "bg-emerald-100 text-emerald-700"
                                : b.status === "cancelled"
                                ? "bg-red-100 text-red-700"
                                : b.status === "in_progress"
                                ? "bg-blue-100 text-blue-700"
                                : b.status === "confirmed"
                                ? "bg-green-100 text-green-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {b.status}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
              <div className="p-4 border-b">
                <h2 className="font-semibold text-lg">All Users</h2>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Phone</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Source</TableHead>
                      <TableHead>Joined</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {usersList?.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                          No users yet
                        </TableCell>
                      </TableRow>
                    )}
                    {usersList?.map((u, i) => (
                      <TableRow key={`${u.source}-${u.id}-${i}`}>
                        <TableCell className="font-medium">{u.name}</TableCell>
                        <TableCell>{u.email}</TableCell>
                        <TableCell>{u.phone || "-"}</TableCell>
                        <TableCell>
                          {u.city && u.state ? `${u.city}, ${u.state}` : "-"}
                        </TableCell>
                        <TableCell>
                          <span
                            className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                              u.role === "admin"
                                ? "bg-purple-100 text-purple-700"
                                : "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {u.role}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span className="text-xs text-gray-500">{u.source}</span>
                        </TableCell>
                        <TableCell>
                          {u.createdAt
                            ? new Date(u.createdAt).toLocaleDateString()
                            : "N/A"}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </TabsContent>

          {/* Messages Tab */}
          <TabsContent value="messages">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
              <div className="p-4 border-b">
                <h2 className="font-semibold text-lg">Recent Messages</h2>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Booking ID</TableHead>
                      <TableHead>Sender</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Content</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Time</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {messagesList?.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                          No messages yet
                        </TableCell>
                      </TableRow>
                    )}
                    {messagesList?.map((m) => (
                      <TableRow key={m.id}>
                        <TableCell>#{m.bookingId}</TableCell>
                        <TableCell>
                          {m.senderId || m.localSenderId || "Unknown"}
                        </TableCell>
                        <TableCell>
                          <span className="capitalize text-sm">{m.senderType}</span>
                        </TableCell>
                        <TableCell className="max-w-xs truncate">
                          {m.content}
                        </TableCell>
                        <TableCell>
                          {m.isRead ? (
                            <span className="text-xs text-gray-500">Read</span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs text-blue-600">
                              <AlertCircle className="h-3 w-3" />
                              Unread
                            </span>
                          )}
                        </TableCell>
                        <TableCell>
                          {m.createdAt
                            ? new Date(m.createdAt).toLocaleString()
                            : "N/A"}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </TabsContent>

          {/* Contacts Tab */}
          <TabsContent value="contacts">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
              <div className="p-4 border-b">
                <h2 className="font-semibold text-lg">Contact Submissions</h2>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Phone</TableHead>
                      <TableHead>Subject</TableHead>
                      <TableHead>Message</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {contacts?.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                          No contact submissions yet
                        </TableCell>
                      </TableRow>
                    )}
                    {contacts?.map((c) => (
                      <TableRow key={c.id}>
                        <TableCell className="font-medium">{c.name}</TableCell>
                        <TableCell>{c.email}</TableCell>
                        <TableCell>{c.phone || "-"}</TableCell>
                        <TableCell>{c.subject}</TableCell>
                        <TableCell className="max-w-xs truncate">
                          {c.message}
                        </TableCell>
                        <TableCell>
                          {c.isRead ? (
                            <span className="text-xs text-gray-500">Read</span>
                          ) : (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => markReadMutation.mutate({ id: c.id })}
                            >
                              <AlertCircle className="h-3.5 w-3.5 text-blue-500 mr-1" />
                              Mark Read
                            </Button>
                          )}
                        </TableCell>
                        <TableCell>
                          {c.createdAt
                            ? new Date(c.createdAt).toLocaleDateString()
                            : "N/A"}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
