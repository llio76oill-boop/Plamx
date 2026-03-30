"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, TrendingUp, TrendingDown } from "lucide-react";
import { PalmXNavbar } from "@/components/PalmXNavbar";
import { OkxFooter } from "@/components/OkxFooter";
import { useLanguage } from "@/components/LanguageProvider";

const COINS = [
  { rank: 1,  name: "Bitcoin",     symbol: "BTC", price: "$96,420.50",  change: "+2.14%", volume: "$38.2B",  cap: "$1.89T", positive: true  },
  { rank: 2,  name: "Ethereum",    symbol: "ETH", price: "$3,241.80",   change: "+1.67%", volume: "$19.4B",  cap: "$389.5B", positive: true  },
  { rank: 3,  name: "Tether",      symbol: "USDT",price: "$1.0001",    change: "+0.01%", volume: "$71.0B",  cap: "$109.3B", positive: true  },
  { rank: 4,  name: "BNB",         symbol: "BNB", price: "$601.30",    change: "-0.43%", volume: "$2.1B",   cap: "$87.2B",  positive: false },
  { rank: 5,  name: "Solana",      symbol: "SOL", price: "$178.92",    change: "+3.21%", volume: "$6.8B",   cap: "$82.6B",  positive: true  },
  { rank: 6,  name: "XRP",         symbol: "XRP", price: "$0.5812",    change: "+0.88%", volume: "$3.2B",   cap: "$63.1B",  positive: true  },
  { rank: 7,  name: "USDC",        symbol: "USDC",price: "$1.0000",    change: "0.00%",  volume: "$8.9B",   cap: "$43.5B",  positive: true  },
  { rank: 8,  name: "Dogecoin",    symbol: "DOGE",price: "$0.1821",    change: "-1.24%", volume: "$1.8B",   cap: "$26.8B",  positive: false },
  { rank: 9,  name: "Cardano",     symbol: "ADA", price: "$0.6103",    change: "+0.55%", volume: "$0.9B",   cap: "$21.7B",  positive: true  },
  { rank: 10, name: "Avalanche",   symbol: "AVAX",price: "$39.82",     change: "+4.10%", volume: "$0.7B",   cap: "$16.4B",  positive: true  },
  { rank: 11, name: "Chainlink",   symbol: "LINK",price: "$18.43",     change: "+2.73%", volume: "$0.6B",   cap: "$10.8B",  positive: true  },
  { rank: 12, name: "Polkadot",    symbol: "DOT", price: "$9.12",      change: "-0.91%", volume: "$0.4B",   cap: "$11.2B",  positive: false },
  { rank: 13, name: "Uniswap",     symbol: "UNI", price: "$12.37",     change: "+1.08%", volume: "$0.3B",   cap: "$9.3B",   positive: true  },
  { rank: 14, name: "Litecoin",    symbol: "LTC", price: "$87.54",     change: "-0.62%", volume: "$0.5B",   cap: "$6.5B",   positive: false },
  { rank: 15, name: "TRON",        symbol: "TRX", price: "$0.1254",    change: "+0.33%", volume: "$0.7B",   cap: "$10.9B",  positive: true  },
  { rank: 16, name: "Stellar",     symbol: "XLM", price: "$0.1183",    change: "+1.41%", volume: "$0.2B",   cap: "$3.3B",   positive: true  },
  { rank: 17, name: "Monero",      symbol: "XMR", price: "$178.21",    change: "-0.14%", volume: "$0.1B",   cap: "$3.3B",   positive: false },
  { rank: 18, name: "Cosmos",      symbol: "ATOM",price: "$9.67",      change: "+2.89%", volume: "$0.2B",   cap: "$3.8B",   positive: true  },
  { rank: 19, name: "Filecoin",    symbol: "FIL", price: "$6.20",      change: "+5.12%", volume: "$0.3B",   cap: "$3.4B",   positive: true  },
  { rank: 20, name: "Aave",        symbol: "AAVE",price: "$194.87",    change: "+3.40%", volume: "$0.4B",   cap: "$2.9B",   positive: true  },
];

const COIN_COLORS: Record<string, string> = {
  BTC: "#f7931a", ETH: "#627eea", USDT: "#26a17b", BNB: "#f0b90b",
  SOL: "#9945ff", XRP: "#346aa9", USDC: "#2775ca", DOGE: "#c2a633",
  ADA: "#0d1e2d", AVAX: "#e84142", LINK: "#375bd2", DOT: "#e6007a",
  UNI: "#ff007a", LTC: "#a6a9aa", TRX: "#eb0029", XLM: "#000000",
  XMR: "#ff6600", ATOM: "#2e3148", FIL: "#0090ff", AAVE: "#b6509e",
};

export default function MarketsPage() {
  const { t, isRTL } = useLanguage();
  const [search, setSearch] = useState("");
  const rtlFont = isRTL ? { fontFamily: "Arial, Tahoma, sans-serif" } : {};

  const filtered = useMemo(
    () =>
      COINS.filter(
        (c) =>
          c.name.toLowerCase().includes(search.toLowerCase()) ||
          c.symbol.toLowerCase().includes(search.toLowerCase())
      ),
    [search]
  );

  return (
    <div className="min-h-screen bg-black text-white flex flex-col" dir={isRTL ? "rtl" : "ltr"}>
      <PalmXNavbar />

      <main className="flex-1 pt-24 pb-20">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
          {/* Header */}
          <div className="mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3" style={rtlFont}>
              {t.marketsHeading}
            </h1>
            <p className="text-white/50 text-sm" style={rtlFont}>{t.marketsSubtitle}</p>
          </div>

          {/* Search */}
          <div className="relative mb-6 max-w-sm">
            <Search className={`absolute ${isRTL ? "right-3" : "left-3"} top-1/2 -translate-y-1/2 w-4 h-4 text-white/30`} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.marketsSearchPlaceholder}
              className={`w-full bg-white/5 border border-white/10 rounded-xl py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#e2b700]/50 ${isRTL ? "pr-10 pl-4" : "pl-10 pr-4"}`}
              style={rtlFont}
            />
          </div>

          {/* Table */}
          <div className="bg-[#0a0a0a] border border-white/8 rounded-2xl overflow-hidden">
            {/* Table header */}
            <div className="grid grid-cols-[2rem_1fr_1fr_1fr_1fr_7rem] gap-4 px-5 py-3 border-b border-white/8 text-xs font-semibold text-white/30 uppercase tracking-wider">
              <span>#</span>
              <span style={rtlFont}>{t.marketsColName}</span>
              <span className="text-right" style={rtlFont}>{t.marketsColPrice}</span>
              <span className="text-right" style={rtlFont}>{t.marketsCol24h}</span>
              <span className="hidden md:block text-right" style={rtlFont}>{t.marketsColVolume}</span>
              <span className="text-right" style={rtlFont}>{t.marketsColAction}</span>
            </div>

            {/* Rows */}
            {filtered.map((coin) => (
              <div
                key={coin.symbol}
                className="grid grid-cols-[2rem_1fr_1fr_1fr_1fr_7rem] gap-4 items-center px-5 py-4 border-b border-white/5 hover:bg-white/3 transition-colors last:border-0"
              >
                <span className="text-xs text-white/30 font-mono">{coin.rank}</span>

                {/* Name + icon */}
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs text-white flex-shrink-0"
                    style={{ background: COIN_COLORS[coin.symbol] ?? "#333" }}
                  >
                    {coin.symbol.slice(0, 2)}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white truncate">{coin.name}</div>
                    <div className="text-xs text-white/40">{coin.symbol}</div>
                  </div>
                </div>

                {/* Price */}
                <div className="text-right font-mono text-sm text-white">{coin.price}</div>

                {/* 24h change */}
                <div
                  className={`text-right text-sm font-medium flex items-center justify-end gap-1 ${
                    coin.positive ? "text-[#0ecb81]" : "text-[#f6465d]"
                  }`}
                >
                  {coin.positive ? (
                    <TrendingUp className="w-3 h-3 flex-shrink-0" />
                  ) : (
                    <TrendingDown className="w-3 h-3 flex-shrink-0" />
                  )}
                  {coin.change}
                </div>

                {/* Volume */}
                <div className="hidden md:block text-right text-sm text-white/50 font-mono">
                  {coin.volume}
                </div>

                {/* Trade button */}
                <div className="text-right">
                  <Link
                    href={`/trade`}
                    className="inline-block px-4 py-1.5 text-xs font-semibold bg-[#e2b700]/10 hover:bg-[#e2b700]/20 text-[#e2b700] rounded-lg transition-colors border border-[#e2b700]/20"
                    style={rtlFont}
                  >
                    {t.marketsBtnTrade}
                  </Link>
                </div>
              </div>
            ))}

            {filtered.length === 0 && (
              <div className="py-16 text-center text-white/30 text-sm" style={rtlFont}>
                No results found for "{search}"
              </div>
            )}
          </div>
        </div>
      </main>

      <OkxFooter />
    </div>
  );
}
