"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck, ShieldAlert, ShieldOff,
  Key, Lock, TrendingUp, TrendingDown,
  ArrowDownLeft, ArrowUpRight, ArrowLeftRight,
  Eye, EyeOff, CheckCircle2, AlertCircle,
} from "lucide-react";
import { PalmXNavbar } from "@/components/PalmXNavbar";
import { OkxFooter } from "@/components/OkxFooter";
import { useLanguage } from "@/components/LanguageProvider";

const ACTIVITIES = [
  { type: "Deposit",  asset: "BTC",  amount: "+0.05 BTC",      usd: "+$4,821",  date: "2026-03-30",  status: "completed" },
  { type: "Trade",    asset: "ETH",  amount: "Buy 1.2 ETH",     usd: "$3,890",   date: "2026-03-29",  status: "completed" },
  { type: "Withdraw", asset: "USDT", amount: "-1,000 USDT",     usd: "-$1,000",  date: "2026-03-28",  status: "completed" },
  { type: "P2P Sell", asset: "BNB",  amount: "-2 BNB",          usd: "-$1,203",  date: "2026-03-27",  status: "completed" },
  { type: "Deposit",  asset: "IQD",  amount: "+1,000,000 IQD",  usd: "+$762",    date: "2026-03-26",  status: "completed" },
];

const ASSET_BREAKDOWN = [
  { symbol: "BTC",  name: "Bitcoin",    pct: 50, value: "$23,948", color: "#f7931a" },
  { symbol: "ETH",  name: "Ethereum",   pct: 28, value: "$13,551", color: "#627eea" },
  { symbol: "USDT", name: "Tether",     pct: 11, value: "$5,242",  color: "#26a17b" },
  { symbol: "SOL",  name: "Solana",     pct: 7,  value: "$3,310",  color: "#9945ff" },
  { symbol: "IQD",  name: "Iraqi Dinar",pct: 4,  value: "$3,813",  color: "#009900" },
];

export default function DashboardPage() {
  const { t, isRTL } = useLanguage();
  const [hideBalance, setHideBalance] = useState(false);
  const [twoFaEnabled, setTwoFaEnabled] = useState(false);
  const [kycStatus] = useState<"verified" | "pending" | "unverified">("unverified");
  const rtlFont = isRTL ? { fontFamily: "Arial, Tahoma, sans-serif" } : {};

  const totalUSD = hideBalance ? "••••••" : "$47,668";
  const totalIQD  = hideBalance ? "••••••" : "65,830,000 IQD";

  const KycIcon = kycStatus === "verified" ? ShieldCheck : kycStatus === "pending" ? ShieldAlert : ShieldOff;
  const kycColor = kycStatus === "verified" ? "#0ecb81" : kycStatus === "pending" ? "#e2b700" : "#f6465d";
  const kycLabel =
    kycStatus === "verified" ? t.dashKycVerified :
    kycStatus === "pending"  ? t.dashKycPending  : t.dashKycUnverified;

  const securityScore = twoFaEnabled && kycStatus === "verified" ? 95 : twoFaEnabled ? 60 : kycStatus === "verified" ? 50 : 25;

  return (
    <div className="min-h-screen bg-black text-white flex flex-col" dir={isRTL ? "rtl" : "ltr"}>
      <PalmXNavbar />

      <main className="flex-1 pt-24 pb-20">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
          {/* Welcome row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <p className="text-white/40 text-sm" style={rtlFont}>{t.dashWelcome}</p>
              <h1 className="text-2xl font-bold text-white mt-1" style={rtlFont}>{t.dashHeading}</h1>
            </div>
            <div className="flex gap-2">
              <Link
                href="/wallet"
                className="flex items-center gap-1.5 px-4 py-2 bg-[#e2b700] hover:bg-[#f5ca00] text-black font-semibold rounded-xl text-sm transition-colors"
                style={rtlFont}
              >
                <ArrowDownLeft className="w-4 h-4" /> {t.dashDeposit}
              </Link>
              <Link
                href="/wallet"
                className="flex items-center gap-1.5 px-4 py-2 bg-white/8 hover:bg-white/12 text-white font-semibold rounded-xl text-sm transition-colors"
                style={rtlFont}
              >
                <ArrowUpRight className="w-4 h-4" /> {t.dashWithdraw}
              </Link>
              <Link
                href="/trade"
                className="flex items-center gap-1.5 px-4 py-2 bg-white/8 hover:bg-white/12 text-white font-semibold rounded-xl text-sm transition-colors"
                style={rtlFont}
              >
                <TrendingUp className="w-4 h-4" /> {t.dashTrade}
              </Link>
            </div>
          </div>

          {/* Top cards row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
            {/* Total Assets */}
            <div className="sm:col-span-2 bg-[#0a0a0a] border border-white/8 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-white/40" style={rtlFont}>{t.dashTotalAssets}</p>
                <button
                  onClick={() => setHideBalance((v) => !v)}
                  className="text-white/30 hover:text-white transition-colors"
                >
                  {hideBalance ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
              </div>
              <div className="text-3xl font-bold text-white mb-1">{totalUSD}</div>
              <div className="text-sm text-white/40">≈ {totalIQD}</div>
              <div className="grid grid-cols-3 gap-3 mt-5">
                {[
                  { label: t.dashSpotBalance,    val: hideBalance ? "••••" : "$38,290" },
                  { label: t.dashFuturesBalance,  val: hideBalance ? "••••" : "$6,128"  },
                  { label: t.dashEarnBalance,     val: hideBalance ? "••••" : "$3,250"  },
                ].map(({ label, val }) => (
                  <div key={label} className="bg-white/4 rounded-xl p-3">
                    <p className="text-xs text-white/40 mb-1" style={rtlFont}>{label}</p>
                    <p className="text-sm font-semibold text-white font-mono">{val}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* KYC Status */}
            <div className="bg-[#0a0a0a] border border-white/8 rounded-2xl p-6">
              <p className="text-sm text-white/40 mb-4" style={rtlFont}>{t.dashKycStatus}</p>
              <div className="flex flex-col items-center text-center gap-3">
                <KycIcon className="w-12 h-12" style={{ color: kycColor }} />
                <span className="text-sm font-semibold text-white" style={rtlFont}>{kycLabel}</span>
                {kycStatus !== "verified" && (
                  <Link
                    href="/account/kyc"
                    className="mt-1 px-4 py-2 bg-[#e2b700] hover:bg-[#f5ca00] text-black rounded-lg text-xs font-semibold transition-colors"
                    style={rtlFont}
                  >
                    {t.dashKycVerifyNow}
                  </Link>
                )}
                {kycStatus === "verified" && (
                  <span className="flex items-center gap-1 text-xs text-[#0ecb81]">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Level 2 Verified
                  </span>
                )}
              </div>
            </div>

            {/* 2FA */}
            <div className="bg-[#0a0a0a] border border-white/8 rounded-2xl p-6">
              <p className="text-sm text-white/40 mb-4" style={rtlFont}>{t.dash2fa}</p>
              <div className="flex flex-col items-center text-center gap-3">
                {twoFaEnabled ? (
                  <Lock className="w-12 h-12 text-[#0ecb81]" />
                ) : (
                  <AlertCircle className="w-12 h-12 text-[#f6465d]" />
                )}
                <span
                  className={`text-sm font-semibold ${twoFaEnabled ? "text-[#0ecb81]" : "text-[#f6465d]"}`}
                  style={rtlFont}
                >
                  {twoFaEnabled ? t.dash2faEnabled : t.dash2faDisabled}
                </span>
                <button
                  onClick={() => setTwoFaEnabled((v) => !v)}
                  className="mt-1 px-4 py-2 bg-white/8 hover:bg-white/12 text-white rounded-lg text-xs font-semibold transition-colors"
                  style={rtlFont}
                >
                  {twoFaEnabled ? "Disable 2FA" : t.dash2faEnable}
                </button>
              </div>
            </div>
          </div>

          {/* Middle row: Asset breakdown + Security */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-6">
            {/* Asset breakdown */}
            <div className="xl:col-span-2 bg-[#0a0a0a] border border-white/8 rounded-2xl p-6">
              <h2 className="text-sm font-semibold text-white/40 mb-5" style={rtlFont}>
                Asset Breakdown
              </h2>
              <div className="space-y-3">
                {ASSET_BREAKDOWN.map((a) => (
                  <div key={a.symbol} className="flex items-center gap-3">
                    <div
                      className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-bold text-white"
                      style={{ background: a.color }}
                    >
                      {a.symbol.slice(0, 2)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-white/70">{a.name}</span>
                        <span className="text-white/40">{a.pct}% · {a.value}</span>
                      </div>
                      <div className="h-1.5 bg-white/6 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{ width: `${a.pct}%`, background: a.color }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Security + Account info */}
            <div className="bg-[#0a0a0a] border border-white/8 rounded-2xl p-6 space-y-5">
              {/* Security score */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-white/40" style={rtlFont}>{t.dashSecurityScore}</p>
                  <span
                    className={`text-sm font-bold ${securityScore >= 80 ? "text-[#0ecb81]" : securityScore >= 50 ? "text-[#e2b700]" : "text-[#f6465d]"}`}
                  >
                    {securityScore}/100
                  </span>
                </div>
                <div className="h-2 bg-white/6 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${securityScore}%`,
                      background: securityScore >= 80 ? "#0ecb81" : securityScore >= 50 ? "#e2b700" : "#f6465d",
                    }}
                  />
                </div>
              </div>

              {/* Account level */}
              <div className="bg-white/4 rounded-xl p-4 space-y-2">
                {[
                  { label: t.dashAccountLevel, value: "Level 1" },
                  { label: t.dashDailyLimit,   value: "$10,000 / day" },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between text-sm">
                    <span className="text-white/40" style={rtlFont}>{label}</span>
                    <span className="text-white font-medium">{value}</span>
                  </div>
                ))}
              </div>

              {/* API Keys */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm text-white/40 flex items-center gap-1.5" style={rtlFont}>
                    <Key className="w-3.5 h-3.5" /> {t.dashApiKeys}
                  </p>
                  <button className="text-xs text-[#e2b700] hover:underline" style={rtlFont}>
                    + {t.dashAddApiKey}
                  </button>
                </div>
                <p className="text-xs text-white/25 text-center py-3" style={rtlFont}>
                  {t.dashNoActivity}
                </p>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-[#0a0a0a] border border-white/8 rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/8">
              <h2 className="text-sm font-semibold text-white" style={rtlFont}>{t.dashRecentActivity}</h2>
              <Link href="/wallet" className="text-xs text-[#e2b700] hover:underline" style={rtlFont}>
                {t.dashViewAll}
              </Link>
            </div>
            {ACTIVITIES.map((act, i) => (
              <div
                key={i}
                className="flex items-center gap-4 px-6 py-4 border-b border-white/5 hover:bg-white/2 transition-colors last:border-0"
              >
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${
                    act.type === "Deposit" || act.type === "P2P Buy"
                      ? "bg-[#0ecb81]/10"
                      : act.type === "Withdraw" || act.type === "P2P Sell"
                      ? "bg-[#f6465d]/10"
                      : "bg-[#e2b700]/10"
                  }`}
                >
                  {act.type.includes("Deposit") || act.type.includes("Buy") ? (
                    <ArrowDownLeft className="w-4 h-4 text-[#0ecb81]" />
                  ) : act.type.includes("Withdraw") || act.type.includes("Sell") ? (
                    <ArrowUpRight className="w-4 h-4 text-[#f6465d]" />
                  ) : (
                    <ArrowLeftRight className="w-4 h-4 text-[#e2b700]" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-white" style={rtlFont}>{act.type}</div>
                  <div className="text-xs text-white/30">{act.date}</div>
                </div>
                <div className="text-right">
                  <div
                    className={`text-sm font-mono font-medium ${
                      act.amount.startsWith("+") ? "text-[#0ecb81]" : "text-[#f6465d]"
                    }`}
                  >
                    {act.amount}
                  </div>
                  <div className="text-xs text-white/30">{act.usd}</div>
                </div>
                <div>
                  <span className="inline-block px-2.5 py-1 rounded-full text-[10px] font-medium bg-[#0ecb81]/10 text-[#0ecb81]" style={rtlFont}>
                    {t.walletHistoryCompleted}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <OkxFooter />
    </div>
  );
}
