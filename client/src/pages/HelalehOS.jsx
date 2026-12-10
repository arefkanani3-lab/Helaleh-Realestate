import { useEffect, useMemo, useState } from "react";
import {
  Users,
  Shield,
  Settings,
  Search,
  Bell,
  ChevronRight,
  ExternalLink,
  Lock,
  Plus,
  X,
  FileText,
  PenTool,
  CheckCircle2,
  AlertCircle,
  Home,
  MapPin,
  Eye,
  EyeOff,
  Pencil,
  Trash2,
  Video,
  ImagePlus,
  Building2,
  Banknote,
  LogOut,
  Clock,
  AlignLeft,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";
import { useArticles } from "@/context/ArticlesContext";
import RichTextEditor from "@/components/RichTextEditor";

const leads = [
  { id: 1, name: "Arthur Pendelton", phone: "+44 7700 900077", source: "The Vault Unlock", intent: "Viewed Bugatti Residences 3x • Spent 5 mins on Tax Arbitrage", status: "NEW INQUIRY", statusColor: "#d4af37" },
  { id: 2, name: "Elena Rostova", phone: "+971 50 123 4567", source: "Strategic Advisory", intent: "Downloaded Helaleh Methodology PDF", status: "CONTACTED", statusColor: "#3b82f6" },
  { id: 3, name: "James Huo", phone: "+1 415 555 0198", source: "Direct Email", intent: "Searched for AED 20M+ Penthouses", status: "QUALIFIED", statusColor: "#22c55e" },
];


const defaultSettings = {
  whatsappNumber: "+971 50 203 8457",
  supportEmail: "info@helaleh.com",
  headquartersAddress: "Spain · Dubai, United Arab Emirates",
  metaPixelId: "",
  facebookMetaTag: "",
  googleTagId: "",
  googleTagManagerId: "",
  googleAnalyticsId: "",
  directorUsername: null,
  directorPassword: null,
};

const SidebarItem = ({ icon: Icon, label, active = false, onClick }) => (
  <div
    onClick={onClick}
    className={`flex items-center gap-4 px-6 py-4 cursor-pointer transition-all duration-300 border-l-2 ${active ? "bg-white/5 border-[#d4af37] text-[#d4af37] shadow-[inset_10px_0_20px_-10px_rgba(212,175,55,0.1)]" : "border-transparent text-gray-500 hover:text-white hover:bg-white/[0.02]"}`}
  >
    <Icon size={18} className={active ? "text-[#d4af37]" : "text-inherit"} />
    <span className="text-sm font-medium tracking-wide">{label}</span>
  </div>
);

export default function HelalehOS() {
  const { toast } = useToast();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [activeView, setActiveView] = useState("properties");
  const [isJournalModalOpen, setIsJournalModalOpen] = useState(false);
  const { articles, createArticle, updateArticle, deleteArticle } = useArticles();
  const [editingArticle, setEditingArticle] = useState(null);
  const [isEditArticleModalOpen, setIsEditArticleModalOpen] = useState(false);
  const [editArticleForm, setEditArticleForm] = useState({ title: "", status: "DRAFT", date: "", image: "", content: "" });
  const emptyNewArticle = { title: "", slug: "", category: "", date: "", image: "", excerpt: "", content: "", metaTitle: "", metaDesc: "", keywords: "", status: "DRAFT" };
  const [newArticleForm, setNewArticleForm] = useState(emptyNewArticle);
  const [isPropertyModalOpen, setIsPropertyModalOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState(null);
  const [adminCommunities, setAdminCommunities] = useState([]);
  const [isCommunityModalOpen, setIsCommunityModalOpen] = useState(false);
  const [editingCommunity, setEditingCommunity] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [communityForm, setCommunityForm] = useState({ title: "", tag: "", propertyCount: "", imageUrl: "", isActive: true, displayOrder: 1, description: "", avgPrice: "", roi: "", highlights: "" });
  const [nearCompletionProjects, setNearCompletionProjects] = useState([]);
  const [isNearCompletionModalOpen, setIsNearCompletionModalOpen] = useState(false);
  const [editingNearCompletion, setEditingNearCompletion] = useState(null);
  const [deleteNearCompletionId, setDeleteNearCompletionId] = useState(null);
  const emptyNearCompletionForm = { title: "", developer: "", location: "", image: "", handover: "", progress: "", entryPrice: "" };
  const [nearCompletionForm, setNearCompletionForm] = useState(emptyNearCompletionForm);
  const [settings, setSettings] = useState(defaultSettings);
  const [settingsForm, setSettingsForm] = useState(defaultSettings);
  const [securityForm, setSecurityForm] = useState({ currentPassword: "", newPassword: "", confirmNewPassword: "" });
  const [focusKeyword, setFocusKeyword] = useState("");
  const [slug, setSlug] = useState("");
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDesc, setMetaDesc] = useState("");
  const [articleContent, setArticleContent] = useState("");
  const [articleTitle, setArticleTitle] = useState("");
  const [systemHealth, setSystemHealth] = useState(null);
  const [systemHealthError, setSystemHealthError] = useState("");
  const [isExporting, setIsExporting] = useState(false);
  const [lastBackupAt, setLastBackupAt] = useState("");

  const emptyPropertyForm = {
    marketStatus: "Off-Plan",
    propertyType: "",
    community: "",
    developerName: "",
    projectName: "",
    unitTitle: "",
    propertyDescription: "",
    bedrooms: "",
    bathrooms: "",
    sizeSqft: "",
    furnishingStatus: "",
    priceAED: "",
    paymentPlan: "",
    handoverDate: "",
    amenities: "",
    coverImage: "",
    galleryImages: ["", "", "", "", ""],
    videoUrl: "",
    isLuxe: false,
  };
  const [propertyForm, setPropertyForm] = useState(emptyPropertyForm);
  const [customCommunity, setCustomCommunity] = useState("");
  const { data: liveProperties, isLoading: propertiesLoading, isError: propertiesError, refetch: refetchProperties } = useQuery({
    queryKey: ["/api/properties"],
  });

  useEffect(() => {
    const storedAuth = localStorage.getItem("helaleh-os-authenticated");
    const storedAt = localStorage.getItem("helaleh-os-authenticated-at");
    if (storedAuth === "true" && storedAt) {
      setIsAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    fetch("/api/global-settings").then((r) => r.json()).then((data) => {
      setSettings(data);
      setSettingsForm(data);
      setUsername(data.directorUsername);
    }).catch(() => {});
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetch("/api/home-communities").then((r) => r.json()).then((data) => setAdminCommunities(data)).catch(() => {});
      fetch("/api/near-completion-projects").then((r) => r.json()).then((data) => setNearCompletionProjects(data)).catch(() => {});
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (!isAuthenticated || activeView !== "settings") return;
    let alive = true;
    const loadHealth = async () => {
      try {
        const res = await fetch("/api/system-health");
        const data = await res.json();
        if (!alive) return;
        setSystemHealth(data);
        setSystemHealthError("");
      } catch {
        if (!alive) return;
        setSystemHealth(null);
        setSystemHealthError("Server health data is temporarily unavailable.");
      }
    };
    loadHealth();
    const timer = setInterval(loadHealth, 15000);
    return () => {
      alive = false;
      clearInterval(timer);
    };
  }, [activeView, isAuthenticated]);

  const formatBytes = (bytes) => {
    if (typeof bytes !== "number" || Number.isNaN(bytes)) return "—";
    const gb = bytes / (1024 * 1024 * 1024);
    return `${gb.toFixed(2)} GB`;
  };

  const exportPropertiesBackup = async () => {
    try {
      setIsExporting(true);
      const res = await fetch("/api/admin/export-properties");
      if (!res.ok) throw new Error("Export failed");
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "helaleh-properties-backup.csv";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      setLastBackupAt(new Date().toLocaleString());
    } finally {
      setIsExporting(false);
    }
  };

  useEffect(() => {
    if (!lastBackupAt) {
      const saved = localStorage.getItem("helaleh-last-backup-at");
      if (saved) setLastBackupAt(saved);
    }
  }, [lastBackupAt]);

  const openCreateCommunity = () => {
    setEditingCommunity(null);
    setCommunityForm({ title: "", tag: "", propertyCount: "", imageUrl: "", isActive: true, displayOrder: adminCommunities.length + 1, description: "", avgPrice: "", roi: "", highlights: "" });
    setIsCommunityModalOpen(true);
  };

  const openEditCommunity = (community) => {
    setEditingCommunity(community);
    setCommunityForm({
      title: community.title,
      tag: community.tag,
      propertyCount: community.propertyCount,
      imageUrl: community.imageUrl,
      isActive: community.isActive,
      displayOrder: community.displayOrder,
      description: community.description || "",
      avgPrice: community.avgPrice ? String(community.avgPrice) : "",
      roi: community.roi ? String(community.roi) : "",
      highlights: Array.isArray(community.highlights) ? community.highlights.join(", ") : (community.highlights || ""),
    });
    setIsCommunityModalOpen(true);
  };

  const saveSettings = async (partial, successTitle) => {
    try {
      const res = await fetch("/api/global-settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(partial),
      });
      const data = await res.json();
      if (!res.ok) {
        toast({ title: "Error", description: data.message || "Save failed", variant: "destructive" });
        return false;
      }
      setSettings(data);
      setSettingsForm(data);
      queryClient.invalidateQueries({ queryKey: ["/api/global-settings"] });
      toast({ title: successTitle, description: "Changes applied globally." });
      return true;
    } catch {
      toast({ title: "Network Error", description: "Could not reach the server. Please try again.", variant: "destructive" });
      return false;
    }
  };

  const handleCommunitySubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...communityForm,
      displayOrder: Number(communityForm.displayOrder),
      avgPrice: communityForm.avgPrice ? Number(String(communityForm.avgPrice).replace(/,/g, "")) : 0,
      roi: communityForm.roi ? Number(communityForm.roi) : 0,
      highlights: communityForm.highlights
        ? String(communityForm.highlights).split(",").map((h) => h.trim()).filter(Boolean)
        : [],
    };
    const url = editingCommunity ? `/api/home-communities/${editingCommunity.id}` : "/api/home-communities";
    const method = editingCommunity ? "PUT" : "POST";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      toast({ title: "Error", description: data.message || "Unable to save community", variant: "destructive" });
      return;
    }
    setAdminCommunities((prev) => (editingCommunity ? prev.map((c) => (c.id === data.id ? data : c)) : [...prev, data]));
    setIsCommunityModalOpen(false);
    toast({ title: "Saved", description: "Community updated successfully." });
  };

  const handleToggleActive = async (community) => {
    const res = await fetch(`/api/home-communities/${community.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !community.isActive }),
    });
    const data = await res.json();
    if (res.ok) setAdminCommunities((prev) => prev.map((c) => (c.id === data.id ? data : c)));
  };

  const handleDeleteCommunity = async (id) => {
    await fetch(`/api/home-communities/${id}`, { method: "DELETE" });
    setAdminCommunities((prev) => prev.filter((c) => c.id !== id));
    setDeleteConfirmId(null);
  };

  const openCreateNearCompletion = () => {
    setEditingNearCompletion(null);
    setNearCompletionForm(emptyNearCompletionForm);
    setIsNearCompletionModalOpen(true);
  };

  const openEditNearCompletion = (project) => {
    setEditingNearCompletion(project);
    setNearCompletionForm({ title: project.title, developer: project.developer, location: project.location, image: project.image, handover: project.handover, progress: String(project.progress), entryPrice: project.entryPrice });
    setIsNearCompletionModalOpen(true);
  };

  const handleNearCompletionSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...nearCompletionForm, progress: Number(nearCompletionForm.progress) };
    const url = editingNearCompletion ? `/api/near-completion-projects/${editingNearCompletion.id}` : "/api/near-completion-projects";
    const method = editingNearCompletion ? "PUT" : "POST";
    const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const data = await res.json();
    if (!res.ok) { toast({ title: "Error", description: data.message || "Unable to save project", variant: "destructive" }); return; }
    setNearCompletionProjects((prev) => editingNearCompletion ? prev.map((p) => (p.id === data.id ? data : p)) : [...prev, data]);
    setIsNearCompletionModalOpen(false);
    toast({ title: "Saved", description: "Project updated successfully." });
  };

  const handleDeleteNearCompletion = async (id) => {
    await fetch(`/api/near-completion-projects/${id}`, { method: "DELETE" });
    setNearCompletionProjects((prev) => prev.filter((p) => p.id !== id));
    setDeleteNearCompletionId(null);
    toast({ title: "Deleted", description: "Project removed." });
  };

  const handleDeleteProperty = async (property) => {
    if (!window.confirm("Are you sure you want to delete this asset from the portfolio?")) return;
    const previous = liveProperties || [];
    queryClient.setQueryData(["/api/properties"], previous.filter((item) => item.id !== property.id));
    try {
      const res = await fetch(`/api/properties/${property.id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      toast({ title: "Property Deleted", description: `"${property.title}" was removed from the portfolio.` });
    } catch {
      queryClient.setQueryData(["/api/properties"], previous);
      toast({ title: "Error", description: "Unable to delete property.", variant: "destructive" });
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === settings.directorUsername && password === settings.directorPassword) {
      setIsAuthenticated(true);
      localStorage.setItem("helaleh-os-authenticated", "true");
      localStorage.setItem("helaleh-os-authenticated-at", Date.now().toString());
      setError("");
    } else {
      setError("Authorization Failed. Invalid Credentials.");
    }
  };

  const handleLogout = () => {
    if (!window.confirm("Are you sure you want to exit Helaleh OS?")) return;
    setIsAuthenticated(false);
    localStorage.removeItem("helaleh-os-authenticated");
    localStorage.removeItem("helaleh-os-authenticated-at");
    sessionStorage.clear();
    window.location.href = "/";
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    if (securityForm.newPassword !== securityForm.confirmNewPassword) return toast({ title: "Error", description: "Passwords do not match.", variant: "destructive" });
    if (securityForm.currentPassword !== settings.directorPassword) return toast({ title: "Error", description: "Current password is incorrect.", variant: "destructive" });
    const ok = await saveSettings({ directorPassword: securityForm.newPassword }, "Credentials Updated");
    if (ok) setSecurityForm({ currentPassword: "", newPassword: "", confirmNewPassword: "" });
  };

  const handleSaveGlobalCommunications = async (e) => {
    e.preventDefault();
    await saveSettings({ whatsappNumber: settingsForm.whatsappNumber, supportEmail: settingsForm.supportEmail, headquartersAddress: settingsForm.headquartersAddress }, "Communications Saved");
  };

  const handleDeployTrackers = async (e) => {
    e.preventDefault();
    await saveSettings({
      metaPixelId: settingsForm.metaPixelId,
      facebookMetaTag: settingsForm.facebookMetaTag,
      googleTagId: settingsForm.googleTagId,
      googleTagManagerId: settingsForm.googleTagManagerId,
      googleAnalyticsId: settingsForm.googleAnalyticsId,
    }, "Trackers Deployed");
  };

  const setProp = (key, value) => setPropertyForm((f) => ({ ...f, [key]: value }));

  const openAddProperty = () => {
    setEditingProperty(null);
    setPropertyForm(emptyPropertyForm);
    setCustomCommunity("");
    setIsPropertyModalOpen(true);
  };

  const openEditProperty = (property) => {
    const existingImages = Array.isArray(property.images) ? property.images : [];
    const cover = existingImages[0] || "";
    const galleryRest = existingImages.slice(1);
    const gallerySlots = [...galleryRest];
    while (gallerySlots.length < 5) gallerySlots.push("");
    setEditingProperty(property);
    setPropertyForm({
      marketStatus: property.status || "Off-Plan",
      propertyType: property.type || "",
      community: property.community || "",
      developerName: property.address || "",
      projectName: property.address || "",
      unitTitle: property.title || "",
      propertyDescription: property.details || "",
      bedrooms: String(property.bedrooms || ""),
      bathrooms: String(property.bathrooms || ""),
      sizeSqft: String(property.sqft || ""),
      furnishingStatus: "",
      priceAED: String(property.price || ""),
      paymentPlan: String(property.paymentPlan || ""),
      handoverDate: property.handoverDate || "",
      amenities: Array.isArray(property.amenities) ? property.amenities.join(", ") : "",
      coverImage: cover,
      galleryImages: gallerySlots,
      videoUrl: "",
      isLuxe: property.isLuxe ?? false,
    });
    setCustomCommunity("");
    setIsPropertyModalOpen(true);
  };

  const handlePropertySubmit = async (e) => {
    e.preventDefault();
    const requiredFields = ["propertyType", "community", "unitTitle", "priceAED", "handoverDate"];
    const missing = requiredFields.filter((k) => !propertyForm[k]);
    if (missing.length > 0) {
      toast({ title: "Missing Fields", description: `Please fill in: ${missing.join(", ")}`, variant: "destructive" });
      return;
    }

    const rawPrice = String(propertyForm.priceAED).replace(/,/g, "");
    const price = parseInt(rawPrice, 10);
    if (isNaN(price) || price <= 0) {
      toast({ title: "Invalid Price", description: "Please enter a valid AED price.", variant: "destructive" });
      return;
    }

    const cover = String(propertyForm.coverImage || "").trim();
    const galleryUrls = (propertyForm.galleryImages || [])
      .map((url) => String(url || "").trim())
      .filter(Boolean);
    const allImages = cover
      ? [cover, ...galleryUrls.filter((u) => u !== cover)]
      : galleryUrls;
    const communityValue = propertyForm.community === "__other__" ? customCommunity.trim() : propertyForm.community;
    if (propertyForm.community === "__other__" && !communityValue) {
      toast({ title: "Missing Fields", description: "Please enter a custom community.", variant: "destructive" });
      return;
    }

    const payload = {
      title: propertyForm.unitTitle,
      slug: propertyForm.unitTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""),
      description: `${propertyForm.marketStatus} ${propertyForm.propertyType} in ${communityValue}${propertyForm.developerName ? " by " + propertyForm.developerName : ""}`,
      details: propertyForm.propertyDescription,
      price,
      currency: "AED",
      bedrooms: propertyForm.bedrooms ? (Number.isNaN(Number(propertyForm.bedrooms)) ? 0 : Number(propertyForm.bedrooms)) : 0,
      bathrooms: propertyForm.bathrooms ? (Number.isNaN(Number(propertyForm.bathrooms)) ? 0 : Number(propertyForm.bathrooms)) : 0,
      sqft: Number(String(propertyForm.sizeSqft).replace(/,/g, "")) || 0,
      handoverDate: propertyForm.handoverDate,
      type: propertyForm.propertyType,
      status: propertyForm.marketStatus,
      community: communityValue,
      communitySlug: communityValue.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""),
      address: propertyForm.projectName || communityValue,
      images: allImages,
      amenities: String(propertyForm.amenities || "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      paymentPlan: String(propertyForm.paymentPlan || ""),
      featured: propertyForm.marketStatus === "Off-Plan",
      isLuxe: propertyForm.isLuxe === true,
    };

    const isEditing = !!editingProperty;
    const url = isEditing ? `/api/properties/${editingProperty.id}` : "/api/properties";
    const method = isEditing ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        console.error("Property save failed:", data);
        toast({ title: "Error", description: data.message || "Unable to save property", variant: "destructive" });
        return;
      }
      toast({
        title: isEditing ? "Property Updated" : "Property Published",
        description: `"${data.title}" has been ${isEditing ? "updated" : "published"} successfully.`,
      });
      setPropertyForm(emptyPropertyForm);
      setEditingProperty(null);
      setIsPropertyModalOpen(false);
      queryClient.invalidateQueries({ queryKey: ["/api/properties"] });
    } catch (err) {
      console.error("Property submit error:", err);
      toast({ title: "Error", description: err?.message || "Unable to save property", variant: "destructive" });
    }
  };

  const seoChecks = [
    { label: "Keyword in Slug?", pass: focusKeyword && slug.toLowerCase().includes(focusKeyword.toLowerCase()) },
    { label: "Keyword in Meta Title?", pass: focusKeyword && metaTitle.toLowerCase().includes(focusKeyword.toLowerCase()) },
    { label: "Keyword in Meta Description?", pass: focusKeyword && metaDesc.toLowerCase().includes(focusKeyword.toLowerCase()) },
    { label: "Title Length?", pass: metaTitle.length >= 40 && metaTitle.length <= 60 },
    { label: "Description Length?", pass: metaDesc.length >= 120 && metaDesc.length <= 160 },
  ];

  const passCount = seoChecks.filter((check) => check.pass).length;
  const seoProgress = (passCount / seoChecks.length) * 100;

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050505] font-sans">
        <motion.div className="bg-[#0a0a0a] border border-white/10 p-10 md:p-14 max-w-md w-full rounded-sm shadow-2xl">
          <header className="mb-10">
            <h1 className="font-serif text-[#d4af37] text-3xl tracking-widest text-center mb-2">HELALEH <span className="text-white/20 font-light ml-1">OS</span></h1>
            <p className="text-gray-500 text-[10px] tracking-[0.3em] uppercase text-center font-medium">Restricted Access. Director Level Only.</p>
          </header>
          <form onSubmit={handleLogin} className="space-y-6">
            <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full bg-[#111] border-b border-white/20 text-white p-3 focus:border-[#d4af37] outline-none transition-colors placeholder:text-gray-700 text-sm tracking-wider" required />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-[#111] border-b border-white/20 text-white p-3 focus:border-[#d4af37] outline-none transition-colors placeholder:text-gray-700 text-sm tracking-wider" required />
            {error && <motion.p className="text-red-500/80 text-[10px] tracking-widest text-center uppercase font-bold">{error}</motion.p>}
            <button type="submit" className="w-full border border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-black transition-all duration-500 py-4 mt-4 tracking-[0.3em] uppercase text-[10px] font-bold">AUTHENTICATE</button>
          </form>
          <div className="mt-12 flex items-center justify-center gap-2 text-gray-800"><Lock size={10} /><p className="text-[8px] uppercase tracking-[0.4em] font-medium">Helaleh Encryption v4.0 Active</p></div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white flex font-sans selection:bg-[#d4af37]/30">
      <aside className="w-64 bg-[#0a0a0a] border-r border-white/5 flex flex-col shrink-0">
        <div className="p-8 border-b border-white/5">
          <h1 className="font-serif text-[#d4af37] tracking-[0.3em] text-xl font-bold">HELALEH <span className="text-white/20 font-light ml-1">OS</span></h1>
          <p className="text-[10px] text-gray-600 tracking-[0.2em] mt-2 uppercase font-medium">Command Center v2.4</p>
        </div>
        <nav className="flex-1 py-8">
          <SidebarItem icon={Home} label="Property Portfolio" active={activeView === "properties"} onClick={() => setActiveView("properties")} />
          <SidebarItem icon={MapPin} label="Prestigious Communities" active={activeView === "communities"} onClick={() => setActiveView("communities")} />
          <SidebarItem icon={Clock} label="Nearing Completion" active={activeView === "nearcompletion"} onClick={() => setActiveView("nearcompletion")} />
          <SidebarItem icon={Settings} label="System Settings" active={activeView === "settings"} onClick={() => setActiveView("settings")} />
          <SidebarItem icon={FileText} label="The Private Journal" active={activeView === "journal"} onClick={() => setActiveView("journal")} />
        </nav>
        <div className="px-6 pb-6">
          <div className="border-t border-white/10 pt-4">
            <SidebarItem icon={LogOut} label="Log Out" onClick={handleLogout} />
          </div>
        </div>
        <div className="p-6 border-t border-white/5">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#d4af37] to-[#f3e5ab] flex items-center justify-center text-black font-bold text-xs">NB</div>
            <div>
              <p className="text-xs font-bold text-white/90">Helaleh</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-tighter">Administrator</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 p-12 overflow-y-auto">
        {activeView === "leads" && <>
          <header className="flex justify-between items-start mb-12"><div><h2 className="text-4xl font-serif text-white mb-3 tracking-tight">Global Intelligence & Leads</h2><p className="text-gray-500 text-lg font-light">Real-time behavioral tracking and VIP acquisitions.</p></div><div className="flex items-center gap-6"><div className="relative group"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-[#d4af37] transition-colors" size={16} /><input type="text" placeholder="Search dossiers..." className="bg-[#0f0f0f] border border-white/10 rounded-full pl-10 pr-6 py-2.5 text-sm outline-none focus:border-[#d4af37]/40 w-64 transition-all" /></div><button className="relative w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"><Bell size={18} className="text-gray-400" /><span className="absolute top-2 right-2 w-2 h-2 bg-[#d4af37] rounded-full border-2 border-[#050505]" /></button></div></header><div className="bg-[#0f0f0f] border border-white/10 rounded-xl overflow-hidden shadow-2xl shadow-black/50"><div className="grid grid-cols-12 px-8 py-5 border-b border-white/5 bg-white/[0.02] text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500"><div className="col-span-3">Principal Investor</div><div className="col-span-2">Source Channel</div><div className="col-span-4">Behavioral Intelligence</div><div className="col-span-2 text-center">Engagement Status</div><div className="col-span-1 text-right">Dossier</div></div><div className="divide-y divide-white/5">{leads.map((lead) => <motion.div key={lead.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: lead.id * 0.1 }} className="grid grid-cols-12 px-8 py-7 items-center hover:bg-white/[0.01] transition-colors group cursor-default"><div className="col-span-3"><p className="text-white font-serif text-lg group-hover:text-[#d4af37] transition-colors">{lead.name}</p><p className="text-gray-500 text-xs mt-1 font-mono">{lead.phone}</p></div><div className="col-span-2"><div className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-white/20" /><span className="text-gray-400 text-xs font-medium">{lead.source}</span></div></div><div className="col-span-4"><p className="text-gray-400 text-sm italic font-light pr-8 leading-relaxed">"{lead.intent}"</p></div><div className="col-span-2 flex justify-center"><span className="px-3 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest border transition-all" style={{ borderColor: `${lead.statusColor}40`, color: lead.statusColor, boxShadow: `0 0 15px ${lead.statusColor}15`, backgroundColor: `${lead.statusColor}05` }}>{lead.status}</span></div><div className="col-span-1 text-right"><button className="text-[10px] font-bold uppercase tracking-widest text-white/40 hover:text-white flex items-center gap-2 ml-auto transition-all group/btn">OPEN<ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform text-[#d4af37]" /></button></div></motion.div>)}</div><div className="px-8 py-6 bg-white/[0.01] border-t border-white/5 flex justify-between items-center"><p className="text-gray-600 text-[10px] tracking-widest uppercase">Showing 3 verified elite leads</p><div className="flex gap-2"><button className="px-4 py-2 bg-white/5 border border-white/10 rounded text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-colors">Export CSV</button><button className="px-4 py-2 bg-[#d4af37] text-black rounded text-[10px] font-bold uppercase tracking-widest hover:bg-[#f3e5ab] transition-all">Generate Report</button></div></div></div>
        </>}


        {activeView === "properties" && <>
          <header className="flex justify-between items-start mb-12"><div><h2 className="text-4xl font-serif text-white mb-3 tracking-tight">Property Portfolio</h2><p className="text-gray-500 text-lg font-light">Manage ready-to-move mansions, penthouses, and luxury rentals.</p></div><button onClick={openAddProperty} className="flex items-center gap-2 px-6 py-3 bg-[#d4af37] text-black rounded text-[10px] font-bold uppercase tracking-widest hover:bg-[#f3e5ab] transition-all shadow-[0_0_20px_rgba(212,175,55,0.2)]"><Plus size={16} />ADD NEW PROPERTY</button></header>
          <div className="bg-[#0f0f0f] border border-white/10 rounded-xl overflow-hidden shadow-2xl shadow-black/50">
            <div className="grid grid-cols-12 px-8 py-5 border-b border-white/5 bg-white/[0.02] text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500">
              <div className="col-span-4">Property & Location</div><div className="col-span-2">Asset Value</div><div className="col-span-3">Specs</div><div className="col-span-2 text-center">Status</div><div className="col-span-1 text-right">Actions</div>
            </div>
            {propertiesLoading ? (
              <div className="px-8 py-12 text-center text-gray-500">Loading...</div>
            ) : propertiesError ? (
              <div className="px-8 py-12 text-center text-red-400">Error loading properties.</div>
            ) : (liveProperties?.length ?? 0) === 0 ? (
              <div className="px-8 py-12 text-center text-gray-500">No properties found.</div>
            ) : (
              <div className="divide-y divide-white/5">
                {(liveProperties || []).map((property) => (
                  <motion.div key={property.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-12 px-8 py-7 items-center hover:bg-white/[0.01] transition-colors group cursor-default">
                    <div className="col-span-4"><p className="text-white font-serif text-lg group-hover:text-[#d4af37] transition-colors">{property.title}</p><p className="text-gray-500 text-[10px] uppercase tracking-widest mt-1 font-medium">{property.community}</p></div>
                    <div className="col-span-2"><p className="text-white/80 font-medium text-sm">AED {new Intl.NumberFormat("en-US").format(property.price)}</p></div>
                    <div className="col-span-3"><p className="text-white/60 text-xs font-light">{property.bedrooms} Bed • {new Intl.NumberFormat("en-US").format(property.sqft)} Sq.Ft</p></div>
                    <div className="col-span-2 flex justify-center"><span className="px-3 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest border border-[#d4af37]/30 text-[#d4af37] bg-[#d4af37]/5">{property.status}</span></div>
                    <div className="col-span-1 flex justify-end gap-2">
                      <button type="button" onClick={(e) => { e.stopPropagation(); openEditProperty(property); }} className="px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest border border-white/10 text-white/50 hover:border-[#d4af37]/60 hover:text-[#d4af37] hover:bg-[#d4af37]/5 rounded transition-all">EDIT</button>
                      <button type="button" onClick={(e) => { e.stopPropagation(); handleDeleteProperty(property); }} className="px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest border border-white/10 text-white/35 hover:border-red-500/40 hover:text-red-400 hover:bg-red-500/5 rounded transition-all">DELETE</button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </>}

        {activeView === "communities" && <>
          <header className="flex justify-between items-start mb-12"><div><h2 className="text-4xl font-serif text-white mb-3 tracking-tight">Prestigious Communities</h2><p className="text-gray-500 text-lg font-light">Manage homepage carousel communities — control visibility, order, and presentation.</p></div><button onClick={openCreateCommunity} className="flex items-center gap-2 px-6 py-3 bg-[#d4af37] text-black rounded text-[10px] font-bold uppercase tracking-widest hover:bg-[#f3e5ab] transition-all shadow-[0_0_20px_rgba(212,175,55,0.2)]"><Plus size={16} />ADD COMMUNITY</button></header><div className="bg-[#0f0f0f] border border-white/10 rounded-xl overflow-hidden shadow-2xl shadow-black/50"><div className="grid grid-cols-12 px-8 py-5 border-b border-white/5 bg-white/[0.02] text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500"><div className="col-span-1 text-center">Order</div><div className="col-span-1">Preview</div><div className="col-span-3">Community</div><div className="col-span-2">Tag</div><div className="col-span-2">Properties</div><div className="col-span-1 text-center">Visible</div><div className="col-span-2 text-right">Actions</div></div><div className="divide-y divide-white/5">{adminCommunities.sort((a, b) => a.displayOrder - b.displayOrder).map((community) => <motion.div key={community.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-12 px-8 py-5 items-center hover:bg-white/[0.01] transition-colors group cursor-default"><div className="col-span-1 text-center"><span className="text-gray-500 text-sm font-mono font-bold">{community.displayOrder}</span></div><div className="col-span-1"><div className="w-10 h-10 rounded-lg overflow-hidden border border-white/10 bg-white/5"><img src={community.imageUrl} alt={community.title} className="w-full h-full object-cover" /></div></div><div className="col-span-3"><p className="text-white font-serif text-base group-hover:text-[#d4af37] transition-colors">{community.title}</p></div><div className="col-span-2"><span className="text-gray-400 text-xs font-medium uppercase tracking-wider">{community.tag}</span></div><div className="col-span-2"><span className="text-gray-400 text-xs">{community.propertyCount} Properties</span></div><div className="col-span-1 flex justify-center"><button onClick={() => handleToggleActive(community)} className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${community.isActive ? 'bg-green-500/10 border border-green-500/30 text-green-500 hover:bg-green-500/20' : 'bg-white/5 border border-white/10 text-gray-600 hover:border-white/20 hover:text-gray-400'}`} title={community.isActive ? 'Click to hide' : 'Click to show'}>{community.isActive ? <Eye size={14} /> : <EyeOff size={14} />}</button></div><div className="col-span-2 flex justify-end items-center gap-3"><button onClick={() => openEditCommunity(community)} className="w-8 h-8 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-gray-500 hover:text-[#d4af37] hover:border-[#d4af37]/30 transition-all" title="Edit"><Pencil size={13} /></button>{deleteConfirmId === community.id ? <div className="flex items-center gap-2"><button onClick={() => handleDeleteCommunity(community.id)} className="text-[9px] font-bold uppercase tracking-widest text-red-500 hover:text-red-400 transition-colors">CONFIRM</button><button onClick={() => setDeleteConfirmId(null)} className="text-[9px] font-bold uppercase tracking-widest text-gray-600 hover:text-gray-400 transition-colors">CANCEL</button></div> : <button onClick={() => setDeleteConfirmId(community.id)} className="w-8 h-8 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-gray-500 hover:text-red-500 hover:border-red-500/30 transition-all" title="Delete"><Trash2 size={13} /></button>}</div></motion.div>)}</div><div className="px-8 py-5 bg-white/[0.01] border-t border-white/5 flex justify-between items-center"><p className="text-gray-600 text-[10px] tracking-widest uppercase">{adminCommunities.length} communities • {adminCommunities.filter((c) => c.isActive).length} active on homepage</p><p className="text-gray-700 text-[9px] uppercase tracking-widest">Sorted by Display Order</p></div></div>
        </>}

        {activeView === "nearcompletion" && <>
          <header className="flex justify-between items-start mb-12">
            <div>
              <h2 className="text-4xl font-serif text-white mb-3 tracking-tight">Nearing Completion</h2>
              <p className="text-gray-500 text-lg font-light">Manage off-plan projects handing over within the next 12 months.</p>
            </div>
            <button onClick={openCreateNearCompletion} className="flex items-center gap-2 px-6 py-3 bg-[#d4af37] text-black rounded text-[10px] font-bold uppercase tracking-widest hover:bg-[#f3e5ab] transition-all shadow-[0_0_20px_rgba(212,175,55,0.2)]"><Plus size={16} />ADD PROJECT</button>
          </header>
          <div className="bg-[#0f0f0f] border border-white/10 rounded-xl overflow-hidden shadow-2xl shadow-black/50">
            <div className="grid grid-cols-12 px-8 py-5 border-b border-white/5 bg-white/[0.02] text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500">
              <div className="col-span-1">Image</div>
              <div className="col-span-3">Project</div>
              <div className="col-span-2">Developer</div>
              <div className="col-span-2">Location</div>
              <div className="col-span-1 text-center">Progress</div>
              <div className="col-span-1">Handover</div>
              <div className="col-span-2 text-right">Actions</div>
            </div>
            <div className="divide-y divide-white/5">
              {nearCompletionProjects.map((project) => (
                <motion.div key={project.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-12 px-8 py-5 items-center hover:bg-white/[0.01] transition-colors group cursor-default">
                  <div className="col-span-1">
                    <div className="w-10 h-10 rounded-lg overflow-hidden border border-white/10 bg-white/5">
                      <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <div className="col-span-3">
                    <p className="text-white font-serif text-base group-hover:text-[#d4af37] transition-colors leading-tight">{project.title}</p>
                    <p className="text-[#d4af37] text-xs mt-1">{project.entryPrice}</p>
                  </div>
                  <div className="col-span-2 text-gray-400 text-xs uppercase tracking-wider">{project.developer}</div>
                  <div className="col-span-2 text-gray-400 text-xs">{project.location}</div>
                  <div className="col-span-1 text-center">
                    <span className="text-white text-sm font-mono font-bold">{project.progress}%</span>
                  </div>
                  <div className="col-span-1 text-gray-400 text-xs">{project.handover}</div>
                  <div className="col-span-2 text-right flex items-center justify-end gap-4">
                    <button onClick={() => openEditNearCompletion(project)} className="text-[10px] font-bold uppercase tracking-widest text-[#d4af37]/60 hover:text-[#d4af37] transition-colors">EDIT</button>
                    {deleteNearCompletionId === project.id ? (
                      <span className="flex items-center gap-2">
                        <button onClick={() => handleDeleteNearCompletion(project.id)} className="text-[10px] font-bold uppercase tracking-widest text-red-500 transition-colors">CONFIRM</button>
                        <button onClick={() => setDeleteNearCompletionId(null)} className="text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-colors">CANCEL</button>
                      </span>
                    ) : (
                      <button onClick={() => setDeleteNearCompletionId(project.id)} className="text-[10px] font-bold uppercase tracking-widest text-red-500/50 hover:text-red-500 transition-colors">DELETE</button>
                    )}
                  </div>
                </motion.div>
              ))}
              {nearCompletionProjects.length === 0 && (
                <div className="px-8 py-16 text-center text-gray-600 text-sm">No projects yet. Add your first near-completion project above.</div>
              )}
            </div>
          </div>
        </>}

        {activeView === "settings" && <>
          <div className="mb-12">
            <h2 className="text-4xl font-serif text-white mb-3 tracking-tight">System Settings</h2>
            <p className="text-gray-500 text-lg font-light">Control communications, tracking, and secure access across Helaleh.</p>
          </div>
          <div className="bg-[#0f0f0f] border border-white/10 rounded-xl p-8 mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-serif text-white mb-2">Server Health</h3>
                <p className="text-gray-500 text-sm">Live RAM, CPU, and disk monitoring.</p>
              </div>
              <span className="text-[#d4af37] text-[10px] uppercase tracking-[0.3em]">Realtime</span>
            </div>
            {systemHealthError && <div className="mb-4 rounded-lg border border-red-500/20 bg-red-950/20 px-4 py-3 text-sm text-red-300">{systemHealthError}</div>}
            <div className="grid gap-4 md:grid-cols-3">
              {[
                { label: "RAM", value: systemHealth?.memory?.usedPercent, detail: systemHealth ? `${formatBytes(systemHealth.memory.usedBytes)} / ${formatBytes(systemHealth.memory.totalBytes)}` : "—" },
                { label: "Disk", value: systemHealth?.disk?.usedPercent, detail: systemHealth?.disk ? `${formatBytes(systemHealth.disk.usedBytes)} / ${formatBytes(systemHealth.disk.totalBytes)}` : "Disk stats unavailable" },
                { label: "CPU Load", value: systemHealth?.cpu ? Math.min(100, Math.round(((systemHealth.cpu.loadAverage?.[0] || 0) / Math.max(systemHealth.cpu.cpus || 1, 1)) * 100)) : null, detail: systemHealth?.cpu ? `${(systemHealth.cpu.loadAverage?.[0] || 0).toFixed(2)} / ${(systemHealth.cpu.loadAverage?.[1] || 0).toFixed(2)} / ${(systemHealth.cpu.loadAverage?.[2] || 0).toFixed(2)}` : "—" },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-white/10 bg-black/30 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-gray-500">{item.label}</div>
                      <div className="text-lg font-medium text-white">{item.value == null ? "—" : `${item.value}%`}</div>
                    </div>
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#d4af37]/20 text-xs text-[#d4af37]">{item.value == null ? "—" : `${item.value}%`}</div>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/5">
                    <div className="h-full rounded-full bg-[#d4af37]" style={{ width: `${item.value ?? 0}%` }} />
                  </div>
                  <div className="mt-3 text-xs text-gray-400">{item.detail}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#0f0f0f] border border-white/10 rounded-xl p-8 mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-serif text-white mb-2">Database Backup</h3>
                <p className="text-gray-500 text-sm">Export your property listings as a downloadable CSV file.</p>
              </div>
              <span className="text-[#d4af37] text-[10px] uppercase tracking-[0.3em]">Backup Center</span>
            </div>
            <div className="rounded-xl border border-[#d4af37]/15 bg-black/30 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <p className="text-white font-medium mb-2">Property Data Backup</p>
                <p className="text-gray-500 text-sm">Includes title, price, location, community, bedrooms, description, and image URLs.</p>
                <p className="text-xs text-gray-400 mt-3">Last backup generated: {lastBackupAt || "Never"}</p>
              </div>
              <button
                type="button"
                onClick={exportPropertiesBackup}
                disabled={isExporting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#d4af37] text-black rounded-sm text-[10px] font-bold uppercase tracking-widest hover:bg-[#f3e5ab] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isExporting && <span className="h-4 w-4 rounded-full border-2 border-black/30 border-t-black animate-spin" />}
                {isExporting ? "Generating..." : "Download Properties Backup (.CSV)"}
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <form onSubmit={handleSaveGlobalCommunications} className="bg-[#0f0f0f] border border-white/10 rounded-xl p-8 space-y-6">
              <div><h3 className="text-xl font-serif text-white mb-2">Global Communications</h3><p className="text-gray-500 text-sm">Manage public-facing contact information.</p></div>
              <div className="space-y-2"><label className="text-[10px] uppercase tracking-wider text-gray-400">WhatsApp Number</label><input value={settingsForm.whatsappNumber} onChange={(e) => setSettingsForm((f) => ({ ...f, whatsappNumber: e.target.value }))} className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2 w-full focus:outline-none focus:border-[#d4af37] transition-colors" /></div>
              <div className="space-y-2"><label className="text-[10px] uppercase tracking-wider text-gray-400">Support Email</label><input value={settingsForm.supportEmail} onChange={(e) => setSettingsForm((f) => ({ ...f, supportEmail: e.target.value }))} className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2 w-full focus:outline-none focus:border-[#d4af37] transition-colors" /></div>
              <div className="space-y-2"><label className="text-[10px] uppercase tracking-wider text-gray-400">Headquarters Address</label><input value={settingsForm.headquartersAddress} onChange={(e) => setSettingsForm((f) => ({ ...f, headquartersAddress: e.target.value }))} className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2 w-full focus:outline-none focus:border-[#d4af37] transition-colors" /></div>
              <button type="submit" className="px-6 py-3 bg-[#d4af37] text-black rounded-sm text-[10px] font-bold uppercase tracking-widest hover:bg-[#f3e5ab] transition-all">Save Communications</button>
            </form>

            <form onSubmit={handleDeployTrackers} className="bg-[#0f0f0f] border border-white/10 rounded-xl p-8 space-y-6">
              <div><h3 className="text-xl font-serif text-white mb-2">Marketing & Tracking Intelligence</h3><p className="text-gray-500 text-sm">Deploy tracking pixels and analytics across the application.</p></div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-wider text-gray-400">Meta Pixel ID</label>
                  <p className="text-gray-600 text-[10px]">Facebook / Meta advertising pixel</p>
                  <input data-testid="input-meta-pixel-id" placeholder="e.g. 123456789012345" value={settingsForm.metaPixelId} onChange={(e) => setSettingsForm((f) => ({ ...f, metaPixelId: e.target.value }))} className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors text-sm font-mono" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-wider text-gray-400">Facebook Domain Verification</label>
                  <p className="text-gray-600 text-[10px]">Meta tag content value for domain verification</p>
                  <input data-testid="input-fb-meta-tag" placeholder="e.g. abcdef1234567890" value={settingsForm.facebookMetaTag} onChange={(e) => setSettingsForm((f) => ({ ...f, facebookMetaTag: e.target.value }))} className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors text-sm font-mono" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-wider text-gray-400">Google Tag ID</label>
                  <p className="text-gray-600 text-[10px]">Google Ads conversion tracking (AW-…)</p>
                  <input data-testid="input-google-tag-id" placeholder="e.g. AW-123456789" value={settingsForm.googleTagId} onChange={(e) => setSettingsForm((f) => ({ ...f, googleTagId: e.target.value }))} className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors text-sm font-mono" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-wider text-gray-400">Google Tag Manager ID</label>
                  <p className="text-gray-600 text-[10px]">Injects GTM loader into &lt;head&gt; and &lt;body&gt;</p>
                  <input data-testid="input-gtm-id" placeholder="e.g. GTM-XXXXXXX" value={settingsForm.googleTagManagerId} onChange={(e) => setSettingsForm((f) => ({ ...f, googleTagManagerId: e.target.value }))} className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors text-sm font-mono" />
                </div>
                <div className="space-y-2 lg:col-span-2">
                  <label className="text-[10px] uppercase tracking-wider text-gray-400">Google Analytics ID</label>
                  <p className="text-gray-600 text-[10px]">GA4 measurement ID — injected alongside Google Tag</p>
                  <input data-testid="input-ga-id" placeholder="e.g. G-XXXXXXXXXX" value={settingsForm.googleAnalyticsId} onChange={(e) => setSettingsForm((f) => ({ ...f, googleAnalyticsId: e.target.value }))} className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors text-sm font-mono" />
                </div>
              </div>
              <button type="submit" className="px-6 py-3 bg-[#d4af37] text-black rounded-sm text-[10px] font-bold uppercase tracking-widest hover:bg-[#f3e5ab] transition-all">Deploy Trackers</button>
            </form>

            <form onSubmit={handlePasswordUpdate} className="bg-[#0f0f0f] border border-white/10 rounded-xl p-8 space-y-6">
              <div><h3 className="text-xl font-serif text-white mb-2">Security & Access Control</h3><p className="text-gray-500 text-sm">Update director credentials.</p></div>
              <div className="space-y-2"><label className="text-[10px] uppercase tracking-wider text-gray-400">Current Password</label><input type="password" value={securityForm.currentPassword} onChange={(e) => setSecurityForm((f) => ({ ...f, currentPassword: e.target.value }))} className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2 w-full focus:outline-none focus:border-[#d4af37] transition-colors" /></div>
              <div className="space-y-2"><label className="text-[10px] uppercase tracking-wider text-gray-400">New Password</label><input type="password" value={securityForm.newPassword} onChange={(e) => setSecurityForm((f) => ({ ...f, newPassword: e.target.value }))} className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2 w-full focus:outline-none focus:border-[#d4af37] transition-colors" /></div>
              <div className="space-y-2"><label className="text-[10px] uppercase tracking-wider text-gray-400">Confirm New Password</label><input type="password" value={securityForm.confirmNewPassword} onChange={(e) => setSecurityForm((f) => ({ ...f, confirmNewPassword: e.target.value }))} className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2 w-full focus:outline-none focus:border-[#d4af37] transition-colors" /></div>
              <button type="submit" className="px-6 py-3 border border-[#d4af37] text-[#d4af37] rounded-sm text-[10px] font-bold uppercase tracking-widest hover:bg-[#d4af37] hover:text-black transition-all">Update Credentials</button>
            </form>
          </div>
        </>}

        {activeView === "journal" && <>
          <header className="flex justify-between items-start mb-12"><div><h2 className="text-4xl font-serif text-white mb-3 tracking-tight">Editorial & SEO Hub</h2><p className="text-gray-500 text-lg font-light">Manage The Private Journal, market insights, and SEO metadata.</p></div><button onClick={() => setIsJournalModalOpen(true)} className="flex items-center gap-2 px-6 py-3 bg-[#d4af37] text-black rounded text-[10px] font-bold uppercase tracking-widest hover:bg-[#f3e5ab] transition-all shadow-[0_0_20px_rgba(212,175,55,0.2)]"><Plus size={16} />WRITE NEW DOSSIER</button></header>
          <div className="bg-[#0f0f0f] border border-white/10 rounded-xl overflow-hidden shadow-2xl shadow-black/50">
            <div className="grid grid-cols-12 px-8 py-5 border-b border-white/5 bg-white/[0.02] text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500">
              <div className="col-span-5">Dossier Title</div>
              <div className="col-span-3 text-center">SEO Status</div>
              <div className="col-span-2">Published Date</div>
              <div className="col-span-2 text-right">Actions</div>
            </div>
            <div className="divide-y divide-white/5">
              {articles.map((article) => (
                <motion.div key={article.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-12 px-8 py-7 items-center hover:bg-white/[0.01] transition-colors group cursor-default">
                  <div className="col-span-5">
                    <p className="text-white font-serif text-lg group-hover:text-[#d4af37] transition-colors">{article.title}</p>
                    {article.image && <p className="text-gray-600 text-[10px] mt-1 truncate max-w-xs">Cover: {article.image}</p>}
                  </div>
                  <div className="col-span-3 flex justify-center">
                    <span className={`px-3 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest border ${article.status === 'OPTIMIZED' ? 'border-green-500/30 text-green-500 bg-green-500/5' : 'border-[#d4af37]/30 text-[#d4af37] bg-[#d4af37]/5'}`}>{article.status}</span>
                  </div>
                  <div className="col-span-2 text-gray-400 text-xs">{article.date}</div>
                  <div className="col-span-2 text-right space-x-4">
                    <button
                      data-testid={`btn-edit-article-${article.id}`}
                      onClick={() => {
                        setEditingArticle(article);
                        setEditArticleForm({ title: article.title, status: article.status, date: article.date, image: article.image || "", content: article.content || "" });
                        setIsEditArticleModalOpen(true);
                      }}
                      className="text-[10px] font-bold uppercase tracking-widest text-[#d4af37]/60 hover:text-[#d4af37] transition-colors"
                    >EDIT</button>
                    <button
                      data-testid={`btn-archive-article-${article.id}`}
                      onClick={() => deleteArticle(article.id)}
                      className="text-[10px] font-bold uppercase tracking-widest text-red-500/50 hover:text-red-500 transition-colors"
                    >ARCHIVE</button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </>}

        <div className="mt-12 flex items-center justify-center gap-3 text-gray-700"><Lock size={12} /><p className="text-[9px] uppercase tracking-[0.3em] font-medium">Encrypted Session • Helaleh OS Secure Access Level 4</p></div>
      </main>


      <AnimatePresence>
        {isNearCompletionModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-[#0a0a0a] border border-white/10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-sm shadow-2xl"
            >
              <div className="sticky top-0 z-10 bg-[#0a0a0a] border-b border-white/10 px-8 py-6 flex justify-between items-center">
                <div>
                  <h3 className="font-serif text-[#d4af37] text-2xl tracking-wide">{editingNearCompletion ? "Edit Project" : "Add Near-Completion Project"}</h3>
                  <p className="text-gray-600 text-[10px] uppercase tracking-widest mt-1">{editingNearCompletion ? `Editing: ${editingNearCompletion.title}` : "Complete all fields to publish this project"}</p>
                </div>
                <button onClick={() => setIsNearCompletionModalOpen(false)} className="text-gray-500 hover:text-white transition-colors"><X size={24} /></button>
              </div>

              <form onSubmit={handleNearCompletionSubmit} className="p-8 space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 space-y-2">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400">Project Title</label>
                    <input required value={nearCompletionForm.title} onChange={(e) => setNearCompletionForm((f) => ({ ...f, title: e.target.value }))} placeholder="e.g. Orla by Dorchester Collection" className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400">Developer Name</label>
                    <input required value={nearCompletionForm.developer} onChange={(e) => setNearCompletionForm((f) => ({ ...f, developer: e.target.value }))} placeholder="e.g. OMNIYAT" className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400">Location / Area</label>
                    <input required value={nearCompletionForm.location} onChange={(e) => setNearCompletionForm((f) => ({ ...f, location: e.target.value }))} placeholder="e.g. Palm Jumeirah" className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors text-sm" />
                  </div>
                  <div className="col-span-2 space-y-2">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400">Cover Image URL</label>
                    <input value={nearCompletionForm.image} onChange={(e) => setNearCompletionForm((f) => ({ ...f, image: e.target.value }))} placeholder="https://images.unsplash.com/..." className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors text-sm" />
                    {nearCompletionForm.image && (
                      <div className="mt-2 w-full h-32 rounded-lg overflow-hidden border border-white/10 bg-white/5">
                        <img src={nearCompletionForm.image} alt="Preview" className="w-full h-full object-cover" onError={(e) => { e.target.style.display = "none"; }} />
                      </div>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400">Expected Completion Date</label>
                    <input required value={nearCompletionForm.handover} onChange={(e) => setNearCompletionForm((f) => ({ ...f, handover: e.target.value }))} placeholder="e.g. Q4 2026" className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400">Construction Status (%)</label>
                    <input required type="number" min="0" max="100" value={nearCompletionForm.progress} onChange={(e) => setNearCompletionForm((f) => ({ ...f, progress: e.target.value }))} placeholder="e.g. 85" className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors text-sm" />
                  </div>
                  <div className="col-span-2 space-y-2">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400">Entry Price</label>
                    <input required value={nearCompletionForm.entryPrice} onChange={(e) => setNearCompletionForm((f) => ({ ...f, entryPrice: e.target.value }))} placeholder="e.g. AED 25M+" className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors text-sm" />
                  </div>
                </div>

                <div className="flex justify-end gap-4 pt-4 border-t border-white/10">
                  <button type="button" onClick={() => setIsNearCompletionModalOpen(false)} className="px-6 py-3 border border-white/10 text-gray-400 rounded-sm text-[10px] font-bold uppercase tracking-widest hover:border-white/30 hover:text-white transition-all">Cancel</button>
                  <button type="submit" className="px-6 py-3 bg-[#d4af37] text-black rounded-sm text-[10px] font-bold uppercase tracking-widest hover:bg-[#f3e5ab] transition-all">{editingNearCompletion ? "Save Changes" : "Add Project"}</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isPropertyModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-[#0a0a0a] border border-white/10 w-full max-w-5xl max-h-[93vh] overflow-y-auto rounded-sm shadow-2xl"
            >
              <div className="sticky top-0 z-10 bg-[#0a0a0a] border-b border-white/10 px-8 py-6 flex justify-between items-center">
                <div>
                  <h3 className="font-serif text-[#d4af37] text-2xl tracking-wide">{editingProperty ? "Edit Property" : "List Exclusive Property"}</h3>
                  <p className="text-gray-600 text-[10px] uppercase tracking-widest mt-1">{editingProperty ? `Editing: ${editingProperty.title}` : "Complete all sections to publish this asset"}</p>
                </div>
                <button onClick={() => { setIsPropertyModalOpen(false); setEditingProperty(null); }} className="text-gray-500 hover:text-white transition-colors"><X size={24} /></button>
              </div>

              <form onSubmit={handlePropertySubmit} className="p-8 space-y-6">

                {/* SECTION 1: Market & Location */}
                <div className="bg-[#0f0f0f] border border-white/10 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-[#d4af37]/10 border border-[#d4af37]/20 flex items-center justify-center">
                      <MapPin size={14} className="text-[#d4af37]" />
                    </div>
                    <div>
                      <h4 className="text-white font-serif text-base">Market & Location</h4>
                      <p className="text-gray-600 text-[10px] uppercase tracking-wider">Asset classification and community</p>
                    </div>
                  </div>

                  <div className="space-y-5">
                    <div className="space-y-3">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400">Market Status</label>
                      <div className="flex gap-4">
                        {["Off-Plan", "Secondary Market"].map((status) => (
                          <label key={status} className="flex items-center gap-3 cursor-pointer group">
                            <div
                              onClick={() => setProp("marketStatus", status)}
                              className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer ${propertyForm.marketStatus === status ? "border-[#d4af37] bg-[#d4af37]" : "border-white/20 group-hover:border-white/40"}`}
                            >
                              {propertyForm.marketStatus === status && <div className="w-1.5 h-1.5 rounded-full bg-black" />}
                            </div>
                            <span className={`text-sm transition-colors ${propertyForm.marketStatus === status ? "text-[#d4af37] font-medium" : "text-gray-400 group-hover:text-white"}`}>{status}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400">Luxe Classification</label>
                      <button
                        type="button"
                        onClick={() => setProp("isLuxe", !propertyForm.isLuxe)}
                        data-testid="toggle-is-luxe"
                        className={`flex items-center gap-4 w-full px-5 py-4 rounded-lg border transition-all duration-300 ${propertyForm.isLuxe ? "border-[#d4af37]/60 bg-[#d4af37]/10" : "border-white/10 bg-white/[0.02] hover:border-white/20"}`}
                      >
                        <div className={`w-10 h-5 rounded-full relative transition-all duration-300 flex-shrink-0 ${propertyForm.isLuxe ? "bg-[#d4af37]" : "bg-white/10"}`}>
                          <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-all duration-300 ${propertyForm.isLuxe ? "left-5" : "left-0.5"}`} />
                        </div>
                        <div className="text-left">
                          <p className={`text-sm font-medium transition-colors ${propertyForm.isLuxe ? "text-[#d4af37]" : "text-gray-400"}`}>
                            {propertyForm.isLuxe ? "✦ Marked as Luxe Property" : "Mark as Luxe Property"}
                          </p>
                          <p className="text-[10px] text-gray-600 mt-0.5">Only Luxe-tagged properties appear in the LUXE section of the site</p>
                        </div>
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-wider text-gray-400">Property Type</label>
                        <select value={propertyForm.propertyType} onChange={(e) => setProp("propertyType", e.target.value)} className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors text-sm appearance-none cursor-pointer">
                          <option value="" className="bg-[#111]">Select type…</option>
                          {["Apartments", "Villas", "Penthouses", "Townhouses", "Plots", "Commercial"].map((t) => <option key={t} value={t} className="bg-[#111]">{t}</option>)}
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-wider text-gray-400">Community</label>
                        <select value={propertyForm.community} onChange={(e) => setProp("community", e.target.value)} className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors text-sm appearance-none cursor-pointer">
                          <option value="" className="bg-[#111]">Select community…</option>
                          {adminCommunities.map((c) => <option key={c.id} value={c.title} className="bg-[#111]">{c.title}</option>)}
                          <option value="__other__" className="bg-[#111]">Other (Add Custom...)</option>
                        </select>
                        {propertyForm.community === "__other__" && (
                          <div className="space-y-2 pt-2">
                            <label className="text-[10px] uppercase tracking-wider text-gray-400">Enter Custom Community</label>
                            <input
                              type="text"
                              value={customCommunity}
                              onChange={(e) => setCustomCommunity(e.target.value)}
                              placeholder="Type a custom community name"
                              className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* SECTION 2: Project & Unit Specifications */}
                <div className="bg-[#0f0f0f] border border-white/10 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-[#d4af37]/10 border border-[#d4af37]/20 flex items-center justify-center">
                      <Building2 size={14} className="text-[#d4af37]" />
                    </div>
                    <div>
                      <h4 className="text-white font-serif text-base">Project & Unit Specifications</h4>
                      <p className="text-gray-600 text-[10px] uppercase tracking-wider">Developer, project name, and unit details</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400">Developer Name</label>
                      <input value={propertyForm.developerName} onChange={(e) => setProp("developerName", e.target.value)} placeholder="e.g., Omniyat, Emaar" className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400">Project / Building Name</label>
                      <input value={propertyForm.projectName} onChange={(e) => setProp("projectName", e.target.value)} placeholder="e.g., Bugatti Residences" className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm" />
                    </div>
                    <div className="col-span-2 space-y-2">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400">Unit Headline Title</label>
                      <input value={propertyForm.unitTitle} onChange={(e) => setProp("unitTitle", e.target.value)} placeholder="e.g., Sky Palace with Private Pool & Gulf Views" className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400">Bedrooms</label>
                      <input value={propertyForm.bedrooms} onChange={(e) => setProp("bedrooms", e.target.value)} placeholder="e.g., 4, Studio, 5+Maid" className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400">Size (Sq.Ft)</label>
                      <input value={propertyForm.sizeSqft} onChange={(e) => setProp("sizeSqft", e.target.value)} placeholder="e.g., 12,500" className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm" />
                    </div>
                    <div className="col-span-2 space-y-2">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400">Furnishing Status</label>
                      <select value={propertyForm.furnishingStatus} onChange={(e) => setProp("furnishingStatus", e.target.value)} className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors text-sm appearance-none cursor-pointer">
                        <option value="" className="bg-[#111]">Select furnishing…</option>
                        {["Fully Furnished", "Unfurnished", "Fitted", "Custom Built"].map((f) => <option key={f} value={f} className="bg-[#111]">{f}</option>)}
                      </select>
                    </div>
                  </div>
                </div>

                {/* SECTION 3: Financials & Timeline */}
                <div className="bg-[#0f0f0f] border border-white/10 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-[#d4af37]/10 border border-[#d4af37]/20 flex items-center justify-center">
                      <Banknote size={14} className="text-[#d4af37]" />
                    </div>
                    <div>
                      <h4 className="text-white font-serif text-base">Financials & Timeline</h4>
                      <p className="text-gray-600 text-[10px] uppercase tracking-wider">Pricing, payment structure, and handover</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400">Price (AED)</label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#d4af37] text-xs font-bold tracking-wider">AED</span>
                        <input type="number" value={propertyForm.priceAED} onChange={(e) => setProp("priceAED", e.target.value)} placeholder="35000000" className="bg-white/5 border border-white/10 text-white rounded-sm pl-12 pr-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400">
                        Payment Plan <span className="ml-2 text-[9px] tracking-[0.3em] text-gray-600">v2.8</span>
                        {propertyForm.marketStatus !== "Off-Plan" && <span className="ml-2 text-gray-600">(Off-Plan only)</span>}
                      </label>
                      <input type="text" value={propertyForm.paymentPlan} onChange={(e) => setProp("paymentPlan", e.target.value)} placeholder="e.g., 20/80, 30/70" disabled={propertyForm.marketStatus !== "Off-Plan"} className={`border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm ${propertyForm.marketStatus !== "Off-Plan" ? "bg-white/[0.02] opacity-40 cursor-not-allowed" : "bg-white/5"}`} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400">
                        BATHROOMS
                        <span className="ml-2 text-[9px] tracking-[0.3em] text-gray-600">v2.6</span>
                      </label>
                      <input value={propertyForm.bathrooms} onChange={(e) => setProp("bathrooms", e.target.value)} placeholder="e.g., 4, 5, 6" className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm" />
                    </div>
                    <div className="col-span-3 space-y-2">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400">
                        Amenities &amp; Features (comma-separated)
                        <span className="ml-2 text-[9px] tracking-[0.3em] text-gray-600">v2.5</span>
                      </label>
                      <textarea
                        value={propertyForm.amenities}
                        onChange={(e) => setProp("amenities", e.target.value)}
                        placeholder="Infinity Pool, Smart Home, 24/7 Concierge, Private Valet, Security"
                        className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-3 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm min-h-[96px] resize-y"
                        data-testid="textarea-amenities"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400">Handover Date</label>
                      <input value={propertyForm.handoverDate} onChange={(e) => setProp("handoverDate", e.target.value)} placeholder="e.g., Q3 2028, Ready" className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm" />
                    </div>
                  </div>
                </div>

                <div className="bg-[#0f0f0f] border border-white/10 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-[#d4af37]/10 border border-[#d4af37]/20 flex items-center justify-center">
                      <FileText size={14} className="text-[#d4af37]" />
                    </div>
                    <div>
                      <h4 className="text-white font-serif text-base">Property Description</h4>
                      <p className="text-gray-600 text-[10px] uppercase tracking-wider">Write premium narrative details for buyers</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400">Description</label>
                    <textarea
                      rows={5}
                      value={propertyForm.propertyDescription}
                      onChange={(e) => setProp("propertyDescription", e.target.value)}
                      placeholder="Describe the property's architecture, lifestyle, views, finishes, and unique selling points..."
                      className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-3 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm leading-6 resize-y min-h-[140px]"
                    />
                  </div>
                </div>

                {/* SECTION 4: Media & Cinematic Experience */}
                <div className="bg-[#0f0f0f] border border-white/10 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-[#d4af37]/10 border border-[#d4af37]/20 flex items-center justify-center">
                      <Video size={14} className="text-[#d4af37]" />
                    </div>
                    <div>
                      <h4 className="text-white font-serif text-base">Media & Cinematic Experience</h4>
                      <p className="text-gray-600 text-[10px] uppercase tracking-wider">Photos, gallery, and video tour</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400">Main Cover Photo</label>
                      <input
                        type="url"
                        value={propertyForm.coverImage}
                        onChange={(e) => setProp("coverImage", e.target.value)}
                        placeholder="https://res.cloudinary.com/..."
                        className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm"
                      />
                      {propertyForm.coverImage && (
                        <img src={propertyForm.coverImage} alt="cover preview" className="w-full h-32 object-cover rounded border border-[#d4af37]/30 mt-2" onError={(e) => { e.currentTarget.style.display = "none"; }} />
                      )}
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400">Gallery Image URLs</label>
                      <div className="space-y-2">
                        {propertyForm.galleryImages.map((image, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <input
                              type="url"
                              value={image}
                              onChange={(e) => {
                                const next = [...propertyForm.galleryImages];
                                next[index] = e.target.value;
                                setProp("galleryImages", next);
                              }}
                              placeholder={`Gallery image ${index + 1} URL`}
                              className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm"
                            />
                            <button
                              type="button"
                              onClick={() => setProp("galleryImages", propertyForm.galleryImages.filter((_, i) => i !== index))}
                              className="shrink-0 rounded-sm border border-white/10 p-2 text-gray-400 transition-colors hover:border-[#d4af37]/60 hover:text-[#d4af37]"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => setProp("galleryImages", [...propertyForm.galleryImages, ""])}
                        className="text-[10px] uppercase tracking-widest text-[#d4af37] hover:text-[#f3e5ab] transition-colors"
                      >
                        + Add another link
                      </button>
                    </div>

                    <div className="col-span-2 space-y-2">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400 flex items-center gap-2">
                        <Video size={12} className="text-[#d4af37]" />
                        Cinematic Video Tour URL
                        <span className="text-gray-600 normal-case text-[9px] ml-1">— YouTube or Vimeo</span>
                      </label>
                      <div className="relative">
                        <Video size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" />
                        <input
                          type="url"
                          value={propertyForm.videoUrl}
                          onChange={(e) => setProp("videoUrl", e.target.value)}
                          placeholder="e.g., https://vimeo.com/123456789"
                          className="bg-white/5 border border-white/10 text-white rounded-sm pl-9 pr-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm"
                        />
                      </div>
                      {propertyForm.videoUrl && (
                        <p className="text-[10px] text-[#d4af37]/70 flex items-center gap-1.5 mt-1">
                          <CheckCircle2 size={11} />
                          Video URL captured — will be embedded as a cinematic tour on the listing page.
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Submit */}
                <div className="flex items-center justify-between pt-2">
                  <p className="text-gray-600 text-[10px] uppercase tracking-widest">* Required fields must be filled before publishing</p>
                  <button
                    type="submit"
                    className="flex items-center gap-3 px-8 py-4 bg-[#d4af37] text-black font-bold text-[10px] uppercase tracking-widest hover:bg-[#f3e5ab] transition-all shadow-[0_0_30px_rgba(212,175,55,0.25)] rounded-sm"
                  >
                    {editingProperty ? <CheckCircle2 size={16} /> : <Plus size={16} />}
                    {editingProperty ? "SAVE CHANGES" : "PUBLISH PROPERTY"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isJournalModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-[#0a0a0a] border border-white/10 w-full max-w-4xl max-h-[93vh] overflow-y-auto rounded-sm shadow-2xl"
            >
              {/* Header */}
              <div className="sticky top-0 z-10 bg-[#0a0a0a] border-b border-white/10 px-8 py-6 flex justify-between items-center">
                <div>
                  <h3 className="font-serif text-[#d4af37] text-2xl tracking-wide">Compose Editorial Dossier</h3>
                  <p className="text-gray-600 text-[10px] uppercase tracking-widest mt-1">New article — will publish to The Private Journal</p>
                </div>
                <button onClick={() => { setIsJournalModalOpen(false); setNewArticleForm(emptyNewArticle); }} className="text-gray-500 hover:text-white transition-colors"><X size={24} /></button>
              </div>

              <div className="p-8 space-y-7">

                {/* ── Section A: Dossier Content ── */}
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#d4af37] border-b border-[#d4af37]/20 pb-3">Section A — Dossier Content</p>

                {/* Cover Image */}
                <div className="bg-[#0f0f0f] border border-white/10 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-[#d4af37]/10 border border-[#d4af37]/20 flex items-center justify-center"><ImagePlus size={14} className="text-[#d4af37]" /></div>
                    <div><h4 className="text-white font-serif text-base">Cover Image</h4><p className="text-gray-600 text-[10px] uppercase tracking-wider">Thumbnail and social share image</p></div>
                  </div>
                  {newArticleForm.image && (
                    <div className="mb-4 rounded-lg overflow-hidden border border-white/10 h-40 bg-black">
                      <img src={newArticleForm.image} alt="Cover preview" className="w-full h-full object-cover opacity-80" />
                    </div>
                  )}
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400">Cover Image URL</label>
                    <input
                      data-testid="input-new-article-image"
                      type="url"
                      value={newArticleForm.image}
                      onChange={(e) => setNewArticleForm((f) => ({ ...f, image: e.target.value }))}
                      placeholder="https://images.unsplash.com/..."
                      className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm"
                    />
                  </div>
                </div>

                {/* Title & Meta */}
                <div className="bg-[#0f0f0f] border border-white/10 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-[#d4af37]/10 border border-[#d4af37]/20 flex items-center justify-center"><PenTool size={14} className="text-[#d4af37]" /></div>
                    <div><h4 className="text-white font-serif text-base">Title & Publication Details</h4><p className="text-gray-600 text-[10px] uppercase tracking-wider">Dossier identity and scheduling</p></div>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400">Dossier Title *</label>
                      <input
                        data-testid="input-new-article-title"
                        type="text"
                        value={newArticleForm.title}
                        onChange={(e) => {
                          const title = e.target.value;
                          const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
                          setNewArticleForm((f) => ({ ...f, title, slug, metaTitle: f.metaTitle || title.slice(0, 60) }));
                        }}
                        placeholder="e.g. Dubai's Most Exclusive Addresses 2026"
                        className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-wider text-gray-400">Category</label>
                        <input
                          data-testid="input-new-article-category"
                          type="text"
                          value={newArticleForm.category}
                          onChange={(e) => setNewArticleForm((f) => ({ ...f, category: e.target.value }))}
                          placeholder="e.g. Market Intelligence"
                          className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-wider text-gray-400">Published Date</label>
                        <input
                          data-testid="input-new-article-date"
                          type="text"
                          value={newArticleForm.date}
                          onChange={(e) => setNewArticleForm((f) => ({ ...f, date: e.target.value }))}
                          placeholder="e.g. June 19, 2026"
                          className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400">SEO Status</label>
                      <div className="flex gap-6 pt-1">
                        {["OPTIMIZED", "DRAFT"].map((s) => (
                          <label key={s} className="flex items-center gap-2.5 cursor-pointer group">
                            <div
                              onClick={() => setNewArticleForm((f) => ({ ...f, status: s }))}
                              className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer ${newArticleForm.status === s ? "border-[#d4af37] bg-[#d4af37]" : "border-white/20 group-hover:border-white/40"}`}
                            >
                              {newArticleForm.status === s && <div className="w-1.5 h-1.5 rounded-full bg-black" />}
                            </div>
                            <span className={`text-xs font-bold uppercase tracking-widest transition-colors ${newArticleForm.status === s ? "text-[#d4af37]" : "text-gray-500 group-hover:text-white"}`}>{s}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Dossier Excerpt */}
                <div className="bg-[#0f0f0f] border border-white/10 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-[#d4af37]/10 border border-[#d4af37]/20 flex items-center justify-center"><AlignLeft size={14} className="text-[#d4af37]" /></div>
                    <div><h4 className="text-white font-serif text-base">Dossier Excerpt</h4><p className="text-gray-600 text-[10px] uppercase tracking-wider">Short summary shown on article listing cards</p></div>
                  </div>
                  <textarea
                    data-testid="textarea-new-article-excerpt"
                    value={newArticleForm.excerpt}
                    onChange={(e) => setNewArticleForm((f) => ({ ...f, excerpt: e.target.value }))}
                    rows={3}
                    placeholder="A compelling 1–2 sentence preview of this article for the journal listing page..."
                    className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-3 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm leading-relaxed resize-none"
                  />
                  <p className="text-gray-700 text-[10px] mt-2">Appears beneath the title on the main journal grid. Keep under 180 characters for best display.</p>
                </div>

                {/* Article Body — Rich Text Editor */}
                <div className="bg-[#0f0f0f] border border-white/10 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-[#d4af37]/10 border border-[#d4af37]/20 flex items-center justify-center"><FileText size={14} className="text-[#d4af37]" /></div>
                    <div><h4 className="text-white font-serif text-base">Article Body</h4><p className="text-gray-600 text-[10px] uppercase tracking-wider">Full article content — use toolbar to format headings, bold, and lists</p></div>
                  </div>
                  <RichTextEditor
                    value={newArticleForm.content}
                    onChange={(html) => setNewArticleForm((f) => ({ ...f, content: html }))}
                    placeholder="Begin writing your article body here. Select text to apply formatting from the toolbar above."
                  />
                  <p className="text-gray-700 text-[10px] mt-2">Use H2 / H3 for section headings, Bold for key terms, and lists for structured points.</p>
                </div>

                {/* ── Section B: SEO Dashboard ── */}
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#d4af37] border-b border-[#d4af37]/20 pb-3 pt-2">Section B — SEO Dashboard</p>

                <div className="bg-[#0f0f0f] border border-white/10 rounded-xl p-6 space-y-5">
                  <div className="flex items-center gap-3 mb-1 pb-4 border-b border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-[#d4af37]/10 border border-[#d4af37]/20 flex items-center justify-center"><Search size={14} className="text-[#d4af37]" /></div>
                    <div><h4 className="text-white font-serif text-base">Search Engine Metadata</h4><p className="text-gray-600 text-[10px] uppercase tracking-wider">Controls how this article ranks and appears in search results</p></div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400">URL Slug</label>
                    <input
                      data-testid="input-new-article-slug"
                      type="text"
                      value={newArticleForm.slug}
                      onChange={(e) => setNewArticleForm((f) => ({ ...f, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "") }))}
                      placeholder="e.g. dubais-most-exclusive-addresses-2026"
                      className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm font-mono"
                    />
                    <p className="text-gray-700 text-[10px]">Auto-generated from title. Appears as: /journal/<span className="text-gray-500">{newArticleForm.slug || "your-slug-here"}</span></p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400">SEO Meta Title</label>
                      <span className={`text-[10px] font-mono ${newArticleForm.metaTitle.length > 60 ? "text-red-400" : newArticleForm.metaTitle.length > 50 ? "text-yellow-500" : "text-gray-600"}`}>{newArticleForm.metaTitle.length}/60</span>
                    </div>
                    <input
                      data-testid="input-new-article-meta-title"
                      type="text"
                      maxLength={60}
                      value={newArticleForm.metaTitle}
                      onChange={(e) => setNewArticleForm((f) => ({ ...f, metaTitle: e.target.value }))}
                      placeholder="Compelling title for search results (max 60 chars)"
                      className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400">SEO Meta Description</label>
                      <span className={`text-[10px] font-mono ${newArticleForm.metaDesc.length > 160 ? "text-red-400" : newArticleForm.metaDesc.length > 140 ? "text-yellow-500" : "text-gray-600"}`}>{newArticleForm.metaDesc.length}/160</span>
                    </div>
                    <textarea
                      data-testid="textarea-new-article-meta-desc"
                      maxLength={160}
                      value={newArticleForm.metaDesc}
                      onChange={(e) => setNewArticleForm((f) => ({ ...f, metaDesc: e.target.value }))}
                      rows={3}
                      placeholder="Concise summary shown beneath the title in search results (max 160 chars)"
                      className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-3 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm resize-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400">Target Keywords</label>
                    <input
                      data-testid="input-new-article-keywords"
                      type="text"
                      value={newArticleForm.keywords}
                      onChange={(e) => setNewArticleForm((f) => ({ ...f, keywords: e.target.value }))}
                      placeholder="e.g. Dubai luxury villas, Palm Jumeirah real estate, UHNWI investment"
                      className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm"
                    />
                    <p className="text-gray-700 text-[10px]">Comma-separated. These guide editorial focus and on-page optimisation.</p>
                  </div>
                </div>

                {/* Action Row */}
                <div className="flex justify-between items-center pt-2 border-t border-white/5">
                  <button
                    type="button"
                    onClick={() => { setIsJournalModalOpen(false); setNewArticleForm(emptyNewArticle); }}
                    className="px-6 py-3 border border-white/10 text-gray-500 rounded-sm text-[10px] font-bold uppercase tracking-widest hover:border-white/30 hover:text-white transition-all"
                  >Cancel</button>
                  <button
                    data-testid="btn-publish-article"
                    type="button"
                    onClick={async () => {
                      if (!newArticleForm.title.trim()) return toast({ title: "Title required", description: "Please enter a dossier title.", variant: "destructive" });
                      if (!newArticleForm.slug.trim()) return toast({ title: "Slug required", description: "Please enter a URL slug.", variant: "destructive" });
                      try {
                        await createArticle({
                          title: newArticleForm.title,
                          slug: newArticleForm.slug,
                          category: newArticleForm.category,
                          date: newArticleForm.date,
                          image: newArticleForm.image,
                          excerpt: newArticleForm.excerpt,
                          content: newArticleForm.content,
                          metaTitle: newArticleForm.metaTitle,
                          metaDesc: newArticleForm.metaDesc,
                          keywords: newArticleForm.keywords,
                          status: newArticleForm.status,
                        });
                        setIsJournalModalOpen(false);
                        setNewArticleForm(emptyNewArticle);
                        toast({ title: "Dossier published", description: "The article now appears in The Private Journal." });
                      } catch {
                        toast({ title: "Publish failed", description: "Could not save to database. Please try again.", variant: "destructive" });
                      }
                    }}
                    className="px-8 py-3 bg-[#d4af37] text-black rounded-sm text-[10px] font-bold uppercase tracking-widest hover:bg-[#f3e5ab] transition-all shadow-[0_0_20px_rgba(212,175,55,0.2)]"
                  >Publish Dossier</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ── Edit Article Modal ── */}
      <AnimatePresence>
        {isEditArticleModalOpen && editingArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-[#0a0a0a] border border-white/10 w-full max-w-4xl max-h-[93vh] overflow-y-auto rounded-sm shadow-2xl"
            >
              {/* Header */}
              <div className="sticky top-0 z-10 bg-[#0a0a0a] border-b border-white/10 px-8 py-6 flex justify-between items-center">
                <div>
                  <h3 className="font-serif text-[#d4af37] text-2xl tracking-wide">Edit Dossier</h3>
                  <p className="text-gray-600 text-[10px] uppercase tracking-widest mt-1">Editing: {editingArticle.title}</p>
                </div>
                <button
                  onClick={() => { setIsEditArticleModalOpen(false); setEditingArticle(null); }}
                  className="text-gray-500 hover:text-white transition-colors"
                ><X size={24} /></button>
              </div>

              <div className="p-8 space-y-7">

                {/* Cover Image */}
                <div className="bg-[#0f0f0f] border border-white/10 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-[#d4af37]/10 border border-[#d4af37]/20 flex items-center justify-center">
                      <ImagePlus size={14} className="text-[#d4af37]" />
                    </div>
                    <div>
                      <h4 className="text-white font-serif text-base">Cover Image</h4>
                      <p className="text-gray-600 text-[10px] uppercase tracking-wider">Thumbnail and social share image</p>
                    </div>
                  </div>
                  {editArticleForm.image && (
                    <div className="mb-4 rounded-lg overflow-hidden border border-white/10 h-40 bg-black">
                      <img src={editArticleForm.image} alt="Cover preview" className="w-full h-full object-cover opacity-80" />
                    </div>
                  )}
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400">Image URL</label>
                    <input
                      data-testid="input-article-image"
                      type="url"
                      value={editArticleForm.image}
                      onChange={(e) => setEditArticleForm((f) => ({ ...f, image: e.target.value }))}
                      placeholder="https://images.unsplash.com/..."
                      className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm"
                    />
                  </div>
                </div>

                {/* Title & Meta */}
                <div className="bg-[#0f0f0f] border border-white/10 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-[#d4af37]/10 border border-[#d4af37]/20 flex items-center justify-center">
                      <PenTool size={14} className="text-[#d4af37]" />
                    </div>
                    <div>
                      <h4 className="text-white font-serif text-base">Title & Publication Details</h4>
                      <p className="text-gray-600 text-[10px] uppercase tracking-wider">Dossier identity and scheduling</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400">Dossier Title</label>
                      <input
                        data-testid="input-article-title"
                        type="text"
                        value={editArticleForm.title}
                        onChange={(e) => setEditArticleForm((f) => ({ ...f, title: e.target.value }))}
                        placeholder="Article title..."
                        className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-wider text-gray-400">Published Date</label>
                        <input
                          data-testid="input-article-date"
                          type="text"
                          value={editArticleForm.date}
                          onChange={(e) => setEditArticleForm((f) => ({ ...f, date: e.target.value }))}
                          placeholder="e.g. March 05, 2026"
                          className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-wider text-gray-400">SEO Status</label>
                        <div className="flex gap-3 pt-1">
                          {["OPTIMIZED", "DRAFT"].map((s) => (
                            <label key={s} className="flex items-center gap-2.5 cursor-pointer group">
                              <div
                                onClick={() => setEditArticleForm((f) => ({ ...f, status: s }))}
                                className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer ${editArticleForm.status === s ? "border-[#d4af37] bg-[#d4af37]" : "border-white/20 group-hover:border-white/40"}`}
                              >
                                {editArticleForm.status === s && <div className="w-1.5 h-1.5 rounded-full bg-black" />}
                              </div>
                              <span className={`text-xs font-bold uppercase tracking-widest transition-colors ${editArticleForm.status === s ? "text-[#d4af37]" : "text-gray-500 group-hover:text-white"}`}>{s}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Article Content */}
                <div className="bg-[#0f0f0f] border border-white/10 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-[#d4af37]/10 border border-[#d4af37]/20 flex items-center justify-center">
                      <FileText size={14} className="text-[#d4af37]" />
                    </div>
                    <div>
                      <h4 className="text-white font-serif text-base">Article Content</h4>
                      <p className="text-gray-600 text-[10px] uppercase tracking-wider">Full body text — HTML supported (p, h3, strong)</p>
                    </div>
                  </div>
                  <textarea
                    data-testid="textarea-article-content"
                    value={editArticleForm.content}
                    onChange={(e) => setEditArticleForm((f) => ({ ...f, content: e.target.value }))}
                    rows={16}
                    placeholder="<p>Begin your article content here...</p>"
                    className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-3 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm font-mono leading-relaxed resize-none"
                  />
                  <p className="text-gray-700 text-[10px] mt-2">Tip: Use &lt;p&gt; for paragraphs, &lt;h3&gt; for subheadings, &lt;strong&gt; for bold text.</p>
                </div>

                {/* Live Content Preview */}
                {editArticleForm.content && (
                  <div className="bg-[#0f0f0f] border border-white/5 rounded-xl p-6">
                    <p className="text-[10px] uppercase tracking-widest text-gray-600 mb-4 border-b border-white/5 pb-3">Content Preview</p>
                    <div
                      className="prose prose-invert prose-sm max-w-none text-gray-300 leading-relaxed [&_h3]:text-white [&_h3]:font-serif [&_h3]:text-lg [&_h3]:mt-5 [&_h3]:mb-3 [&_strong]:text-[#d4af37] [&_p]:mb-4"
                      dangerouslySetInnerHTML={{ __html: editArticleForm.content }}
                    />
                  </div>
                )}

                {/* Action Row */}
                <div className="flex justify-between items-center pt-2 border-t border-white/5">
                  <button
                    type="button"
                    onClick={() => { setIsEditArticleModalOpen(false); setEditingArticle(null); }}
                    className="px-6 py-3 border border-white/10 text-gray-500 rounded-sm text-[10px] font-bold uppercase tracking-widest hover:border-white/30 hover:text-white transition-all"
                  >Cancel</button>
                  <button
                    data-testid="btn-save-article"
                    type="button"
                    onClick={async () => {
                      if (!editArticleForm.title.trim()) return;
                      try {
                        await updateArticle(editingArticle.id, {
                          title: editArticleForm.title,
                          status: editArticleForm.status,
                          date: editArticleForm.date,
                          image: editArticleForm.image,
                          content: editArticleForm.content,
                        });
                        setIsEditArticleModalOpen(false);
                        setEditingArticle(null);
                        toast({ title: "Dossier saved", description: "All changes have been written to the database." });
                      } catch {
                        toast({ title: "Save failed", description: "Could not write to database. Please try again.", variant: "destructive" });
                      }
                    }}
                    className="px-8 py-3 bg-[#d4af37] text-black rounded-sm text-[10px] font-bold uppercase tracking-widest hover:bg-[#f3e5ab] transition-all shadow-[0_0_20px_rgba(212,175,55,0.2)]"
                  >Save Changes</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isCommunityModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setIsCommunityModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-[#0a0a0a] border border-white/10 w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-sm shadow-2xl"
            >
              {/* Header */}
              <div className="sticky top-0 z-10 bg-[#0a0a0a] border-b border-white/10 px-8 py-6 flex justify-between items-center">
                <div>
                  <h3 className="font-serif text-[#d4af37] text-2xl tracking-wide">
                    {editingCommunity ? "Edit Prestigious Community" : "Add New Community"}
                  </h3>
                  <p className="text-gray-600 text-[10px] uppercase tracking-widest mt-1">
                    {editingCommunity ? `Editing: ${editingCommunity.title}` : "Configure all display fields"}
                  </p>
                </div>
                <button onClick={() => setIsCommunityModalOpen(false)} className="text-gray-500 hover:text-white transition-colors">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleCommunitySubmit} className="p-8 space-y-6">

                {/* Section: Identity */}
                <div className="bg-[#0f0f0f] border border-white/10 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-[#d4af37]/10 border border-[#d4af37]/20 flex items-center justify-center">
                      <MapPin size={14} className="text-[#d4af37]" />
                    </div>
                    <div>
                      <h4 className="text-white font-serif text-base">Identity</h4>
                      <p className="text-gray-600 text-[10px] uppercase tracking-wider">Name, tag, and visibility</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-wider text-gray-400">Community Name</label>
                        <input
                          data-testid="input-community-title"
                          value={communityForm.title}
                          onChange={(e) => setCommunityForm((f) => ({ ...f, title: e.target.value }))}
                          placeholder="e.g., Palm Jumeirah"
                          className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-wider text-gray-400">Category Tag</label>
                        <input
                          data-testid="input-community-tag"
                          value={communityForm.tag}
                          onChange={(e) => setCommunityForm((f) => ({ ...f, tag: e.target.value }))}
                          placeholder="e.g., WATERFRONT"
                          className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-wider text-gray-400">Display Order</label>
                        <input
                          data-testid="input-community-order"
                          type="number"
                          value={communityForm.displayOrder}
                          onChange={(e) => setCommunityForm((f) => ({ ...f, displayOrder: e.target.value }))}
                          placeholder="1"
                          className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-wider text-gray-400">Visibility</label>
                        <div className="flex gap-4 pt-2">
                          {[{ label: "Active", val: true }, { label: "Hidden", val: false }].map(({ label, val }) => (
                            <label key={label} className="flex items-center gap-2.5 cursor-pointer group">
                              <div
                                onClick={() => setCommunityForm((f) => ({ ...f, isActive: val }))}
                                className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer ${communityForm.isActive === val ? "border-[#d4af37] bg-[#d4af37]" : "border-white/20 group-hover:border-white/40"}`}
                              >
                                {communityForm.isActive === val && <div className="w-1.5 h-1.5 rounded-full bg-black" />}
                              </div>
                              <span className={`text-xs font-bold uppercase tracking-widest transition-colors ${communityForm.isActive === val ? "text-[#d4af37]" : "text-gray-500"}`}>{label}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section: Hero Image */}
                <div className="bg-[#0f0f0f] border border-white/10 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-[#d4af37]/10 border border-[#d4af37]/20 flex items-center justify-center">
                      <ImagePlus size={14} className="text-[#d4af37]" />
                    </div>
                    <div>
                      <h4 className="text-white font-serif text-base">Cover / Hero Image</h4>
                      <p className="text-gray-600 text-[10px] uppercase tracking-wider">Thumbnail on carousel and hero on detail page</p>
                    </div>
                  </div>
                  {communityForm.imageUrl && (
                    <div className="mb-4 rounded-lg overflow-hidden border border-white/10 h-36 bg-black">
                      <img src={communityForm.imageUrl} alt="Preview" className="w-full h-full object-cover opacity-80" />
                    </div>
                  )}
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400">Image URL</label>
                    <input
                      data-testid="input-community-image"
                      type="url"
                      value={communityForm.imageUrl}
                      onChange={(e) => setCommunityForm((f) => ({ ...f, imageUrl: e.target.value }))}
                      placeholder="https://images.unsplash.com/..."
                      className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm"
                    />
                  </div>
                </div>

                {/* Section: Content */}
                <div className="bg-[#0f0f0f] border border-white/10 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-[#d4af37]/10 border border-[#d4af37]/20 flex items-center justify-center">
                      <FileText size={14} className="text-[#d4af37]" />
                    </div>
                    <div>
                      <h4 className="text-white font-serif text-base">Description & Highlights</h4>
                      <p className="text-gray-600 text-[10px] uppercase tracking-wider">Shown on the community detail page</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400">Short Description</label>
                      <textarea
                        data-testid="textarea-community-description"
                        value={communityForm.description}
                        onChange={(e) => setCommunityForm((f) => ({ ...f, description: e.target.value }))}
                        rows={3}
                        placeholder="The world's most iconic man-made island..."
                        className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-3 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm resize-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400">Key Features / Highlights</label>
                      <input
                        data-testid="input-community-highlights"
                        value={communityForm.highlights}
                        onChange={(e) => setCommunityForm((f) => ({ ...f, highlights: e.target.value }))}
                        placeholder="Private Beaches, World-Class Dining, 5-Star Hotels"
                        className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm"
                      />
                      <p className="text-gray-700 text-[10px]">Separate each feature with a comma.</p>
                    </div>
                  </div>
                </div>

                {/* Section: Market Data */}
                <div className="bg-[#0f0f0f] border border-white/10 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-[#d4af37]/10 border border-[#d4af37]/20 flex items-center justify-center">
                      <Banknote size={14} className="text-[#d4af37]" />
                    </div>
                    <div>
                      <h4 className="text-white font-serif text-base">Market Statistics</h4>
                      <p className="text-gray-600 text-[10px] uppercase tracking-wider">Stats bar displayed on detail page</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400">Avg. Property Price (AED)</label>
                      <input
                        data-testid="input-community-avg-price"
                        type="text"
                        value={communityForm.avgPrice}
                        onChange={(e) => setCommunityForm((f) => ({ ...f, avgPrice: e.target.value }))}
                        placeholder="38000000"
                        className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400">Available Properties</label>
                      <input
                        data-testid="input-community-property-count"
                        type="text"
                        value={communityForm.propertyCount}
                        onChange={(e) => setCommunityForm((f) => ({ ...f, propertyCount: e.target.value }))}
                        placeholder="24"
                        className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400">Avg. ROI (%)</label>
                      <input
                        data-testid="input-community-roi"
                        type="text"
                        value={communityForm.roi}
                        onChange={(e) => setCommunityForm((f) => ({ ...f, roi: e.target.value }))}
                        placeholder="7.2"
                        className="bg-white/5 border border-white/10 text-white rounded-sm px-4 py-2.5 w-full focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-gray-700 text-sm"
                      />
                    </div>
                  </div>
                </div>

                {/* Action Row */}
                <div className="flex justify-between items-center pt-2 border-t border-white/5">
                  <button
                    type="button"
                    onClick={() => setIsCommunityModalOpen(false)}
                    className="px-6 py-3 border border-white/10 text-gray-500 rounded-sm text-[10px] font-bold uppercase tracking-widest hover:border-white/30 hover:text-white transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    data-testid="btn-save-community"
                    type="submit"
                    className="px-8 py-3 bg-[#d4af37] text-black rounded-sm text-[10px] font-bold uppercase tracking-widest hover:bg-[#f3e5ab] transition-all shadow-[0_0_20px_rgba(212,175,55,0.2)]"
                  >
                    {editingCommunity ? "Save Changes" : "Add Community"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
