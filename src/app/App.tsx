import { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  Store, Factory, Truck, Building2, Coins,
  BadgeCheck, CreditCard, Send, Package2,
  Phone, Mail, MapPin, Menu, X,
  TrendingUp, TrendingDown, ArrowRight,
  Shield, Zap, RefreshCw
} from "lucide-react";

import Component1HomePageMaster from "@/imports/1HomePageMaster/index";
import Buyflow from "@/imports/Buyflow/index";
import Component3ReedemMetal from "@/imports/3ReedemMetal/index";
import GSTFrame from "@/imports/Frame626097/index";

import imgGoldIngots from "@/imports/LandingPages01/9b0645044a30966923e36a76b258b4ba7d4f5028.png";
import imgSilver from "@/imports/LandingPages01/1f94071def3d2ff4a7f7dcf0278ddacfd6999654.png";
import imgDigitalBg from "@/imports/LandingPages01/4c5dff135543fb55325c5b938c034e45f7e92a4a.png";
import imgGooglePlay from "@/imports/LandingPages01/42c89d9b3363322d6d1fa4ed871d80b63dca1b99.png";
import imgSendScreen from "@/imports/LandingPages01/4483758587c698214166a6aa63446407c5fc3239.png";
import imgGstScreen from "@/imports/LandingPages01/9014fc68c020db7ef246d16a8516eec22edec82e.png";

const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.wethink.metalapp.wallet&pcampaignid=web_share";

// ─── Navbar ──────────────────────────────────────────────────────────────────

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-[72px]">
        {/* Logo */}
        <a href="#" className="flex items-center gap-1">
          <span
            className="text-3xl font-black leading-none"
            style={{ fontFamily: "Montserrat, sans-serif", color: "#fdce20" }}
          >
            Metal
          </span>
          <span
            className="text-3xl font-black leading-none"
            style={{ fontFamily: "Montserrat, sans-serif", color: "#1a1a2e" }}
          >
            Pe
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {["Home", "Features", "About", "Contact"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-sm font-semibold text-[#444] hover:text-[#fdce20] transition-colors"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              {item}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#"
            className="text-sm font-semibold text-[#1a1a2e] px-5 py-2.5 rounded-xl border-2 border-[#fdce20] hover:bg-[#fdce20] transition-colors"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Know More
          </a>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-[#1a1a2e] bg-[#fdce20] px-5 py-2.5 rounded-xl hover:bg-[#e6b800] transition-colors"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Download App
          </a>
        </div>

        {/* Mobile menu */}
        <button className="md:hidden text-[#1a1a2e]" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
          {["Home", "Features", "About", "Contact"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-sm font-semibold text-[#444]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              {item}
            </a>
          ))}
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-center text-[#1a1a2e] bg-[#fdce20] px-5 py-3 rounded-xl"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Download App
          </a>
        </div>
      )}
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function PriceTag({
  icon,
  label,
  price,
  change,
  up,
}: {
  icon: string;
  label: string;
  price: string;
  change: string;
  up: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.6 }}
      className="bg-white rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] px-4 py-3 flex items-center gap-3 min-w-[200px]"
    >
      <img src={icon} alt={label} className="w-9 h-9 object-contain" />
      <div>
        <p className="text-xs text-gray-500 font-medium" style={{ fontFamily: "Montserrat, sans-serif" }}>
          {label}
        </p>
        <p className="text-base font-bold text-[#1a1a2e]" style={{ fontFamily: "Montserrat, sans-serif" }}>
          {price}
        </p>
      </div>
      <div className={`flex items-center gap-0.5 text-xs font-semibold ${up ? "text-[#39b64a]" : "text-[#e90f29]"}`} style={{ fontFamily: "Montserrat, sans-serif" }}>
        {up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
        {change}
      </div>
    </motion.div>
  );
}

function HeroPhoneMockup() {
  // Component1HomePageMaster renders at 440×928px; scale 0.5 → 220×464px
  return (
    <div
      className="relative mx-auto shadow-[0_40px_100px_rgba(0,0,0,0.35)] rounded-[36px]"
      style={{ width: 232, height: 476 }}
    >
      {/* Phone frame */}
      <div className="absolute inset-0 rounded-[36px] bg-[#1a1a2e]" />
      {/* Notch */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-4 rounded-full bg-[#1a1a2e] z-10" />
      {/* Screen */}
      <div
        className="absolute inset-[6px] rounded-[30px] overflow-hidden bg-white"
        style={{ isolation: "isolate" }}
      >
        <div
          style={{
            width: 440,
            height: 928,
            transform: "scale(0.5)",
            transformOrigin: "top left",
          }}
        >
          <Component1HomePageMaster />
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-[72px]">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#fffcf1] via-white to-[#fff8e1]" />

      {/* Gold glow blobs */}
      <div
        className="absolute -top-20 right-[10%] w-[500px] h-[500px] rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, #fdce20 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-10 right-[25%] w-[300px] h-[300px] rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, #3e4e9f 0%, transparent 70%)" }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 w-full py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#fdce20]/20 border border-[#fdce20] text-[#1a1a2e] text-xs font-semibold px-4 py-2 rounded-full mb-6" style={{ fontFamily: "Montserrat, sans-serif" }}>
              <Zap size={12} fill="#fdce20" stroke="none" />
              B2B Gold & Silver Marketplace
            </div>

            {/* Headline */}
            <h1
              className="text-5xl lg:text-6xl font-extrabold text-[#1a1a2e] leading-tight mb-4"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              DIGITIZING B2B
              <br />
              SUPPLY CHAIN—
              <br />
              <span style={{ color: "#fdce20" }}>GOLD &amp; SILVER</span>
              <span className="ml-3 text-3xl">⚡</span>
            </h1>

            <p
              className="text-lg text-[#555] mb-8 max-w-md font-medium leading-relaxed"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              The smartest way to buy, sell, and send precious metals across the B2B supply chain.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-10">
              <a
                href="#"
                className="inline-flex items-center gap-2 bg-[#1a1a2e] text-white text-base font-semibold px-7 py-3.5 rounded-xl hover:bg-[#2d2d4e] transition-colors"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Know More
                <ArrowRight size={16} />
              </a>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#fdce20] text-[#1a1a2e] text-base font-semibold px-7 py-3.5 rounded-xl hover:bg-[#e6b800] transition-colors"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Download App
              </a>
            </div>

            {/* Live price cards */}
            <div className="flex flex-wrap gap-3">
              <PriceTag
                icon={imgGoldIngots}
                label="Gold 24K, 99.99%"
                price="INR 4,622.09"
                change="INR 234 (-2.3%)"
                up={false}
              />
              <PriceTag
                icon={imgSilver}
                label="Silver 99.9%"
                price="INR 556.00"
                change="INR 12 (+2.1%)"
                up={true}
              />
            </div>

            {/* Gold calculator link */}
            <a
              href="#"
              className="inline-block mt-4 text-sm text-[#3e4e9f] font-semibold underline underline-offset-2"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Gold Calculator →
            </a>
          </motion.div>

          {/* Right — phone mockup */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative flex justify-center items-center"
          >
            {/* Floating gold ring */}
            <div
              className="absolute w-[360px] h-[360px] rounded-full border-[3px] border-[#fdce20]/30"
              style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}
            />
            <div
              className="absolute w-[460px] h-[460px] rounded-full border border-[#fdce20]/15"
              style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}
            />

            <HeroPhoneMockup />

            {/* Floating investment cards */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="absolute top-[10%] right-[2%] bg-white rounded-2xl shadow-xl px-4 py-3 hidden lg:block"
            >
              <div className="flex items-center gap-2">
                <img src={imgGoldIngots} alt="Gold" className="w-8 h-8 object-contain" />
                <div>
                  <p className="text-[11px] text-gray-400 font-medium" style={{ fontFamily: "Montserrat, sans-serif" }}>Gold</p>
                  <p className="text-sm font-bold text-[#1a1a2e]" style={{ fontFamily: "Montserrat, sans-serif" }}>10 grams</p>
                </div>
                <div className="ml-3 text-right">
                  <p className="text-[10px] text-gray-400" style={{ fontFamily: "Montserrat, sans-serif" }}>Total value</p>
                  <p className="text-sm font-bold text-[#1a1a2e]" style={{ fontFamily: "Montserrat, sans-serif" }}>₹50,480</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.0, duration: 0.5 }}
              className="absolute bottom-[15%] right-[0%] bg-white rounded-2xl shadow-xl px-4 py-3 hidden lg:block"
            >
              <div className="flex items-center gap-2">
                <img src={imgSilver} alt="Silver" className="w-8 h-8 object-contain" />
                <div>
                  <p className="text-[11px] text-gray-400 font-medium" style={{ fontFamily: "Montserrat, sans-serif" }}>Silver</p>
                  <p className="text-sm font-bold text-[#1a1a2e]" style={{ fontFamily: "Montserrat, sans-serif" }}>10 grams</p>
                </div>
                <div className="ml-3 text-right">
                  <p className="text-[10px] text-gray-400" style={{ fontFamily: "Montserrat, sans-serif" }}>Total value</p>
                  <p className="text-sm font-bold text-[#1a1a2e]" style={{ fontFamily: "Montserrat, sans-serif" }}>₹0</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── We Support ───────────────────────────────────────────────────────────────

const SUPPORT_CATEGORIES = [
  { label: "Retailers", icon: Store, color: "#4294FF" },
  { label: "Manufactures", icon: Factory, color: "#FFC431" },
  { label: "Suppliers", icon: Truck, color: "#0593FC" },
  { label: "Wholesalers", icon: Building2, color: "#F7C04A" },
  { label: "Bullions", icon: Coins, color: "#FCBE00" },
];

function WeSupport() {
  return (
    <section className="bg-[#fffcf1] py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <h2
            className="text-4xl font-bold text-[#1a1a2e] mb-4"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            We{" "}
            <span style={{ color: "#fdce20" }}>Support</span>
          </h2>
          <p
            className="text-xl text-[#666] font-semibold max-w-lg leading-relaxed"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            We will work with all types of business across the supply chain.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {SUPPORT_CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.07)] hover:shadow-[0_8px_32px_rgba(253,206,32,0.25)] transition-all duration-300 p-8 flex flex-col items-center gap-4 cursor-pointer hover:-translate-y-1"
            >
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center"
                style={{ backgroundColor: cat.color + "1A" }}
              >
                <cat.icon size={36} style={{ color: cat.color }} strokeWidth={1.5} />
              </div>
              <p
                className="text-base font-semibold text-[#1a1a2e] text-center"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                {cat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Stakeholders ─────────────────────────────────────────────────────────────

const STAKEHOLDER_FEATURES = [
  { label: "Making them credit worthy", icon: BadgeCheck },
  { label: "Smooth transaction", icon: RefreshCw },
  { label: "Tech first digital approach", icon: Zap },
  { label: "Standard and transparent pricing", icon: Shield },
  { label: "Formalising procurement", icon: Package2 },
];

function Stakeholders() {
  return (
    <section className="relative py-28 overflow-hidden">
      {/* Background photo with overlay */}
      <div className="absolute inset-0">
        <img
          src={imgDigitalBg}
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[rgba(0,0,0,0.72)]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 max-w-2xl"
        >
          <h2
            className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-4"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            We are here to make life easier for{" "}
            <span style={{ color: "#fdce20" }}>our Stakeholders</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {STAKEHOLDER_FEATURES.map((feat, i) => (
            <motion.div
              key={feat.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5 flex items-center gap-4 hover:bg-white/20 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "rgba(253,206,32,0.2)" }}>
                <feat.icon size={22} style={{ color: "#fdce20" }} strokeWidth={1.5} />
              </div>
              <p
                className="text-white font-semibold text-base leading-snug"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                {feat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Our Features ─────────────────────────────────────────────────────────────

const FEATURES = [
  {
    icon: CreditCard,
    title: "Buy",
    description: "Purchase Gold from your comfort space",
    color: "#fdce20",
  },
  {
    icon: Send,
    title: "Send",
    description: "You can simply send Gold to your Business contacts",
    color: "#3e4e9f",
  },
  {
    icon: Package2,
    title: "Redeem",
    description: "Convert your balance to physical gold any time",
    color: "#39b64a",
  },
];

function FeaturesPhoneMockup({ activeFeature }: { activeFeature: string }) {
  return (
    <div
      className="relative mx-auto shadow-[0_40px_100px_rgba(0,0,0,0.35)] rounded-[36px]"
      style={{ width: 232, height: 476 }}
    >
      <div className="absolute inset-0 rounded-[36px] bg-[#1a1a2e]" />
      <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-4 rounded-full bg-[#1a1a2e] z-10" />
      <div
        className="absolute inset-[6px] rounded-[30px] overflow-hidden bg-white"
        style={{ isolation: "isolate" }}
      >
        <motion.div
          key={activeFeature}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          style={{ width: 440, height: 928, transform: "scale(0.5)", transformOrigin: "top left" }}
        >
          {activeFeature === "Buy" && <Buyflow />}
          {activeFeature === "Send" && (
            <div className="w-full h-full bg-white">
              <img src={imgSendScreen} alt="Send Metal" className="w-full h-full object-cover object-top" />
            </div>
          )}
          {activeFeature === "Redeem" && <Component3ReedemMetal />}
        </motion.div>
      </div>
    </div>
  );
}

function OurFeatures() {
  const [activeFeature, setActiveFeature] = useState("Buy");

  return (
    <section className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — interactive phone mockup */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative flex justify-center items-center"
          >
            {/* Gold glow behind phone */}
            <div
              className="absolute w-[320px] h-[320px] rounded-full opacity-20 pointer-events-none"
              style={{ background: "radial-gradient(circle, #fdce20 0%, transparent 70%)" }}
            />

            <FeaturesPhoneMockup activeFeature={activeFeature} />

            {/* Decorative gold bar */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-48 h-1.5 rounded-full bg-gradient-to-r from-[#fdce20] to-[#e6b800] opacity-60" />
          </motion.div>

          {/* Right — interactive feature list */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2
              className="text-4xl font-bold text-[#1a1a2e] mb-3"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Our{" "}
              <span style={{ color: "#fdce20" }}>Features</span>
            </h2>
            <p
              className="text-lg text-[#666] font-semibold mb-10 leading-relaxed"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Hassle free, Safe storage for Buying and Selling your Gold.
            </p>

            <div className="space-y-4">
              {FEATURES.map((feat) => {
                const isActive = activeFeature === feat.title;
                return (
                  <button
                    key={feat.title}
                    onClick={() => setActiveFeature(feat.title)}
                    className={`w-full flex items-start gap-5 p-5 rounded-2xl text-left transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-[#fffcf1] border-l-4 border-[#fdce20] shadow-sm"
                        : "hover:bg-gray-50 border-l-4 border-transparent"
                    }`}
                  >
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-colors duration-200"
                      style={{ backgroundColor: isActive ? feat.color + "33" : feat.color + "1A" }}
                    >
                      <feat.icon size={24} style={{ color: feat.color }} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3
                        className="text-xl font-bold mb-1 transition-colors duration-200"
                        style={{ fontFamily: "Montserrat, sans-serif", color: isActive ? "#1a1a2e" : "#444" }}
                      >
                        {feat.title}
                      </h3>
                      <p
                        className="font-medium text-base leading-relaxed"
                        style={{ fontFamily: "Montserrat, sans-serif", color: isActive ? "#555" : "#999" }}
                      >
                        {feat.description}
                      </p>
                    </div>
                    {isActive && (
                      <ArrowRight size={18} className="ml-auto mt-4 flex-shrink-0" style={{ color: feat.color }} />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── GST Verified ─────────────────────────────────────────────────────────────

const GST_STEPS = [
  {
    step: "01",
    title: "cKYC",
    description: "Enter your primary details at sign up process.",
  },
  {
    step: "02",
    title: "GST Number",
    description: "Enter your GST number along with Business Name.",
  },
  {
    step: "03",
    title: "Verify",
    description: "Our system will verify the genuine business users.",
  },
];

function GSTVerified() {
  return (
    <section className="py-28 bg-[#fffcf1]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — text content */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <h2
                className="text-4xl font-bold text-[#1a1a2e]"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                GST{" "}
                <span style={{ color: "#fdce20" }}>Verified</span>
              </h2>
              <BadgeCheck size={32} style={{ color: "#fdce20" }} />
            </div>

            <p
              className="text-lg text-[#666] font-semibold leading-relaxed mb-12 max-w-md"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              All users are KYC verified via GST registration. We will work only with members who are registered legally with a GST license.
            </p>

            <div className="space-y-8">
              {GST_STEPS.map((step, i) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="flex gap-5"
                >
                  {/* Step number + line */}
                  <div className="flex flex-col items-center">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-extrabold text-[#1a1a2e] flex-shrink-0"
                      style={{ backgroundColor: "#fdce20", fontFamily: "Montserrat, sans-serif" }}
                    >
                      {step.step}
                    </div>
                    {i < GST_STEPS.length - 1 && (
                      <div className="w-[2px] h-12 bg-[#fdce20]/30 mt-2" />
                    )}
                  </div>
                  <div className="pt-2.5">
                    <h3
                      className="text-xl font-bold text-[#1a1a2e] mb-1"
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      {step.title}
                    </h3>
                    <p
                      className="text-[#2d2d2d] font-medium text-base"
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — phone mockup with live GST KYC screen */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative flex justify-center items-center"
          >
            {/* Gold halo */}
            <div
              className="absolute w-[340px] h-[340px] rounded-full opacity-15"
              style={{ background: "radial-gradient(circle, #fdce20 0%, transparent 70%)" }}
            />

            {/* Phone frame — 440×928 scaled to 0.5 → 220×464 inner screen */}
            <div
              className="relative shadow-[0_40px_100px_rgba(0,0,0,0.35)] rounded-[36px]"
              style={{ width: 232, height: 476 }}
            >
              <div className="absolute inset-0 rounded-[36px] bg-[#1a1a2e]" />
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-4 rounded-full bg-[#1a1a2e] z-10" />
              <div
                className="absolute inset-[6px] rounded-[30px] overflow-hidden bg-white"
                style={{ isolation: "isolate" }}
              >
                <div
                  style={{
                    width: 440,
                    height: 928,
                    transform: "scale(0.5)",
                    transformOrigin: "top left",
                  }}
                >
                  <GSTFrame />
                </div>
              </div>
            </div>

            {/* Verification badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.4 }}
              className="absolute bottom-[5%] -left-[5%] bg-white rounded-2xl shadow-xl px-5 py-3 flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <BadgeCheck size={20} className="text-green-600" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium" style={{ fontFamily: "Montserrat, sans-serif" }}>Status</p>
                <p className="text-sm font-bold text-[#1a1a2e]" style={{ fontFamily: "Montserrat, sans-serif" }}>GST Verified ✓</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Download CTA ─────────────────────────────────────────────────────────────

function DownloadCTA() {
  return (
    <section className="py-20 bg-[#1a1a2e] relative overflow-hidden">
      {/* Decorative gold shapes */}
      <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full border-[3px] border-[#fdce20]/20" />
      <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full border-2 border-[#fdce20]/15" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-8">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2
            className="text-3xl lg:text-4xl font-bold text-white mb-3"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Get MetaPe on your phone
          </h2>
          <p
            className="text-[#aaa] font-medium text-base"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Available on Android. Download now and start trading.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4"
        >
          <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
            <img src={imgGooglePlay} alt="Get it on Google Play" className="h-14 object-contain" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Address */}
          <div>
            <h4
              className="text-sm font-bold text-[#1a1a2e] uppercase tracking-widest mb-5"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Address
            </h4>
            <p
              className="text-sm text-[#333] font-normal leading-relaxed flex gap-2"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <MapPin size={14} className="mt-0.5 flex-shrink-0 text-[#fdce20]" />
              Aadhyalakshmi Gold<br />
              1/A, Sathanar street, Attur<br />
              636102
            </p>
          </div>

          {/* Company */}
          <div>
            <h4
              className="text-sm font-bold text-[#1a1a2e] uppercase tracking-widest mb-5"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Company
            </h4>
            <div className="flex flex-col gap-3">
              {["About us", "FAQs", "GST Solutions"].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-sm text-[#333] hover:text-[#fdce20] transition-colors font-medium"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-sm font-bold text-[#1a1a2e] uppercase tracking-widest mb-5"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Contact
            </h4>
            <div className="flex flex-col gap-3">
              <a
                href="tel:7019136566"
                className="text-sm text-[#333] flex items-center gap-2 hover:text-[#fdce20] transition-colors font-medium"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <Phone size={13} className="text-[#fdce20]" />
                7019136566
              </a>
              <a
                href="mailto:Example@gmail.com"
                className="text-sm text-[#333] flex items-center gap-2 hover:text-[#fdce20] transition-colors font-medium"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                <Mail size={13} className="text-[#fdce20]" />
                Example@gmail.com
              </a>
            </div>
          </div>

          {/* Get our App */}
          <div>
            <h4
              className="text-sm font-bold text-[#1a1a2e] uppercase tracking-widest mb-5"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Get our App
            </h4>
            <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
              <img src={imgGooglePlay} alt="Get it on Google Play" className="h-11 object-contain" />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p
            className="text-xs text-[#999] font-normal"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Copyright © 2022 MetalPe. All rights reserved.
          </p>
          <div className="flex gap-5">
            {["Home", "Terms of service", "Privacy policy"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-xs text-[#999] hover:text-[#fdce20] transition-colors"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="min-h-screen font-['Montserrat',sans-serif] bg-white">
      <Navbar />
      <Hero />
      <WeSupport />
      <Stakeholders />
      <OurFeatures />
      <GSTVerified />
      <DownloadCTA />
      <Footer />
    </div>
  );
}
