import React, { useState, useEffect, useCallback, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  Search,
  Volume2,
  Languages,
  Landmark,
  HeartPulse,
  WalletCards,
  Wheat,
  GraduationCap,
  BriefcaseBusiness,
  Home,
  Users,
  FileText,
  ChevronRight,
  CheckCircle2,
  X,
  Menu,
  ShieldCheck,
  ArrowRight,
  BookOpen,
  AlertCircle,
  User,
  LogIn,
  LogOut,
  Plus,
  Trash2,
  ExternalLink,
  ShieldAlert,
  CheckSquare,
  Square,
  Lock,
  RefreshCw,
  Pencil,
  MessageCircle,
  ArrowUp,
  Printer
} from "lucide-react";
import "./styles.css";
import ChatBox from "./components/ChatBox.jsx";
import { InvestmentExtras, InvestmentDetailModal } from "./components/InvestmentGuide.jsx";
import { HealthInsuranceExtras, HealthBuyingModal } from "./components/HealthGuide.jsx";
import {
  translations,
  schemesData,
  investData,
  lessonsData,
  questionnaire,
  recommendationMap
} from "./translations.js";
import {
  api,
  getStoredToken,
  getStoredUser,
  setStoredAuth,
  clearStoredAuth
} from "./services/api.js";

// Tone Mapping for category cards
const categoryToneMap = {
  Farmer: "green",
  Agriculture: "green",
  Housing: "orange",
  Health: "red",
  Pension: "purple",
  Education: "blue",
  Employment: "teal",
  "Social Welfare": "purple"
};

// Icon Mapping
const iconMap = {
  kisan: Wheat,
  pmay: Home,
  ayushman: HeartPulse,
  pension: Users,
  education: GraduationCap,
  employment: BriefcaseBusiness,
  Farmer: Wheat,
  Agriculture: Wheat,
  Housing: Home,
  Health: HeartPulse,
  Pension: Users,
  Education: GraduationCap,
  Employment: BriefcaseBusiness
};

function App() {
  const [lang, setLang] = useState(() => localStorage.getItem("InvestMate_lang") || "en");
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");
  const [selected, setSelected] = useState(null);
  const [selectedDetails, setSelectedDetails] = useState(null);
  const [checklist, setChecklist] = useState([]);
  const [completedDocs, setCompletedDocs] = useState({});
  const [loadingDetails, setLoadingDetails] = useState(false);

  const [menu, setMenu] = useState(false);
  const [screen, setScreen] = useState("home");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [toast, setToast] = useState("");
  const [selectedInvest, setSelectedInvest] = useState(null);
  const [activeCalcTab, setActiveCalcTab] = useState("sip");
  const [chatOpen, setChatOpen] = useState(false);
  const [healthModalOpen, setHealthModalOpen] = useState(false);
  const [showAllSchemes, setShowAllSchemes] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [finderMatchedSchemes, setFinderMatchedSchemes] = useState([]);

  // Hanging Bookmark Hero Card Drag & Swing Physics
  const [bookmarkPressed, setBookmarkPressed] = useState(false);
  const [bookmarkDrag, setBookmarkDrag] = useState({ x: 0, y: 0, rot: 1.3 });
  const bookmarkStartRef = useRef({ x: 0, y: 0 });
  const bookmarkMovedRef = useRef(false);

  useEffect(() => {
    if (!bookmarkPressed) return;
    const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

    const handleMove = (e) => {
      const dx = e.clientX - bookmarkStartRef.current.x;
      const dy = e.clientY - bookmarkStartRef.current.y;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
        bookmarkMovedRef.current = true;
      }
      if (bookmarkMovedRef.current) {
        setBookmarkDrag({
          x: clamp(dx * 0.45, -75, 75),
          y: clamp(dy * 0.35, -35, 65),
          rot: clamp(1.3 + dx * 0.16, -18, 18)
        });
      }
    };

    const handleUp = () => {
      setBookmarkPressed(false);
      setBookmarkDrag({ x: 0, y: 0, rot: 1.3 });
      setTimeout(() => {
        bookmarkMovedRef.current = false;
      }, 60);
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
    window.addEventListener("pointercancel", handleUp);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("pointercancel", handleUp);
    };
  }, [bookmarkPressed]);

  // Backend Schemes State
  const [dbSchemes, setDbSchemes] = useState([]);
  const [loadingSchemes, setLoadingSchemes] = useState(false);

  // Authentication State
  const [currentUser, setCurrentUser] = useState(() => getStoredUser());
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authTab, setAuthTab] = useState("login"); // 'login' | 'register'
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authFullName, setAuthFullName] = useState("");
  const [authRole, setAuthRole] = useState("user");
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");

  // Admin Dashboard State
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [adminStats, setAdminStats] = useState(null);
  const [isSubmittingScheme, setIsSubmittingScheme] = useState(false);
  const [editingSchemeId, setEditingSchemeId] = useState(null);
  const [newScheme, setNewScheme] = useState({
    name: "",
    categoryName: "Agriculture",
    shortDescription: "",
    detailedExplanation: "",
    benefits: "",
    workSector: "",
    incomeLimit: "",
    lockInPeriod: "No lock-in period",
    hiddenCharges: "₹0 hidden charges - Free government welfare scheme",
    officialPortalUrl: "https://"
  });

  const t = translations[lang] || translations.en;
  const currentSchemes = schemesData[lang] || schemesData.en;
  const currentInvest = investData[lang] || investData.en;
  const currentLessons = lessonsData[lang] || lessonsData.en;
  const currentQs = questionnaire[lang] || questionnaire.en;

  // Sync html lang attribute
  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("InvestMate_lang", lang);
  }, [lang]);

  // Global Escape key handler for modals & mobile drawer
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        if (selected) setSelected(null);
        if (authModalOpen) setAuthModalOpen(false);
        if (adminModalOpen) setAdminModalOpen(false);
        if (menu) setMenu(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected, authModalOpen, adminModalOpen, menu]);

  // Show Back-to-Top floating button on scroll (Desktop & Mobile)
  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Load and refresh schemes from MongoDB backend
  const fetchBackendSchemes = useCallback(async () => {
    setLoadingSchemes(true);
    try {
      const res = await api.schemes.getAll({
        category: cat !== "All" ? cat : undefined,
        search: query.trim() || undefined,
        limit: 50
      });
      if (res && res.success && Array.isArray(res.data)) {
        setDbSchemes(res.data);
      }
    } catch {
      // Backend gracefully falls back to local curated data if unavailable
    } finally {
      setLoadingSchemes(false);
    }
  }, [cat, query]);

  useEffect(() => {
    fetchBackendSchemes();
  }, [fetchBackendSchemes]);

  // Load user profile on startup if token exists
  useEffect(() => {
    if (getStoredToken()) {
      api.auth
        .getProfile()
        .then((res) => {
          if (res?.success && res.data) {
            setCurrentUser(res.data);
            setStoredAuth(res.data, getStoredToken());
          }
        })
        .catch(() => {
          clearStoredAuth();
          setCurrentUser(null);
        });
    }
  }, []);

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  }

  function toggleLang() {
    const nextLang = lang === "en" ? "hi" : "en";
    setLang(nextLang);
    showToast(nextLang === "hi" ? "भाषा बदलकर हिन्दी कर दी गई है" : "Language switched to English");
  }

  function speak(x) {
    if ("speechSynthesis" in window) {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(x);
      u.lang = lang === "hi" ? "hi-IN" : "en-IN";
      speechSynthesis.speak(u);
    } else {
      showToast(t.nav.voiceUnavailable);
    }
  }

  const categoryKeys = [
    "All",
    "Farmer",
    "Health",
    "Housing",
    "Pension",
    "Social Welfare",
    "Education",
    "Employment"
  ];

  // Merge backend MongoDB schemes with the original curated frontend schemes, localized by current `lang`
  const displaySchemes = React.useMemo(() => {
    if (dbSchemes.length > 0) {
      return dbSchemes.map((s) => {
        const hi = lang === "hi" ? s.translations?.hi : null;
        return {
          _id: s._id,
          id: s.slug || s._id,
          t: hi?.name || s.name,
          c: s.categoryName || "General",
          cLabel: hi?.categoryName || s.categoryName,
          d: hi?.shortDescription || s.shortDescription,
          detailedExplanation: hi?.detailedExplanation || s.detailedExplanation,
          tone: categoryToneMap[s.categoryName] || "green",
          info:
            hi?.benefits && hi.benefits.length > 0
              ? hi.benefits
              : s.benefits && s.benefits.length > 0
                ? s.benefits
                : hi?.eligibilityCriteria?.rules || s.eligibilityCriteria?.rules || [],
          eligibilityCriteria: {
            ...(s.eligibilityCriteria || {}),
            ...(hi?.eligibilityCriteria || {})
          },
          applicationProcedure: {
            ...(s.applicationProcedure || {}),
            ...(hi?.applicationProcedure || {})
          },
          finePrint: {
            ...(s.finePrint || {}),
            ...(hi?.finePrint || {})
          },
          requiredDocuments:
            hi?.documents && hi.documents.length > 0
              ? hi.documents.map((doc) => doc.name)
              : s.requiredDocuments || [],
          officialPortalUrl: s.officialPortalUrl,
          translations: s.translations || {},
          isVerified: s.isVerified !== false,
          raw: s
        };
      });
    }

    // Curated local fallback
    return currentSchemes.filter((s) => {
      const matchCat = cat === "All" || s.c === cat;
      const searchTerms = `${s.t} ${s.c} ${s.cLabel || ""} ${s.d}`.toLowerCase();
      const matchQuery = searchTerms.includes(query.toLowerCase());
      return matchCat && matchQuery;
    });
  }, [dbSchemes, currentSchemes, cat, query, lang]);

  // Select a scheme and load Fine-Print + Document Checklist from backend
  async function handleSelectScheme(scheme) {
    setSelected(scheme);
    setSelectedDetails(null);
    setChecklist([]);
    setLoadingDetails(true);

    const schemeId = scheme._id || scheme.id;

    // Load locally saved checkbox completions for this scheme
    const saved = localStorage.getItem(`investmate_checklist_${schemeId}`);
    if (saved) {
      try {
        setCompletedDocs(JSON.parse(saved));
      } catch {
        setCompletedDocs({});
      }
    } else {
      setCompletedDocs({});
    }

    try {
      if (scheme._id) {
        // Fetch detailed verified scheme record
        const res = await api.schemes.getById(scheme._id);
        if (res?.success && res.data) {
          setSelectedDetails(res.data);
        }

        // Fetch document checklist
        const docRes = await api.documents.getChecklist(scheme._id);
        if (docRes?.success && docRes.data?.documents) {
          setChecklist(docRes.data.documents);
        }
      }
    } catch {
      // Keep selected state with initial scheme values
    } finally {
      setLoadingDetails(false);
    }
  }

  // Toggle document checklist completion (saved client-side in localStorage)
  function toggleDocumentCheck(docId) {
    if (!selected) return;
    const schemeId = selected._id || selected.id;
    const updated = {
      ...completedDocs,
      [docId]: !completedDocs[docId]
    };
    setCompletedDocs(updated);
    localStorage.setItem(`investmate_checklist_${schemeId}`, JSON.stringify(updated));
  }

  // Handle User Login
  async function handleLogin(e) {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError("");
    try {
      const res = await api.auth.login(authEmail, authPassword);
      if (res?.success && res.data?.user) {
        setStoredAuth(res.data.user, res.data.token);
        setCurrentUser(res.data.user);
        setAuthModalOpen(false);
        showToast(`${t.auth.loginSuccess} (${res.data.user.fullName})`);
        setAuthEmail("");
        setAuthPassword("");
      }
    } catch (err) {
      setAuthError(err.message || "Login failed. Please check credentials.");
    } finally {
      setAuthLoading(false);
    }
  }

  // Handle User Registration
  async function handleRegister(e) {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError("");
    try {
      const payload = {
        fullName: authFullName,
        email: authEmail,
        password: authPassword,
        preferredLanguage: lang,
        role: authRole
      };
      const res = await api.auth.register(payload);
      if (res?.success && res.data?.user) {
        setStoredAuth(res.data.user, res.data.token);
        setCurrentUser(res.data.user);
        setAuthModalOpen(false);
        showToast(`${t.auth.registerSuccess} (${res.data.user.fullName})`);
        setAuthEmail("");
        setAuthPassword("");
        setAuthFullName("");
      }
    } catch (err) {
      setAuthError(err.message || "Registration failed. Please try again.");
    } finally {
      setAuthLoading(false);
    }
  }

  // Handle Sign Out
  function handleLogout() {
    api.auth.logout();
    setCurrentUser(null);
    clearStoredAuth();
    setAdminModalOpen(false);
    showToast(t.auth.logoutSuccess);
  }

  // Fill Demo Credentials for Quick Testing
  function fillDemoCitizen() {
    setAuthEmail("citizen@investmate.gov.in");
    setAuthPassword("Citizen@Secure123");
    setAuthError("");
  }

  function fillDemoAdmin() {
    setAuthEmail("admin@investmate.gov.in");
    setAuthPassword("Admin@Secure123");
    setAuthError("");
  }

  function resetSchemeForm() {
    setEditingSchemeId(null);
    setNewScheme({
      name: "",
      categoryName: "Agriculture",
      shortDescription: "",
      detailedExplanation: "",
      benefits: "",
      workSector: "",
      incomeLimit: "",
      lockInPeriod: "No lock-in period",
      hiddenCharges: "₹0 hidden charges - Free government welfare scheme",
      officialPortalUrl: "https://"
    });
  }

  // Open Admin Dashboard & Fetch Stats
  async function handleOpenAdmin() {
    resetSchemeForm();
    setAdminModalOpen(true);
    try {
      const statsRes = await api.admin.getStats();
      if (statsRes?.success) {
        setAdminStats(statsRes.data);
      }
    } catch (err) {
      console.error("Admin stats error:", err);
    }
  }

  // Admin: Open Edit Modal pre-filled with existing scheme
  async function handleStartEditScheme(schemeCard, e) {
    if (e) e.stopPropagation();
    const raw = schemeCard.raw || schemeCard;
    setEditingSchemeId(raw._id);
    setNewScheme({
      name: raw.name || schemeCard.t || "",
      categoryName: raw.categoryName || schemeCard.c || "Agriculture",
      shortDescription: raw.shortDescription || schemeCard.d || "",
      detailedExplanation: raw.detailedExplanation || raw.shortDescription || schemeCard.d || "",
      benefits: (raw.benefits || schemeCard.info || []).join("\n"),
      workSector: raw.eligibilityCriteria?.workSector || "",
      incomeLimit: raw.eligibilityCriteria?.incomeLimit || "",
      lockInPeriod: raw.finePrint?.lockInPeriod || "No lock-in period",
      hiddenCharges: raw.finePrint?.hiddenCharges || "₹0 hidden charges - Free government welfare scheme",
      officialPortalUrl: raw.officialPortalUrl || schemeCard.officialPortalUrl || "https://"
    });
    setAdminModalOpen(true);
    try {
      const statsRes = await api.admin.getStats();
      if (statsRes?.success) setAdminStats(statsRes.data);
    } catch {
      // ignore stats error while opening edit modal
    }
  }

  // Admin: Create or Update Scheme
  async function handleSaveScheme(e) {
    e.preventDefault();
    setIsSubmittingScheme(true);
    try {
      const benefitsArr = newScheme.benefits
        .split("\n")
        .map((b) => b.trim())
        .filter(Boolean);

      const payload = {
        name: newScheme.name,
        categoryName: newScheme.categoryName,
        shortDescription: newScheme.shortDescription,
        detailedExplanation: newScheme.detailedExplanation || newScheme.shortDescription,
        benefits: benefitsArr.length > 0 ? benefitsArr : ["Financial assistance under official guidelines"],
        requiredDocuments: ["Aadhaar Card", "Bank Passbook"],
        officialPortalUrl: newScheme.officialPortalUrl || "https://india.gov.in",
        eligibilityCriteria: {
          eligiblePersons: newScheme.shortDescription,
          workSector: newScheme.workSector || "All eligible Indian citizens",
          incomeLimit: newScheme.incomeLimit || "As per official scheme guidelines",
          rules: ["Resident Indian citizen meeting scheme criteria"]
        },
        applicationProcedure: {
          mode: "Both",
          steps: ["Visit official portal or CSC", "Submit required documents"]
        },
        finePrint: {
          lockInPeriod: newScheme.lockInPeriod || "No lock-in period",
          exitPenalties: "No exit penalties",
          hiddenCharges: newScheme.hiddenCharges || "₹0 hidden charges - Free government welfare scheme",
          withdrawalConditions: "Direct Benefit Transfer (DBT) directly into bank account",
          expectedReturns: "Welfare grant / Subsidy",
          importantWarnings: [
            "Never pay money to unauthorized agents or middlemen. Application is free at official CSCs."
          ]
        }
      };

      const res = editingSchemeId
        ? await api.schemes.update(editingSchemeId, payload)
        : await api.schemes.create(payload);

      if (res?.success) {
        showToast(editingSchemeId ? t.admin.updateSuccess : t.admin.addSuccess);
        resetSchemeForm();
        if (editingSchemeId) setAdminModalOpen(false);
        fetchBackendSchemes();
        const updatedStats = await api.admin.getStats();
        if (updatedStats?.success) setAdminStats(updatedStats.data);
      }
    } catch (err) {
      showToast(err.message || "Failed to save scheme");
    } finally {
      setIsSubmittingScheme(false);
    }
  }

  // Admin: Delete Scheme
  async function handleDeleteScheme(schemeId, e) {
    if (e) e.stopPropagation();
    if (!window.confirm(t.admin.confirmDelete)) return;
    try {
      await api.schemes.delete(schemeId);
      showToast(t.admin.deleteSuccess);
      if (selected && selected._id === schemeId) {
        setSelected(null);
      }
      fetchBackendSchemes();
      const updatedStats = await api.admin.getStats();
      if (updatedStats?.success) setAdminStats(updatedStats.data);
    } catch (err) {
      showToast(err.message || "Failed to delete scheme");
    }
  }

  function startFinder() {
    setScreen("finder");
    setStep(0);
    setAnswers({});
    setFinderMatchedSchemes([]);
    window.scrollTo(0, 0);
  }

  function handleAnswer(val) {
    const nextAnswers = { ...answers, [currentQs[step].id]: val };
    setAnswers(nextAnswers);
    if (step < currentQs.length - 1) {
      setStep(step + 1);
    } else {
      setScreen("result");
      // Query backend schemes/search API to enrich questionnaire recommendations
      const searchParams = {};
      if (nextAnswers.profile === "farmer") searchParams.occupation = "Farmer";
      else if (nextAnswers.profile === "worker") searchParams.occupation = "Worker";
      if (nextAnswers.need === "health") searchParams.category = "Health";
      else if (nextAnswers.need === "edu_emp") searchParams.q = "education";
      api.schemes
        .search({ ...searchParams, limit: 4 })
        .then((res) => {
          if (res?.success && Array.isArray(res.data)) {
            setFinderMatchedSchemes(res.data);
          }
        })
        .catch(() => {});
    }
  }

  function findSchemeByKey(slugPart) {
    return (
      displaySchemes.find((s) => `${s.id} ${s.t}`.toLowerCase().includes(slugPart)) ||
      finderMatchedSchemes.find((s) => `${s.slug} ${s.name}`.toLowerCase().includes(slugPart))
    );
  }

  function getRecommendationCards() {
    const a = answers;
    const rMap = recommendationMap[lang];
    const investNames = currentInvest.map(([n]) => n); // [Savings Account, FD, PPF, SIP, Index Funds, Stocks]
    const cards = [];

    const makeSchemeCard = (label, slugPart) => ({
      label,
      onClick: () => {
        const match = findSchemeByKey(slugPart);
        if (match) {
          handleSelectScheme(match.raw ? match : { ...match, t: match.name, d: match.shortDescription, c: match.categoryName, info: match.benefits || [] });
        } else {
          setScreen("home");
          setTimeout(() => document.getElementById("schemes")?.scrollIntoView({ behavior: "smooth" }), 80);
        }
      }
    });

    const makeInvestCard = (label, investIdx) => ({
      label,
      onClick: () => setSelectedInvest(investNames[investIdx])
    });

    if (a.need === "health") {
      cards.push(makeSchemeCard(rMap.ayushman, "ayushman"));
      cards.push({
        label: rMap.health_insurance,
        onClick: () => setHealthModalOpen(true)
      });
      cards.push(makeInvestCard(rMap.emergency_fund, 0));
    } else if (a.need === "scheme" && a.profile === "farmer") {
      cards.push(makeSchemeCard(rMap.pm_kisan, "kisan"));
      cards.push(makeSchemeCard(rMap.farmer_schemes, "shram"));
      cards.push(makeInvestCard(rMap.savings_account, 0));
    } else if (a.need === "edu_emp") {
      cards.push(makeSchemeCard(rMap.education_support, "sukanya"));
      cards.push(makeSchemeCard(rMap.employment_support, "mgnrega"));
      cards.push(makeInvestCard(rMap.savings_account, 0));
    } else if (a.money === "invest_long") {
      cards.push(makeInvestCard(rMap.ppf, 2));
      cards.push(makeInvestCard(rMap.index_funds, 4));
      cards.push(makeInvestCard(rMap.sip, 3));
    } else {
      cards.push(makeInvestCard(rMap.emergency_fund, 0));
      cards.push(makeInvestCard(rMap.fd, 1));
      cards.push(makeSchemeCard(rMap.govt_schemes, "kisan"));
    }

    // Add live backend search matches if not already represented
    finderMatchedSchemes.slice(0, 1).forEach((s) => {
      const locName = lang === "hi" && s.translations?.hi?.name ? s.translations.hi.name : s.name;
      if (!cards.some((c) => c.label.toLowerCase().includes(s.name.split(" ")[0].toLowerCase()))) {
        cards.push(makeSchemeCard(locName, s.slug));
      }
    });

    return cards;
  }

  // Compute localized scheme data for the active modal (responds instantly when user toggles EN <-> HI)
  const activeModalScheme = React.useMemo(() => {
    if (!selected) return null;
    const base = selectedDetails || selected.raw || selected;
    const isBackendRecord = !!(base.name || base.translations);

    if (!isBackendRecord) {
      // If using local curated fallback scheme, find matching language version by id
      const langCard = (schemesData[lang] || schemesData.en).find((x) => x.id === selected.id) || selected;
      return {
        ...langCard,
        eligibilityCriteria: langCard.eligibilityCriteria || {},
        applicationProcedure: langCard.applicationProcedure || {},
        finePrint: langCard.finePrint || {}
      };
    }

    const hi = lang === "hi" ? base.translations?.hi : null;
    return {
      _id: base._id || selected._id,
      id: base.slug || selected.id,
      t: hi?.name || base.name || selected.t,
      c: base.categoryName || selected.c,
      cLabel: hi?.categoryName || base.categoryName || selected.cLabel,
      d: hi?.shortDescription || base.shortDescription || selected.d,
      detailedExplanation: hi?.detailedExplanation || base.detailedExplanation || "",
      tone: categoryToneMap[base.categoryName] || selected.tone || "green",
      info:
        hi?.benefits && hi.benefits.length > 0
          ? hi.benefits
          : base.benefits && base.benefits.length > 0
            ? base.benefits
            : selected.info || [],
      eligibilityCriteria: {
        ...(base.eligibilityCriteria || {}),
        ...(hi?.eligibilityCriteria || {})
      },
      applicationProcedure: {
        ...(base.applicationProcedure || {}),
        ...(hi?.applicationProcedure || {})
      },
      finePrint: {
        ...(base.finePrint || {}),
        ...(hi?.finePrint || {})
      },
      requiredDocuments:
        hi?.documents && hi.documents.length > 0
          ? hi.documents.map((doc) => doc.name)
          : base.requiredDocuments || selected.requiredDocuments || [],
      officialPortalUrl: base.officialPortalUrl || selected.officialPortalUrl,
      isVerified: base.isVerified !== false
    };
  }, [selected, selectedDetails, lang]);

  // Determine Fine-Print, Eligibility, and Application disclosures for the active scheme
  const finePrint = activeModalScheme?.finePrint || {};
  const eligibility = activeModalScheme?.eligibilityCriteria || {};
  const appProc = activeModalScheme?.applicationProcedure || {};

  const lockIn = finePrint.lockInPeriod || (lang === "hi" ? "कोई लॉक-इन अवधि नहीं" : "No lock-in period");
  const exitPenalties = finePrint.exitPenalties || (lang === "hi" ? "कोई निकासी जुर्माना नहीं" : "No exit penalties");
  const hiddenCharges =
    finePrint.hiddenCharges ||
    (lang === "hi" ? "₹0 छुपा हुआ शुल्क — 100% निःशुल्क सरकारी योजना" : "₹0 hidden charges - 100% free government welfare scheme");
  const withdrawal =
    finePrint.withdrawalConditions ||
    (lang === "hi" ? "DBT द्वारा सीधे लाभार्थी के बैंक खाते में जमा" : "Direct Benefit Transfer (DBT) directly into bank account");
  const expectedReturns =
    finePrint.expectedReturns || (lang === "hi" ? "जानकारी सत्यापित नहीं" : "Information not verified");
  const warnings =
    finePrint.importantWarnings && finePrint.importantWarnings.length > 0
      ? finePrint.importantWarnings[0]
      : lang === "hi"
        ? "किसी भी अनधिकृत एजेंट या बिचौलिये को पैसे न दें। आवेदन सरकारी पोर्टल / CSC पर निःशुल्क है।"
        : "Never pay money to unauthorized agents or middlemen. Application is free at official CSCs / government portals.";

  const ageDisplay = React.useMemo(() => {
    if (eligibility.ageRange) return eligibility.ageRange;
    const min = eligibility.minAge;
    const max = eligibility.maxAge;
    if (min !== null && min !== undefined && max !== null && max !== undefined) {
      return lang === "hi" ? `${min} से ${max} वर्ष` : `${min} to ${max} years`;
    }
    if (min !== null && min !== undefined) {
      return lang === "hi" ? `न्यूनतम ${min} वर्ष` : `Minimum ${min} years`;
    }
    if (max !== null && max !== undefined) {
      return lang === "hi" ? `अधिकतम ${max} वर्ष` : `Up to ${max} years`;
    }
    return lang === "hi" ? "सभी आयु वर्ग पात्र" : "All age groups eligible";
  }, [eligibility, lang]);

  // Combine checklist documents with Hindi translation support
  const activeChecklistDocs = React.useMemo(() => {
    if (checklist.length > 0) {
      return checklist.map((doc) => {
        if (lang === "hi" && doc.hi) {
          return {
            ...doc,
            name: doc.hi.name || doc.name,
            purpose: doc.hi.purpose || doc.purpose,
            preparationInstructions: doc.hi.preparationInstructions || doc.preparationInstructions,
            whereToObtain: doc.hi.whereToObtain || doc.whereToObtain
          };
        }
        return doc;
      });
    }

    const fallbackList =
      activeModalScheme?.requiredDocuments && activeModalScheme.requiredDocuments.length > 0
        ? activeModalScheme.requiredDocuments
        : lang === "hi"
          ? ["आधार कार्ड", "बैंक पासबुक (आधार से जुड़ा)", "पासपोर्ट साइज़ फोटो", "आय / पात्रता प्रमाण पत्र"]
          : ["Aadhaar Card", "Bank Passbook (Aadhaar linked)", "Passport Size Photograph", "Income / Eligibility Certificate"];

    return fallbackList.map((name, i) => ({
      docId: `doc_${i}`,
      name,
      purpose: lang === "hi" ? "पहचान और बैंक खाता सत्यापन" : "Identity and direct benefit transfer verification",
      preparationInstructions:
        lang === "hi" ? "मूल दस्तावेज़ और 2 स्व-सत्यापित फोटोकॉपी साथ रखें" : "Carry original and 2 self-attested photocopies",
      isMandatory: true,
      whereToObtain:
        lang === "hi" ? "नजदीकी पंचायत / तहसील / बैंक / CSC सेवा केंद्र" : "Nearest Panchayat / Tehsil / Bank / CSC Seva Kendra"
    }));
  }, [checklist, activeModalScheme, lang]);

  return (
    <div>
      {/* Navigation Bar */}
      <header className="nav">
        <a className="brand" href="#home" onClick={() => setScreen("home")}>
          <span className="mark">IM</span>
          <b>
            {t.nav.brand}
            <small>{t.nav.tagline}</small>
          </b>
        </a>

        <nav className={menu ? "links open" : "links"}>
          {[
            ["home", t.nav.home],
            ["schemes", t.nav.schemes],
            ["health", t.nav.health],
            ["invest", t.nav.invest],
            ["learn", t.nav.learn]
          ].map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>
              {label}
            </a>
          ))}

          {/* Mobile Menu Account & Admin Actions */}
          <div className="mobile-nav-auth">
            {currentUser ? (
              <>
                {currentUser.role === "admin" && (
                  <button
                    type="button"
                    className="mobile-auth-btn admin"
                    onClick={() => {
                      setMenu(false);
                      handleOpenAdmin();
                    }}
                  >
                    <Lock size={15} />
                    <span>{t.admin.dashboard}</span>
                  </button>
                )}
                <button
                  type="button"
                  className="mobile-auth-btn"
                  onClick={() => {
                    setMenu(false);
                    setAuthModalOpen(true);
                  }}
                >
                  <User size={15} />
                  <span>{currentUser.fullName}</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                className="mobile-auth-btn"
                onClick={() => {
                  setMenu(false);
                  setAuthTab("login");
                  setAuthModalOpen(true);
                }}
              >
                <LogIn size={15} />
                <span>{t.auth.signIn}</span>
              </button>
            )}
          </div>
        </nav>

        <div className="actions">
          {/* Text to Speech Button */}
          <button
            onClick={() => speak(t.nav.speechWelcome)}
            title={lang === "hi" ? "बोलकर सुनें" : "Listen to introduction"}
            aria-label="Listen"
          >
            <Volume2 size={17} />
          </button>

          {/* Bilingual English / Hindi Toggle */}
          <button
            className="lang-toggle"
            onClick={toggleLang}
            title={lang === "en" ? "हिन्दी में बदलें (Switch to Hindi)" : "Switch to English"}
          >
            <Languages size={17} />
            <span>{t.nav.langSwitchLabel}</span>
            <span className="lang-badge">{t.nav.currentLangTag}</span>
          </button>

          {/* User Account / Auth Button (Desktop) */}
          {currentUser ? (
            <div className="desktop-only-auth" style={{ display: "flex", gap: "6px", alignItems: "center" }}>
              {currentUser.role === "admin" && (
                <button
                  className="lang-toggle"
                  style={{ background: "#eee7f7", color: "#735496", borderColor: "#cfbfe6" }}
                  onClick={handleOpenAdmin}
                  title="Open Admin Dashboard"
                >
                  <Lock size={15} />
                  <span>Admin</span>
                </button>
              )}
              <button
                onClick={() => setAuthModalOpen(true)}
                title={`${t.auth.signedInAs} ${currentUser.fullName}`}
                style={{ fontWeight: 600 }}
              >
                <User size={16} />
                <span style={{ maxWidth: "100px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {currentUser.fullName.split(" ")[0]}
                </span>
              </button>
            </div>
          ) : (
            <button
              className="desktop-only-auth"
              onClick={() => {
                setAuthTab("login");
                setAuthModalOpen(true);
              }}
              title={t.auth.signIn}
            >
              <LogIn size={16} />
              <span>{t.auth.signIn}</span>
            </button>
          )}

          {/* Mobile Menu Hamburger */}
          <button className="mobile" onClick={() => setMenu(!menu)} aria-label="Toggle Menu">
            <Menu />
          </button>
        </div>
      </header>

      {/* Main Home Screen */}
      {screen === "home" && (
        <>
          {/* Hero Section */}
          <section className="hero" id="home">
            <div>
              <span className="eyebrow">
                <ShieldCheck /> {t.hero.eyebrow}
              </span>
              <h1>
                {t.hero.title}
                <em>{t.hero.titleHighlight}</em>
              </h1>
              <p>{t.hero.desc}</p>
              <div className="buttons">
                <button className="primary" onClick={startFinder}>
                  {t.hero.btnFind} <ArrowRight />
                </button>
                <a className="secondary" href="#schemes">
                  {t.hero.btnSchemes}
                </a>
              </div>
              <div className="trust">
                {t.hero.trust.map((item, i) => (
                  <span key={i}>✓ {item}</span>
                ))}
              </div>
            </div>

            <div className="visual">
              <div className="circle"></div>
              <div className="bookmark-stage">
                <div
                  className={`guide bookmark-card ${bookmarkPressed ? "dragging" : ""}`}
                  style={{
                    transform: `translate3d(${bookmarkDrag.x}px, ${bookmarkDrag.y}px, 0) rotate(${bookmarkDrag.rot}deg)`
                  }}
                  onPointerDown={(e) => {
                    if (e.button !== 0 && e.pointerType === "mouse") return;
                    bookmarkStartRef.current = { x: e.clientX, y: e.clientY };
                    bookmarkMovedRef.current = false;
                    setBookmarkPressed(true);
                  }}
                  onClickCapture={(e) => {
                    if (bookmarkMovedRef.current) {
                      e.preventDefault();
                      e.stopPropagation();
                    }
                  }}
                >
                  <div className="bookmark-hanger" aria-hidden="true">
                    <span className="bookmark-ribbon" />
                    <span className="bookmark-pin" />
                  </div>
                  <small>{t.hero.guideReady}</small>
                  <h3>{t.hero.guidePrompt}</h3>
                  {[
                    [Landmark, t.hero.guideGovt, "schemes"],
                    [HeartPulse, t.hero.guideHealth, "health"],
                    [WalletCards, t.hero.guideSaving, "invest"]
                  ].map(([Icon, title, targetId]) => (
                    <button
                      key={targetId}
                      onClick={() =>
                        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" })
                      }
                    >
                      <Icon />
                      {title}
                      <ChevronRight />
                    </button>
                  ))}
                  <button onClick={startFinder}>
                    <Search />
                    {t.hero.guideHelp}
                    <ChevronRight />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Quick Info Bar */}
          <section className="quick">
            {t.quick.map((item, idx) => {
              const icons = [Landmark, HeartPulse, WalletCards];
              const Icon = icons[idx];
              return (
                <div key={idx}>
                  <Icon />
                  <b>{item.title}</b>
                  <span>{item.desc}</span>
                </div>
              );
            })}
          </section>

          {/* Schemes Section */}
          <section className="section" id="schemes">
            <div className="head">
              <div>
                <span className="eyebrow-text">{t.schemesSection.eyebrow}</span>
                <h2>{t.schemesSection.title}</h2>
              </div>
              <p>{t.schemesSection.desc}</p>
            </div>

            <div className="toolbar">
              <div className="search">
                <Search />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.schemesSection.searchPlaceholder}
                />
              </div>
              <div className="chips">
                {categoryKeys.map((k) => (
                  <button
                    className={cat === k ? "active" : ""}
                    onClick={() => setCat(k)}
                    key={k}
                  >
                    {t.schemesSection.categories[k] || k}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid">
              {(cat === "All" && !query.trim() && !showAllSchemes
                ? displaySchemes.slice(0, 6)
                : displaySchemes
              ).map((s) => {
                const IconComponent = iconMap[s.id] || iconMap[s.c] || Wheat;
                return (
                  <article className="card" key={s._id || s.id}>
                    <div className={"scheme " + s.tone}>
                      <IconComponent />
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span className="tag">{s.cLabel || s.c}</span>
                      {s.isVerified && (
                        <span style={{ fontSize: "10px", color: "var(--green)", fontWeight: 700 }}>
                          {t.modal.verifiedBadge}
                        </span>
                      )}
                    </div>
                    <h3>{s.t}</h3>
                    <p>{s.d}</p>
                    <div className="card-footer-actions">
                      <button onClick={() => handleSelectScheme(s)}>
                        {t.schemesSection.btnUnderstand} <ArrowRight />
                      </button>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        {s.officialPortalUrl && (
                          <a
                            href={s.officialPortalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="card-apply-link"
                          >
                            <span>{t.schemesSection.btnApply}</span>
                            <ExternalLink size={12} />
                          </a>
                        )}
                        {currentUser?.role === "admin" && s._id && (
                          <>
                            <button
                              className="edit-btn"
                              onClick={(e) => handleStartEditScheme(s, e)}
                              title={t.admin.editScheme}
                            >
                              <Pencil size={12} />
                            </button>
                            <button
                              className="danger-btn"
                              onClick={(e) => handleDeleteScheme(s._id, e)}
                              title={t.admin.deleteScheme}
                            >
                              <Trash2 size={13} />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {cat === "All" && !query.trim() && displaySchemes.length > 6 && (
              <div className="schemes-toggle-row">
                <button
                  type="button"
                  className="secondary"
                  onClick={() => setShowAllSchemes((prev) => !prev)}
                >
                  {showAllSchemes
                    ? t.schemesSection.showFewerBtn
                    : `${t.schemesSection.showAllPrefix} ${displaySchemes.length} ${t.schemesSection.schemesSuffix}`}
                </button>
              </div>
            )}

            {!loadingSchemes && displaySchemes.length === 0 && (
              <div className="empty-state-card">
                <Search size={28} style={{ color: "var(--green)" }} />
                <h3>{t.schemesSection.emptyTitle}</h3>
                <p>{t.schemesSection.emptyDesc}</p>
                <div className="empty-state-actions">
                  <button
                    type="button"
                    className="secondary"
                    onClick={() => {
                      setQuery("");
                      setCat("All");
                    }}
                  >
                    {t.schemesSection.clearFiltersBtn}
                  </button>
                  <button
                    type="button"
                    className="primary"
                    onClick={() => setChatOpen(true)}
                  >
                    <MessageCircle size={16} />
                    <span>{t.schemesSection.askSahayakBtn}</span>
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* Banner */}
          <section className="banner">
            <div>
              <span className="eyebrow-text">{t.banner.eyebrow}</span>
              <h2>{t.banner.title}</h2>
              <p>{t.banner.desc}</p>
            </div>
            <button className="primary light" onClick={startFinder}>
              {t.banner.btn} <ArrowRight />
            </button>
          </section>

          {/* Health Section */}
          <section className="section" id="health">
            <div className="head">
              <div>
                <span className="eyebrow-text">{t.healthSection.eyebrow}</span>
                <h2>{t.healthSection.title}</h2>
              </div>
              <p>{t.healthSection.desc}</p>
            </div>

            <div className="health">
              <div>
                <HeartPulse className="healthicon" />
                <h3>{t.healthSection.cardTitle}</h3>
                <p>{t.healthSection.cardDesc}</p>
                <div className="checks">
                  {t.healthSection.checks.map((chk, i) => (
                    <span key={i}>✓ {chk}</span>
                  ))}
                </div>
              </div>

              <div className="health-side">
                <div>
                  <b>{t.healthSection.govtTitle}</b>
                  <p>{t.healthSection.govtDesc}</p>
                  <div className="health-side-actions">
                    <button
                      onClick={() =>
                        handleSelectScheme(
                          displaySchemes.find(
                            (s) =>
                              (s.id || "").includes("ayushman") ||
                              (s.t || "").toLowerCase().includes("ayushman")
                          ) || currentSchemes[2]
                        )
                      }
                    >
                      {t.healthSection.govtBtn}
                    </button>
                    <a
                      href="https://beneficiary.nha.gov.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-apply-link"
                    >
                      <span>{lang === "hi" ? "पात्रता जांचें" : "Check PM-JAY"}</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>

                <div>
                  <b>{t.healthSection.pvtTitle}</b>
                  <p>{t.healthSection.pvtDesc}</p>
                  <div className="health-side-actions">
                    <button onClick={() => setHealthModalOpen(true)}>
                      {lang === "hi" ? "खरीदने की प्रक्रिया व लिंक →" : "Buying guide & links →"}
                    </button>
                    <button onClick={() => speak(t.healthSection.pvtSpeech)}>
                      {t.healthSection.pvtBtn}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <HealthInsuranceExtras
              lang={lang}
              onOpenBuyingGuide={() => setHealthModalOpen(true)}
              onSpeak={speak}
            />
          </section>

          {/* Investment Section */}
          <section className="section cream" id="invest">
            <div className="head">
              <div>
                <span className="eyebrow-text">{t.investSection.eyebrow}</span>
                <h2>{t.investSection.title}</h2>
              </div>
              <p>{t.investSection.desc}</p>
            </div>

            <div className="grid">
              {currentInvest.map(([name, risk, sym, desc]) => (
                <article className="card invest" key={name}>
                  <div className="symbol">{sym}</div>
                  <span className="tag">
                    {t.investSection.riskPrefix}
                    {risk}
                  </span>
                  <h3>{name}</h3>
                  <p>{desc}</p>
                  <div className="card-footer-actions">
                    <button onClick={() => setSelectedInvest(name)}>
                      {t.investSection.btnBookGuide} <ArrowRight />
                    </button>
                    <button onClick={() => speak(`${name}. ${desc}`)}>
                      {t.investSection.btnExplain}
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <InvestmentExtras
              lang={lang}
              activeCalcTab={activeCalcTab}
              setActiveCalcTab={setActiveCalcTab}
            />
          </section>

          {/* Learn Section */}
          <section className="section" id="learn">
            <div className="center">
              <span className="eyebrow-text">{t.learnSection.eyebrow}</span>
              <h2>{t.learnSection.title}</h2>
              <p>{t.learnSection.desc}</p>
            </div>

            <div className="grid">
              {currentLessons.map(([question, answer, keyTip]) => (
                <article className="card lesson" key={question}>
                  <BookOpen />
                  <h3>{question}</h3>
                  <p className="lesson-answer">{answer}</p>
                  {keyTip && (
                    <div className="lesson-tip">
                      <b>{t.learnSection.keyTipLabel}:</b> {keyTip}
                    </div>
                  )}
                  <button onClick={() => speak(`${question}. ${answer}. ${keyTip || ""}`)}>
                    {t.learnSection.btnListen}
                  </button>
                </article>
              ))}
            </div>
          </section>

          {/* Documents Section */}
          <section className="docs">
            <div>
              <FileText />
              <span className="eyebrow-text">{t.docsSection.eyebrow}</span>
              <h2>{t.docsSection.title}</h2>
              <p>{t.docsSection.desc}</p>
            </div>
            <div>
              {t.docsSection.items.map((doc, i) => (
                <span key={i}>✓ {doc}</span>
              ))}
            </div>
          </section>
        </>
      )}

      {/* Interactive Questionnaire Screen */}
      {screen === "finder" && (
        <main className="finder">
          <button className="back" onClick={() => setScreen("home")}>
            {t.finder.back}
          </button>
          <div className="finderbox">
            <div className="progress">
              {currentQs.map((_, i) => (
                <i className={i <= step ? "done" : ""} key={i} />
              ))}
            </div>
            <span className="eyebrow-text">
              {t.finder.questionNum} {step + 1} {t.finder.of} {currentQs.length}
            </span>
            <h1>{currentQs[step].q}</h1>
            <p>{t.finder.hint}</p>
            <div className="answers">
              {currentQs[step].options.map((opt) => (
                <button onClick={() => handleAnswer(opt.value)} key={opt.value}>
                  {opt.label}
                  <ArrowRight />
                </button>
              ))}
            </div>
          </div>
        </main>
      )}

      {/* Questionnaire Results Screen */}
      {screen === "result" && (
        <main className="finder">
          <div className="result">
            <div className="resultmark">✓</div>
            <span className="eyebrow-text">{t.finder.resultEyebrow}</span>
            <h1>{t.finder.resultTitle}</h1>
            <p>{t.finder.resultDesc}</p>
            <div className="resultgrid">
              {getRecommendationCards().map((recItem, idx) => (
                <button
                  type="button"
                  className="result-card-btn"
                  onClick={recItem.onClick}
                  key={idx}
                >
                  <CheckCircle2 />
                  <span>{recItem.label}</span>
                  <small>{t.finder.clickToOpen}</small>
                </button>
              ))}
            </div>
            <button className="primary" onClick={() => setScreen("home")}>
              {t.finder.exploreBtn} <ArrowRight />
            </button>
            <button className="outline" onClick={startFinder}>
              {t.finder.answerAgain}
            </button>
          </div>
        </main>
      )}

      {/* Footer */}
      <footer>
        <div className="brand">
          <span className="mark">IM</span>
          <b>
            {t.nav.brand}
            <small>{t.nav.tagline}</small>
          </b>
        </div>
        <p>{t.footer.tagline}</p>
        <span>
          <AlertCircle /> {t.footer.disclaimer}
        </span>
      </footer>

      {/* ========================================================================= */}
      {/* Scheme Detail Modal (Fine-Print Transparency & Document Checklist) */}
      {/* ========================================================================= */}
      {selected && activeModalScheme && (
        <div className="modalback" onClick={() => setSelected(null)}>
          <div className="modal modal-wide" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setSelected(null)} aria-label="Close">
              <X />
            </button>

            <div className={"scheme " + activeModalScheme.tone}>
              {(() => {
                const IconComponent = iconMap[activeModalScheme.id] || iconMap[activeModalScheme.c] || Wheat;
                return <IconComponent />;
              })()}
            </div>

            <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "6px", flexWrap: "wrap" }}>
              <span className="tag">{activeModalScheme.cLabel || activeModalScheme.c}</span>
              {activeModalScheme.isVerified && (
                <span className="user-badge" style={{ background: "#e5f1e4", color: "var(--green)" }}>
                  {t.modal.officialBadge}
                </span>
              )}
            </div>

            <h2>{activeModalScheme.t}</h2>
            <p>{activeModalScheme.d}</p>

            {loadingDetails && (
              <div className="modal-loading-bar">
                <RefreshCw size={14} className="spin" />
                <span>{t.modal.loading}</span>
              </div>
            )}

            {activeModalScheme.detailedExplanation && (
              <div style={{ marginTop: "12px", fontSize: "13px", color: "var(--muted)", lineHeight: 1.6 }}>
                <b style={{ color: "var(--ink)", display: "block", marginBottom: "4px" }}>
                  {t.modal.detailedOverview}:
                </b>
                {activeModalScheme.detailedExplanation}
              </div>
            )}

            {/* Core Benefits */}
            <h4 style={{ marginTop: "20px", marginBottom: "10px" }}>{t.modal.whatToUnderstand}</h4>
            <ul>
              {(activeModalScheme.info || []).map((infoPoint, idx) => (
                <li key={idx}>
                  <CheckCircle2 />
                  {infoPoint}
                </li>
              ))}
            </ul>

            {/* Eligibility Criteria & Target Sector / Income Limit */}
            <div className="eligibility-box">
              <div className="eligibility-title">
                <Users size={16} />
                <span>{t.modal.eligibilityTitle}</span>
              </div>

              <div className="eligibility-grid">
                <div className="eligibility-item" style={{ gridColumn: "span 2" }}>
                  <div className="fineprint-label">{t.modal.whoCanApply}</div>
                  <div className="fineprint-val">
                    {eligibility.eligiblePersons || activeModalScheme.d}
                  </div>
                </div>

                <div className="eligibility-item">
                  <div className="fineprint-label">{t.modal.workSector}</div>
                  <div className="fineprint-val">
                    {eligibility.workSector ||
                      (eligibility.targetOccupations && eligibility.targetOccupations.length > 0
                        ? eligibility.targetOccupations.join(", ")
                        : lang === "hi"
                          ? "सभी वर्ग / क्षेत्र पात्र"
                          : "Open to all sectors")}
                  </div>
                </div>

                <div className="eligibility-item">
                  <div className="fineprint-label">{t.modal.incomeLimit}</div>
                  <div className="fineprint-val">
                    {eligibility.incomeLimit ||
                      (lang === "hi" ? "कोई विशेष आय सीमा नहीं" : "No specific income limit")}
                  </div>
                </div>

                <div className="eligibility-item">
                  <div className="fineprint-label">{t.modal.ageCriteria}</div>
                  <div className="fineprint-val">{ageDisplay}</div>
                </div>

                <div className="eligibility-item">
                  <div className="fineprint-label">{t.modal.genderResidence}</div>
                  <div className="fineprint-val">
                    {[eligibility.gender, eligibility.residence].filter(Boolean).join(" · ") ||
                      (lang === "hi" ? "सभी भारतीय नागरिक" : "All Indian Citizens")}
                  </div>
                </div>
              </div>

              {eligibility.rules && eligibility.rules.length > 0 && (
                <div className="eligibility-rules">
                  <div className="fineprint-label" style={{ marginBottom: "6px" }}>
                    {t.modal.eligibilityRules}
                  </div>
                  <ul>
                    {eligibility.rules.map((rule, idx) => (
                      <li key={idx}>
                        <CheckCircle2 />
                        {rule}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Fine-Print Transparency Module */}
            <div className="fineprint-box">
              <div className="fineprint-title">
                <ShieldCheck size={16} />
                <span>{t.modal.finePrintTitle}</span>
              </div>

              <div className="fineprint-grid">
                <div className="fineprint-item">
                  <div className="fineprint-label">{t.modal.lockIn}</div>
                  <div className="fineprint-val">{lockIn}</div>
                </div>

                <div className="fineprint-item">
                  <div className="fineprint-label">{t.modal.exitPenalties}</div>
                  <div className="fineprint-val">{exitPenalties}</div>
                </div>

                <div className="fineprint-item">
                  <div className="fineprint-label">{t.modal.hiddenCharges}</div>
                  <div className="fineprint-val">{hiddenCharges}</div>
                </div>

                <div className="fineprint-item">
                  <div className="fineprint-label">{t.modal.withdrawal}</div>
                  <div className="fineprint-val">{withdrawal}</div>
                </div>

                <div className="fineprint-item" style={{ gridColumn: "span 2" }}>
                  <div className="fineprint-label">{t.modal.expectedReturns}</div>
                  <div className="fineprint-val">{expectedReturns}</div>
                </div>
              </div>

              {/* Anti-Middleman Warning */}
              <div className="warning-banner">
                <ShieldAlert size={18} style={{ flexShrink: 0, marginTop: "2px" }} />
                <div>
                  <b>{t.modal.warnings}:</b> {warnings}
                </div>
              </div>
            </div>

            {/* Application Procedure Summary */}
            {(appProc.whereToApply || (appProc.steps && appProc.steps.length > 0)) && (
              <div className="apply-box">
                <div className="fineprint-title" style={{ marginBottom: "8px" }}>
                  <Landmark size={15} />
                  <span>{t.modal.howToApplyTitle}</span>
                </div>
                {appProc.whereToApply && (
                  <p style={{ margin: "0 0 6px 0", fontSize: "12px" }}>
                    <b style={{ color: "var(--ink)" }}>{t.modal.whereToApply}:</b> {appProc.whereToApply}
                  </p>
                )}
                {appProc.officialHelpline && (
                  <p style={{ margin: "0 0 6px 0", fontSize: "12px" }}>
                    <b style={{ color: "var(--ink)" }}>{t.modal.helpline}:</b> {appProc.officialHelpline}
                  </p>
                )}
                {appProc.processingFees && (
                  <p style={{ margin: "0 0 8px 0", fontSize: "12px" }}>
                    <b style={{ color: "var(--ink)" }}>{t.modal.processingFee}:</b> {appProc.processingFees}
                  </p>
                )}
                {appProc.steps && appProc.steps.length > 0 && (
                  <ul style={{ marginTop: "8px" }}>
                    {appProc.steps.map((st, idx) => (
                      <li key={idx}>
                        <CheckCircle2 />
                        {st}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {/* Document Checklist Module */}
            <div className="checklist-section">
              <div className="checklist-header-row">
                <h4 style={{ margin: 0 }}>{t.modal.docsTitle}</h4>
                <button
                  type="button"
                  className="print-btn no-print"
                  onClick={() => window.print()}
                >
                  <Printer size={14} />
                  <span>{t.modal.printChecklist}</span>
                </button>
              </div>
              <p style={{ fontSize: "12px", color: "var(--muted)", margin: "6px 0 12px 0" }}>
                {t.modal.docsHint}
              </p>

              <div>
                {activeChecklistDocs.map((doc, idx) => {
                  const docKey = doc.docId || `doc_${idx}`;
                  const isDone = !!completedDocs[docKey];
                  return (
                    <div
                      key={docKey}
                      className={`checklist-item ${isDone ? "done" : ""}`}
                      onClick={() => toggleDocumentCheck(docKey)}
                      role="checkbox"
                      aria-checked={isDone}
                    >
                      {isDone ? (
                        <CheckSquare size={18} style={{ color: "var(--green)", flexShrink: 0, marginTop: "2px" }} />
                      ) : (
                        <Square size={18} style={{ color: "var(--muted)", flexShrink: 0, marginTop: "2px" }} />
                      )}
                      <div style={{ flex: 1 }}>
                        <div className="doc-name">{doc.name}</div>
                        {doc.preparationInstructions && (
                          <div className="doc-desc">
                            <b>{t.modal.docInstructions}:</b> {doc.preparationInstructions}
                          </div>
                        )}
                        {doc.whereToObtain && (
                          <div className="doc-desc" style={{ marginTop: "2px" }}>
                            <b>{t.modal.docWhere}:</b> {doc.whereToObtain}
                          </div>
                        )}
                      </div>
                      <span className={`doc-badge ${doc.isMandatory !== false ? "badge-mandatory" : "badge-optional"}`}>
                        {doc.isMandatory !== false ? t.modal.mandatoryBadge : t.modal.optionalBadge}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Official Portal Link */}
            {activeModalScheme.officialPortalUrl && (
              <a
                href={activeModalScheme.officialPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="portal-btn"
              >
                <ExternalLink size={16} />
                <span>{t.modal.officialPortal}</span>
              </a>
            )}

            {/* Voice Narration Button */}
            <button
              className="primary"
              style={{ width: "100%", marginTop: "12px" }}
              onClick={() =>
                speak(
                  `${activeModalScheme.t}. ${activeModalScheme.d}. ${eligibility.eligiblePersons || ""}. ${eligibility.incomeLimit || ""}. ${lockIn}. ${hiddenCharges}. ${warnings}`
                )
              }
            >
              <Volume2 /> {t.modal.listenBtn}
            </button>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* User Authentication & Profile Modal */}
      {/* ========================================================================= */}
      {authModalOpen && (
        <div className="modalback" onClick={() => setAuthModalOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setAuthModalOpen(false)} aria-label="Close">
              <X />
            </button>

            {currentUser ? (
              // Logged-in Profile View
              <div>
                <span className="eyebrow-text">INVESTMATE ACCOUNT</span>
                <h2 style={{ margin: "10px 0" }}>{currentUser.fullName}</h2>
                <p style={{ margin: "0 0 16px 0" }}>{currentUser.email}</p>

                <div style={{ background: "var(--cream)", border: "1px solid var(--line)", borderRadius: "8px", padding: "14px", marginBottom: "18px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                    <span style={{ fontSize: "12px", color: "var(--muted)" }}>{t.auth.role}:</span>
                    <span className="user-badge" style={{ background: currentUser.role === "admin" ? "#eee7f7" : "#e5f1e4", color: currentUser.role === "admin" ? "#735496" : "var(--green)" }}>
                      {currentUser.role === "admin" ? t.auth.adminBadge : t.auth.userBadge}
                    </span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "12px", color: "var(--muted)" }}>{t.auth.preferredLang}:</span>
                    <span style={{ fontSize: "12px", fontWeight: 600 }}>{lang === "hi" ? "हिन्दी (Hindi)" : "English"}</span>
                  </div>
                </div>

                {currentUser.role === "admin" && (
                  <button
                    className="secondary"
                    style={{ width: "100%", marginBottom: "10px" }}
                    onClick={() => {
                      setAuthModalOpen(false);
                      handleOpenAdmin();
                    }}
                  >
                    <Lock size={15} /> {t.admin.dashboard}
                  </button>
                )}

                <button
                  className="primary"
                  style={{ width: "100%", background: "#a74b45" }}
                  onClick={handleLogout}
                >
                  <LogOut size={16} /> {t.auth.logout}
                </button>
              </div>
            ) : (
              // Sign In / Register Forms
              <div>
                <div className="auth-tabs">
                  <button
                    className={`auth-tab ${authTab === "login" ? "active" : ""}`}
                    onClick={() => {
                      setAuthTab("login");
                      setAuthError("");
                    }}
                  >
                    {t.auth.signIn}
                  </button>
                  <button
                    className={`auth-tab ${authTab === "register" ? "active" : ""}`}
                    onClick={() => {
                      setAuthTab("register");
                      setAuthError("");
                    }}
                  >
                    {t.auth.register}
                  </button>
                </div>

                <h3 style={{ margin: "0 0 6px 0", font: "600 22px var(--font-heading)" }}>
                  {authTab === "login" ? t.auth.loginTitle : t.auth.registerTitle}
                </h3>
                <p style={{ margin: "0 0 16px 0", fontSize: "12px", color: "var(--muted)" }}>
                  {t.auth.loginSubtitle}
                </p>

                {/* Quick Demo Credentials */}
                {authTab === "login" && (
                  <div className="demo-row">
                    <button type="button" className="demo-chip" onClick={fillDemoCitizen}>
                      👤 {t.auth.demoCitizen}
                    </button>
                    <button type="button" className="demo-chip" onClick={fillDemoAdmin}>
                      🛡️ {t.auth.demoAdmin}
                    </button>
                  </div>
                )}

                {authError && (
                  <div style={{ background: "#fae7e4", color: "#a74b45", padding: "10px", borderRadius: "6px", fontSize: "12px", marginBottom: "14px" }}>
                    {authError}
                  </div>
                )}

                <form onSubmit={authTab === "login" ? handleLogin : handleRegister}>
                  {authTab === "register" && (
                    <div className="form-group">
                      <label className="form-label">{t.auth.fullName}</label>
                      <input
                        className="form-input"
                        type="text"
                        required
                        value={authFullName}
                        onChange={(e) => setAuthFullName(e.target.value)}
                        placeholder="e.g. Ramesh Kumar"
                      />
                    </div>
                  )}

                  <div className="form-group">
                    <label className="form-label">{t.auth.email}</label>
                    <input
                      className="form-input"
                      type="email"
                      required
                      value={authEmail}
                      onChange={(e) => setAuthEmail(e.target.value)}
                      placeholder="citizen@investmate.gov.in"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">{t.auth.password}</label>
                    <input
                      className="form-input"
                      type="password"
                      required
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                      placeholder="••••••••"
                    />
                  </div>

                  {authTab === "register" && (
                    <div className="form-group">
                      <label className="form-label">{t.auth.role}</label>
                      <select
                        className="form-input"
                        value={authRole}
                        onChange={(e) => setAuthRole(e.target.value)}
                      >
                        <option value="user">Citizen / Frontline Worker</option>
                        <option value="admin">Administrator</option>
                      </select>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="primary"
                    style={{ width: "100%", marginTop: "10px" }}
                    disabled={authLoading}
                  >
                    {authLoading ? (
                      <RefreshCw size={16} className="spin" />
                    ) : authTab === "login" ? (
                      t.auth.signIn
                    ) : (
                      t.auth.register
                    )}
                  </button>
                </form>

                <div style={{ marginTop: "16px", textAlign: "center" }}>
                  <button
                    type="button"
                    style={{ background: "none", border: 0, color: "var(--muted)", fontSize: "12px", cursor: "pointer", textDecoration: "underline" }}
                    onClick={() => setAuthModalOpen(false)}
                  >
                    {t.auth.guest}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* Admin Dashboard Modal (Protected for role === 'admin') */}
      {/* ========================================================================= */}
      {adminModalOpen && currentUser?.role === "admin" && (
        <div className="modalback" onClick={() => setAdminModalOpen(false)}>
          <div className="modal modal-wide" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setAdminModalOpen(false)} aria-label="Close">
              <X />
            </button>

            <span className="eyebrow-text">ADMINISTRATOR CONTROL PANEL</span>
            <h2 style={{ margin: "8px 0 16px 0" }}>{t.admin.dashboard}</h2>

            {/* Platform Overview Stats */}
            <div className="admin-stats-grid">
              <div className="admin-stat-card">
                <div className="admin-stat-num">{adminStats?.overview?.totalSchemes ?? adminStats?.totalSchemes ?? displaySchemes.length}</div>
                <div className="admin-stat-label">{t.admin.totalSchemes}</div>
              </div>
              <div className="admin-stat-card">
                <div className="admin-stat-num">{adminStats?.overview?.totalCategories ?? adminStats?.totalCategories ?? 7}</div>
                <div className="admin-stat-label">{t.admin.totalCategories}</div>
              </div>
              <div className="admin-stat-card">
                <div className="admin-stat-num">{adminStats?.overview?.activeSchemes ?? adminStats?.verifiedSchemes ?? displaySchemes.length}</div>
                <div className="admin-stat-label">{t.admin.verifiedSchemes}</div>
              </div>
            </div>

            {/* Add / Edit Government Scheme Form */}
            <div style={{ background: "var(--cream)", border: "1px solid var(--line)", borderRadius: "10px", padding: "18px" }}>
              <div className="fineprint-title" style={{ justifyContent: "space-between" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  {editingSchemeId ? <Pencil size={15} /> : <Plus size={16} />}
                  <span>{editingSchemeId ? t.admin.editScheme : t.admin.addScheme}</span>
                </span>
                {editingSchemeId && (
                  <button
                    type="button"
                    className="demo-chip"
                    onClick={resetSchemeForm}
                  >
                    {t.admin.cancel}
                  </button>
                )}
              </div>

              <form onSubmit={handleSaveScheme}>
                <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "10px" }}>
                  <div className="form-group">
                    <label className="form-label">{t.admin.schemeName}</label>
                    <input
                      className="form-input"
                      type="text"
                      required
                      value={newScheme.name}
                      onChange={(e) => setNewScheme({ ...newScheme, name: e.target.value })}
                      placeholder="e.g. PM-KISAN"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">{t.admin.category}</label>
                    <select
                      className="form-input"
                      value={newScheme.categoryName}
                      onChange={(e) => setNewScheme({ ...newScheme, categoryName: e.target.value })}
                    >
                      <option value="Agriculture">Agriculture / Farmer</option>
                      <option value="Health">Health</option>
                      <option value="Housing">Housing</option>
                      <option value="Pension">Pension</option>
                      <option value="Social Welfare">Social Welfare</option>
                      <option value="Education">Education</option>
                      <option value="Employment">Employment</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">{t.admin.shortDesc}</label>
                  <input
                    className="form-input"
                    type="text"
                    required
                    value={newScheme.shortDescription}
                    onChange={(e) => setNewScheme({ ...newScheme, shortDescription: e.target.value })}
                    placeholder="Short description in simple language..."
                  />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  <div className="form-group">
                    <label className="form-label">{t.admin.workSector}</label>
                    <input
                      className="form-input"
                      type="text"
                      value={newScheme.workSector}
                      onChange={(e) => setNewScheme({ ...newScheme, workSector: e.target.value })}
                      placeholder="e.g. Agriculture / Farmers"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">{t.admin.incomeLimit}</label>
                    <input
                      className="form-input"
                      type="text"
                      value={newScheme.incomeLimit}
                      onChange={(e) => setNewScheme({ ...newScheme, incomeLimit: e.target.value })}
                      placeholder="e.g. Below ₹15,000/month"
                    />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  <div className="form-group">
                    <label className="form-label">{t.modal.lockIn}</label>
                    <input
                      className="form-input"
                      type="text"
                      value={newScheme.lockInPeriod}
                      onChange={(e) => setNewScheme({ ...newScheme, lockInPeriod: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">{t.modal.hiddenCharges}</label>
                    <input
                      className="form-input"
                      type="text"
                      value={newScheme.hiddenCharges}
                      onChange={(e) => setNewScheme({ ...newScheme, hiddenCharges: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">{t.admin.benefits} (1 per line)</label>
                  <textarea
                    className="form-input"
                    rows={2}
                    value={newScheme.benefits}
                    onChange={(e) => setNewScheme({ ...newScheme, benefits: e.target.value })}
                    placeholder="Direct financial grant&#10;Zero fee application"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">{t.admin.portalUrl}</label>
                  <input
                    className="form-input"
                    type="url"
                    value={newScheme.officialPortalUrl}
                    onChange={(e) => setNewScheme({ ...newScheme, officialPortalUrl: e.target.value })}
                    placeholder="https://pmkisan.gov.in"
                  />
                </div>

                <button
                  type="submit"
                  className="primary"
                  style={{ width: "100%", marginTop: "8px" }}
                  disabled={isSubmittingScheme}
                >
                  {isSubmittingScheme ? <RefreshCw size={15} className="spin" /> : editingSchemeId ? <Pencil size={15} /> : <Plus size={15} />}
                  <span>{editingSchemeId ? t.admin.updateScheme : t.admin.save}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Health Insurance Buying Guide Modal */}
      <HealthBuyingModal
        open={healthModalOpen}
        lang={lang}
        onClose={() => setHealthModalOpen(false)}
        onSpeak={speak}
      />

      {/* Investment & Savings Detail Modal */}
      <InvestmentDetailModal
        itemName={selectedInvest}
        lang={lang}
        onClose={() => setSelectedInvest(null)}
        onSpeak={speak}
        onOpenCalc={(tab) => {
          setActiveCalcTab(tab);
          document.getElementById("invest-calculator")?.scrollIntoView({ behavior: "smooth" });
        }}
      />

      {/* Interactive Sahayak Chatbox */}
      <ChatBox
        lang={lang}
        t={t}
        onSpeak={speak}
        onSelectScheme={handleSelectScheme}
        displaySchemes={displaySchemes}
        open={chatOpen}
        onToggle={setChatOpen}
      />

      {/* Back to Top Button (Desktop & Mobile) */}
      {showBackToTop && (
        <button
          type="button"
          className="back-to-top no-print"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          title={t.nav.backToTop}
          aria-label={t.nav.backToTop}
        >
          <ArrowUp size={17} />
          <span>{t.nav.backToTop}</span>
        </button>
      )}

      {/* Toast Notification */}
      {toast && <div className="toast no-print">{toast}</div>}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
