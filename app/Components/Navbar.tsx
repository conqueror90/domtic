"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Layers,
  CreditCard,
  ShoppingBag,
  Link2,
  LayoutTemplate,
  Globe,
  Cpu,
  ShieldCheck,
  RefreshCw,
  Lock,
  Repeat,
  BarChart3,
  Users,
  UserCheck,
  Percent,
  FileSpreadsheet,
  MailCheck,
  Landmark,
  PiggyBank,
  TrendingUp,
  BadgeCheck,
  Sliders,
  Building2,
  Building,
  Briefcase,
  Rocket,
  Cloud,
  Store,
  Sparkles,
  ShoppingCart,
  HeartPulse,
  Truck,
  ChevronDown,
  ChevronRight,
  Video,
  Table,
  Terminal,
  MessageSquare,
  Handshake,
  Menu,
  X,
  ArrowRight,
  Compass,
  type LucideIcon,
} from "lucide-react";

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

export interface MegaMenuLinkItem {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
}

export interface MegaMenuColumn {
  heading: string;
  items: MegaMenuLinkItem[];
}

export interface MegaMenuTab {
  id: string;
  label: string;
  sublabel: string;
  icon: LucideIcon;
  columns: MegaMenuColumn[];
}

export interface MegaMenuFooterLink {
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface NavItem {
  id: string;
  label: string;
  href?: string;
  tabs?: MegaMenuTab[];
  footerLinks?: MegaMenuFooterLink[];
}

export interface NavbarProps {
  brandName?: string;
  navItems?: NavItem[];
  onNavigate?: (label: string, href?: string) => void;
}

// ============================================================================
// DEFAULT DATA (3-Column Grid per Tab, #008BBB Light-Mode SaaS Architecture)
// ============================================================================

const DEFAULT_NAV_ITEMS: NavItem[] = [
  {
    id: "products",
    label: "Products",
    tabs: [
      {
        id: "payments",
        label: "Global Payments",
        sublabel: "Online & in-person billing",
        icon: CreditCard,
        columns: [
          {
            heading: "Core Infrastructure",
            items: [
              {
                title: "Checkout Flow",
                description: "Prebuilt, high-converting payment pages",
                href: "#checkout",
                icon: ShoppingBag,
                badge: "Popular",
              },
              {
                title: "Payment Links",
                description: "No-code links shareable anywhere",
                href: "#payment-links",
                icon: Link2,
              },
              {
                title: "Elements UI",
                description: "Customizable drop-in UI components",
                href: "#elements",
                icon: LayoutTemplate,
              },
              {
                title: "Global Payouts",
                description: "Send funds to 140+ countries instantly",
                href: "#payouts",
                icon: Globe,
              },
            ],
          },
          {
            heading: "Revenue Optimization",
            items: [
              {
                title: "Adaptive Acceptance",
                description: "AI-powered smart retry logic",
                href: "#adaptive-acceptance",
                icon: Cpu,
                badge: "New",
              },
              {
                title: "Radar Fraud Shield",
                description: "Machine learning chargeback protection",
                href: "#radar",
                icon: ShieldCheck,
              },
              {
                title: "Network Tokens",
                description: "Auto-updating card credentials",
                href: "#tokens",
                icon: RefreshCw,
              },
              {
                title: "3D Secure Auth",
                description: "Frictionless customer verification",
                href: "#3ds",
                icon: Lock,
              },
            ],
          },
          {
            heading: "Developer & Operations",
            items: [
              {
                title: "Webhooks & Events",
                description: "Real-time signed event streams",
                href: "#webhooks",
                icon: Terminal,
              },
              {
                title: "Dispute Management",
                description: "Automated evidence submission",
                href: "#disputes",
                icon: BadgeCheck,
              },
              {
                title: "Multi-Currency FX",
                description: "Settle in 45+ local currencies",
                href: "#fx",
                icon: Repeat,
              },
            ],
          },
        ],
      },
      {
        id: "billing",
        label: "Recurring Billing",
        sublabel: "Subscriptions & usage metering",
        icon: Repeat,
        columns: [
          {
            heading: "Subscription Models",
            items: [
              {
                title: "Usage-Based Metering",
                description: "Real-time ingestion for AI & API tokens",
                href: "#metering",
                icon: BarChart3,
                badge: "AI Ready",
              },
              {
                title: "Tiered & Seat Pricing",
                description: "Flexible per-seat or volume brackets",
                href: "#tiered-pricing",
                icon: Users,
              },
              {
                title: "Customer Portal",
                description: "Self-serve upgrades, pauses & invoices",
                href: "#portal",
                icon: UserCheck,
              },
            ],
          },
          {
            heading: "Finance Automation",
            items: [
              {
                title: "Automated Tax",
                description: "Calculate & collect VAT/GST globally",
                href: "#tax",
                icon: Percent,
              },
              {
                title: "Revenue Recognition",
                description: "ASC 606 & IFRS 15 compliant ledger",
                href: "#rev-rec",
                icon: FileSpreadsheet,
              },
              {
                title: "Smart Dunning",
                description: "Automated email & webhook recovery",
                href: "#dunning",
                icon: MailCheck,
              },
            ],
          },
          {
            heading: "Quoting & Contracts",
            items: [
              {
                title: "Enterprise Quotes",
                description: "Custom CPQ proposals & e-signatures",
                href: "#quotes",
                icon: FileSpreadsheet,
              },
              {
                title: "Invoicing Engine",
                description: "Hosted PDF & ACH bank-transfer invoices",
                href: "#invoicing",
                icon: MailCheck,
              },
              {
                title: "Cohort Analytics",
                description: "MRR, net dollar retention & churn",
                href: "#analytics",
                icon: TrendingUp,
              },
            ],
          },
        ],
      },
      {
        id: "banking",
        label: "Embedded Finance",
        sublabel: "Cards, treasury & capital",
        icon: Landmark,
        columns: [
          {
            heading: "Financial Services",
            items: [
              {
                title: "Card Issuing",
                description: "Create physical & virtual commercial cards",
                href: "#issuing",
                icon: CreditCard,
              },
              {
                title: "Treasury Accounts",
                description: "Yield-bearing business accounts via API",
                href: "#treasury",
                icon: PiggyBank,
              },
              {
                title: "Instant Capital",
                description: "Pre-approved financing for your merchants",
                href: "#capital",
                icon: TrendingUp,
              },
            ],
          },
          {
            heading: "Compliance & Risk",
            items: [
              {
                title: "KYC / KYB Onboarding",
                description: "Verify business identities in seconds",
                href: "#kyc",
                icon: BadgeCheck,
              },
              {
                title: "Spend Controls",
                description: "Programmatic velocity & MCC limits",
                href: "#spend",
                icon: Sliders,
              },
            ],
          },
          {
            heading: "Treasury & Liquidity",
            items: [
              {
                title: "Instant Wire & ACH",
                description: "Same-day settlement rails",
                href: "#wires",
                icon: ArrowRight,
              },
              {
                title: "Yield Vaults",
                description: "Automated overnight treasury sweeps",
                href: "#yield",
                icon: Landmark,
              },
              {
                title: "Ledger API",
                description: "Double-entry programmable accounting",
                href: "#ledger",
                icon: Table,
              },
            ],
          },
        ],
      },
    ],
    footerLinks: [
      { label: "Book a live architecture demo", href: "#demo", icon: Video },
      { label: "Compare all platform plans", href: "#compare", icon: Table },
      {
        label: "Explore interactive sandbox",
        href: "#sandbox",
        icon: Terminal,
      },
    ],
  },
  {
    id: "solutions",
    label: "Solutions",
    tabs: [
      {
        id: "by-stage",
        label: "By Company Stage",
        sublabel: "Startups to Fortune 500",
        icon: Building2,
        columns: [
          {
            heading: "Growth Stage",
            items: [
              {
                title: "Enterprise",
                description: "Custom SLAs, dedicated TAM & multi-entity",
                href: "#enterprise-stage",
                icon: Building,
              },
              {
                title: "Mid-Market",
                description: "Automate manual finance operations fast",
                href: "#mid-market",
                icon: Briefcase,
              },
              {
                title: "Startups",
                description: "Launch in hours with zero upfront fees",
                href: "#startups",
                icon: Rocket,
                badge: "$50k Credits",
              },
            ],
          },
          {
            heading: "Business Models",
            items: [
              {
                title: "B2B SaaS",
                description: "Quotes, contracts, ACH & invoicing",
                href: "#b2b-saas",
                icon: Cloud,
              },
              {
                title: "Marketplaces",
                description: "Multi-party split payments & escrow",
                href: "#marketplaces",
                icon: Store,
              },
              {
                title: "AI & Compute",
                description: "Prepaid credits & high-volume metering",
                href: "#ai-compute",
                icon: Sparkles,
              },
            ],
          },
          {
            heading: "Global Expansion",
            items: [
              {
                title: "Cross-Border Commerce",
                description: "Local payment methods in 195 countries",
                href: "#cross-border",
                icon: Globe,
              },
              {
                title: "Platforms & Connect",
                description: "White-label onboarding for SaaS",
                href: "#connect",
                icon: Layers,
              },
              {
                title: "Embedded Checkout",
                description: "One-click conversion on web & mobile",
                href: "#embedded-checkout",
                icon: CreditCard,
              },
            ],
          },
        ],
      },
      {
        id: "by-industry",
        label: "By Industry",
        sublabel: "Tailored vertical workflows",
        icon: Briefcase,
        columns: [
          {
            heading: "Commerce & Media",
            items: [
              {
                title: "E-Commerce & Retail",
                description: "Omnichannel POS + online checkout",
                href: "#ecommerce",
                icon: ShoppingCart,
              },
              {
                title: "Creator Economy",
                description: "Instant payouts to 10M+ creators",
                href: "#creators",
                icon: Sparkles,
              },
            ],
          },
          {
            heading: "Regulated Sectors",
            items: [
              {
                title: "Healthcare & Telehealth",
                description: "HIPAA-eligible billing infrastructure",
                href: "#healthcare",
                icon: HeartPulse,
              },
              {
                title: "Logistics & Mobility",
                description: "Real-time driver payouts & fleet cards",
                href: "#logistics",
                icon: Truck,
              },
            ],
          },
          {
            heading: "Digital Services",
            items: [
              {
                title: "Hospitality & Travel",
                description: "Multi-currency booking & split payouts",
                href: "#hospitality",
                icon: Globe,
              },
              {
                title: "Education & EdTech",
                description: "Tuition installments & global student billing",
                href: "#edtech",
                icon: Building2,
              },
            ],
          },
        ],
      },
    ],
    footerLinks: [
      {
        label: "Talk to an industry specialist",
        href: "#specialist",
        icon: MessageSquare,
      },
      { label: "View partner directory", href: "#partners", icon: Handshake },
    ],
  },
  {
    id: "pricing",
    label: "Pricing",
    href: "#pricing",
  },
  {
    id: "enterprise",
    label: "Enterprise",
    href: "#enterprise",
  },
];

// ============================================================================
// MAIN COMPONENT: Navbar
// ============================================================================

export function Navbar({
  brandName = "NexusCloud",
  navItems = DEFAULT_NAV_ITEMS,
  onNavigate,
}: NavbarProps) {
  const [activeNavId, setActiveNavId] = useState<string | null>(null);
  const [activeTabId, setActiveTabId] = useState<string | null>(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [expandedMobileNavId, setExpandedMobileNavId] = useState<string | null>(
    "products",
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const headerRef = useRef<HTMLElement>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeNavItem =
    navItems.find((item) => item.id === activeNavId) || null;
  const activeTab =
    activeNavItem?.tabs?.find((tab) => tab.id === activeTabId) ||
    activeNavItem?.tabs?.[0] ||
    null;

  // Trigger navigation feedback
  const handleSelectLink = (label: string, href?: string) => {
    setActiveNavId(null);
    setMobileDrawerOpen(false);
    if (onNavigate) {
      onNavigate(label, href);
    }
    setToastMessage(`Navigated to ${label}`);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(null), 2600);
  };

  // Click-only desktop trigger handler
  const handleDesktopTriggerClick = (item: NavItem) => {
    if (!item.tabs || item.tabs.length === 0) {
      handleSelectLink(item.label, item.href);
      return;
    }

    if (activeNavId === item.id) {
      setActiveNavId(null);
    } else {
      setActiveNavId(item.id);
      setActiveTabId(item.tabs[0].id);
    }
  };

  // Close menu on Escape key or click outside header
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveNavId(null);
        setMobileDrawerOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveNavId(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* =================================================================== */}
      {/* STICKY TOP NAVIGATION BAR (Light Mode Only, #008BBB Accent)         */}
      {/* =================================================================== */}
      <header
        ref={headerRef}
        className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand + Desktop Primary Nav */}
            <div className="flex items-center gap-8">
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectLink(brandName, "#top");
                }}
                className="flex items-center gap-2.5 focus:outline-none group"
              >
                <span className="w-8 h-8 rounded bg-[#008BBB] text-white flex items-center justify-center shadow-sm group-hover:bg-[#00739B] transition-colors">
                  <Layers className="w-4 h-4" />
                </span>
                <span className="font-extrabold text-lg tracking-tight text-slate-900">
                  {brandName}
                </span>
              </a>

              {/* Desktop Navigation Triggers (Click-Only) */}
              <nav
                aria-label="Main Navigation"
                className="hidden lg:flex items-center gap-1"
              >
                {navItems.map((item) => {
                  const hasDropdown = Boolean(
                    item.tabs && item.tabs.length > 0,
                  );
                  const isOpen = activeNavId === item.id;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-expanded={hasDropdown ? isOpen : undefined}
                      aria-haspopup={hasDropdown ? "menu" : undefined}
                      onClick={() => handleDesktopTriggerClick(item)}
                      className={`px-3.5 py-2 rounded text-sm font-semibold inline-flex items-center gap-1.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#008BBB] ${
                        isOpen
                          ? "bg-[#008BBB]/10 text-[#006A8E]"
                          : "text-slate-700 hover:text-slate-950 hover:bg-slate-100"
                      }`}
                    >
                      <span>{item.label}</span>
                      {hasDropdown && (
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isOpen
                              ? "rotate-180 text-[#008BBB]"
                              : "text-slate-400"
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Right Desktop CTA Actions */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleSelectLink("Sign in", "#signin")}
                className="px-3.5 py-2 rounded text-sm font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-100 transition-colors"
              >
                Sign in
              </button>
              <button
                type="button"
                onClick={() => handleSelectLink("Start Free Trial", "#signup")}
                className="px-4 py-2 rounded bg-[#008BBB] hover:bg-[#00739B] text-white text-sm font-bold shadow-sm transition-colors"
              >
                Start Free Trial
              </button>
            </div>

            {/* Mobile Drawer Trigger */}
            <div className="flex lg:hidden items-center">
              <button
                type="button"
                aria-label="Open Navigation Menu"
                aria-expanded={mobileDrawerOpen}
                onClick={() => setMobileDrawerOpen(true)}
                className="p-2.5 rounded text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* DESKTOP TABBED MEGA MENU DROPDOWN PANEL                           */}
        {/* ================================================================= */}
        {activeNavItem && activeTab && (
          <div
            role="region"
            aria-label={`${activeNavItem.label} Mega Menu`}
            className="hidden lg:block absolute left-0 right-0 top-full bg-white border-b border-slate-200 shadow-2xl z-40"
          >
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-12 min-h-[340px]">
                {/* 1. LEFT VERTICAL TAB RAIL (3 Columns) */}
                <div
                  role="tablist"
                  aria-orientation="vertical"
                  className="col-span-3 bg-slate-50 border-r border-slate-200 p-4 flex flex-col justify-between"
                >
                  <div className="space-y-1">
                    <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Select Suite
                    </div>
                    {activeNavItem.tabs!.map((tab) => {
                      const TabIcon = tab.icon;
                      const isTabActive = tab.id === activeTab.id;

                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={isTabActive}
                          onClick={() => setActiveTabId(tab.id)}
                          className={`w-full text-left px-3.5 py-3 rounded flex items-center justify-between transition-all group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#008BBB] ${
                            isTabActive
                              ? "bg-white shadow-sm ring-1 ring-[#008BBB]/40 text-[#006A8E]"
                              : "text-slate-700 hover:bg-white/70 hover:text-slate-950"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`p-2 rounded transition-colors ${
                                isTabActive
                                  ? "bg-[#008BBB] text-white"
                                  : "bg-slate-200/70 text-slate-600 group-hover:text-slate-900"
                              }`}
                            >
                              <TabIcon className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-sm font-bold leading-tight">
                                {tab.label}
                              </div>
                              <div className="text-[11px] text-slate-500 mt-0.5">
                                {tab.sublabel}
                              </div>
                            </div>
                          </div>
                          <ChevronRight
                            className={`w-4 h-4 transition-transform ${
                              isTabActive
                                ? "translate-x-0.5 text-[#008BBB]"
                                : "opacity-0 group-hover:opacity-100 text-slate-400"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. CENTER 3-COLUMN ITEMS GRID (9 Columns, No Right Spotlight) */}
                <div
                  role="tabpanel"
                  className="col-span-9 grid grid-cols-3 gap-6 bg-white p-6"
                >
                  {activeTab.columns.map((column) => (
                    <div key={column.heading}>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 px-2">
                        {column.heading}
                      </h4>
                      <div className="space-y-1">
                        {column.items.map((item) => {
                          const ItemIcon = item.icon;
                          return (
                            <a
                              key={item.title}
                              href={item.href}
                              onClick={(e) => {
                                e.preventDefault();
                                handleSelectLink(
                                  `${activeTab.label} → ${item.title}`,
                                  item.href,
                                );
                              }}
                              className="flex items-start gap-3 p-2.5 rounded hover:bg-slate-50 transition-colors group"
                            >
                              <div className="p-2 rounded bg-slate-100 text-slate-700 group-hover:bg-[#008BBB] group-hover:text-white transition-colors mt-0.5 shrink-0">
                                <ItemIcon className="w-4 h-4" />
                              </div>
                              <div>
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="text-sm font-bold text-slate-900 group-hover:text-[#006A8E] transition-colors">
                                    {item.title}
                                  </span>
                                  {item.badge && (
                                    <span className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-[#008BBB]/10 text-[#006A8E] border border-[#008BBB]/25">
                                      {item.badge}
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                                  {item.description}
                                </p>
                              </div>
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. PERSISTENT BOTTOM UTILITY BAR */}
              {activeNavItem.footerLinks &&
                activeNavItem.footerLinks.length > 0 && (
                  <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-6">
                      {activeNavItem.footerLinks.map((fl) => {
                        const FooterIcon = fl.icon;
                        return (
                          <button
                            key={fl.label}
                            type="button"
                            onClick={() => handleSelectLink(fl.label, fl.href)}
                            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 hover:text-[#006A8E] transition-colors"
                          >
                            <FooterIcon className="w-3.5 h-3.5 text-[#008BBB]" />
                            <span>{fl.label}</span>
                          </button>
                        );
                      })}
                    </div>
                    <span className="text-[11px] font-medium text-slate-500">
                      All systems operational • API v2026.4
                    </span>
                  </div>
                )}
            </div>
          </div>
        )}
      </header>

      {/* Backdrop Overlay when Mega Menu is open */}
      {activeNavItem && (
        <div
          aria-hidden="true"
          onClick={() => setActiveNavId(null)}
          className="hidden lg:block fixed inset-0 top-16 bg-slate-900/15 backdrop-blur-[1px] z-30"
        />
      )}

      {/* =================================================================== */}
      {/* RESPONSIVE MOBILE DRAWER (Nested Accordions)                        */}
      {/* =================================================================== */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            aria-hidden="true"
            onClick={() => setMobileDrawerOpen(false)}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm"
          />

          <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-2xl flex flex-col border-l border-slate-200">
            <div className="flex items-center justify-between px-5 h-16 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded bg-[#008BBB] text-white flex items-center justify-center">
                  <Layers className="w-3.5 h-3.5" />
                </span>
                <span className="font-extrabold text-base text-slate-900">
                  {brandName}
                </span>
              </div>
              <button
                type="button"
                aria-label="Close Mobile Menu"
                onClick={() => setMobileDrawerOpen(false)}
                className="p-2 rounded text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {navItems.map((item) => {
                const hasTabs = Boolean(item.tabs && item.tabs.length > 0);
                const isExpanded = expandedMobileNavId === item.id;

                if (!hasTabs) {
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectLink(item.label, item.href)}
                      className="w-full text-left px-4 py-3 rounded font-bold text-sm text-slate-800 hover:bg-slate-100 transition-colors"
                    >
                      {item.label}
                    </button>
                  );
                }

                return (
                  <div
                    key={item.id}
                    className="border border-slate-200 rounded overflow-hidden bg-slate-50"
                  >
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedMobileNavId(isExpanded ? null : item.id)
                      }
                      className="w-full px-4 py-3.5 flex items-center justify-between font-bold text-sm text-slate-900"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 transition-transform ${
                          isExpanded ? "rotate-180 text-[#008BBB]" : ""
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="px-3 pb-3 pt-2 space-y-3 border-t border-slate-200 bg-white">
                        {item.tabs!.map((tab) => (
                          <div
                            key={tab.id}
                            className="rounded border border-slate-200 p-3 bg-slate-50/60"
                          >
                            <div className="text-xs font-bold uppercase tracking-wider text-[#006A8E] mb-2">
                              {tab.label}
                            </div>
                            <div className="space-y-1">
                              {tab.columns
                                .flatMap((col) => col.items)
                                .map((link) => (
                                  <button
                                    key={link.title}
                                    type="button"
                                    onClick={() =>
                                      handleSelectLink(
                                        `${tab.label} → ${link.title}`,
                                        link.href,
                                      )
                                    }
                                    className="block w-full text-left py-1.5 px-2 rounded text-xs font-bold text-slate-800 hover:bg-white hover:text-[#006A8E]"
                                  >
                                    {link.title}
                                  </button>
                                ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="p-4 border-t border-slate-200 bg-slate-50 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleSelectLink("Sign In", "#signin")}
                className="w-full py-2.5 px-4 rounded border border-slate-300 bg-white font-semibold text-sm text-slate-800 hover:bg-slate-100"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => handleSelectLink("Get Started", "#signup")}
                className="w-full py-2.5 px-4 rounded bg-[#008BBB] hover:bg-[#00739B] font-bold text-sm text-white shadow-sm"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* PREVIEW STAGE CONTENT                                               */}
      {/* =================================================================== */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded border border-slate-200 p-6 sm:p-8 shadow-sm">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded text-xs font-bold bg-[#008BBB]/10 text-[#006A8E] border border-[#008BBB]/25 mb-3">
            <span className="w-2 h-2 rounded-full bg-[#008BBB]" />
            <span>Base UI + shadcn/ui • Click-Only Trigger • Light Mode</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            SaaS Vertical Left-Rail Tabbed Mega Menu
          </h1>
          <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
            Click <strong>Products</strong> or <strong>Solutions</strong> in the
            navigation bar above to open the mega menu, then click any vertical
            tab on the left rail to switch the 3-column feature grid.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                setActiveNavId("products");
                setActiveTabId("payments");
              }}
              className="px-4 py-2.5 rounded bg-[#008BBB] hover:bg-[#00739B] text-white text-sm font-bold shadow-sm transition-colors"
            >
              Open Products Menu
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveNavId("solutions");
                setActiveTabId("by-stage");
              }}
              className="px-4 py-2.5 rounded border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-bold transition-colors"
            >
              Open Solutions Menu
            </button>
          </div>
        </div>
      </main>

      {/* Navigation Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded shadow-xl flex items-center gap-2.5 text-sm font-semibold border border-slate-700"
        >
          <Compass className="w-4 h-4 text-[#008BBB]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default Navbar;
