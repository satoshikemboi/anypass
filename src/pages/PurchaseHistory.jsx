
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const PINK = "#E84060";
const BLUE = "#4A8AF4";
const DARK = "#1F1F1F";

function BackIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#888888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#888888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function ReceiptIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={PINK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 2v20l3-2 2.5 2L12 20l2.5 2L17 20l3 2V2l-3 2-2.5-2L12 4 9.5 2 7 4 4 2z" />
      <line x1="8" y1="9" x2="16" y2="9" />
      <line x1="8" y1="13" x2="14" y2="13" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#999999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#999999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="17" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function TicketIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={BLUE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      <line x1="9" y1="9" x2="9" y2="15" />
    </svg>
  );
}

/* ── Purchase data ─────────────────────────────────────── */

const initialPurchases = [
  {
    id: "purchase-001",
    artist: "MRS. GREEN APPLE",
    event: "Mrs. GREEN APPLE DOME TOUR 2026",
    venue: "東京ドーム",
    location: "東京都",
    date: "2026年7月5日（日）",
    time: "15:00 開場 / 18:00 開演",
    price: "¥16,500",
    seats: 2,
    seatType: "指定席",
    purchaseDate: "2026年6月10日",
    orderNumber: "MGA-2026-001",
    status: "購入済み",
  },
  {
    id: "purchase-002",
    artist: "YOASOBI",
    event: "YOASOBI ARENA TOUR 2026",
    venue: "さいたまスーパーアリーナ",
    location: "埼玉県",
    date: "2026年6月20日（土）",
    time: "16:00 開場 / 18:00 開演",
    price: "¥12,800",
    seats: 2,
    seatType: "アリーナ席",
    purchaseDate: "2026年5月28日",
    orderNumber: "YOA-2026-002",
    status: "購入済み",
  },
  {
    id: "purchase-003",
    artist: "Ado",
    event: "Ado JAPAN TOUR 2026",
    venue: "大阪城ホール",
    location: "大阪府",
    date: "2026年5月16日（土）",
    time: "16:30 開場 / 18:30 開演",
    price: "¥9,900",
    seats: 1,
    seatType: "指定席",
    purchaseDate: "2026年4月22日",
    orderNumber: "ADO-2026-003",
    status: "購入済み",
  },
];

/* ── Purchase card ─────────────────────────────────────── */

function PurchaseCard({ purchase }) {
  return (
    <div className="border border-gray-200 rounded-lg p-4 mb-3 bg-white">

      {/* Artist and status */}
      <div className="flex items-center justify-between mb-2">
        <p className="text-[12px] font-semibold" style={{ color: PINK }}>
          {purchase.artist}
        </p>

        <span
          className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
          style={{
            backgroundColor: "#EAF7EE",
            color: "#1E9E4C",
          }}
        >
          ✓ {purchase.status}
        </span>
      </div>

      {/* Event name */}
      <h2 className="text-[15px] font-bold leading-snug mb-3" style={{ color: DARK }}>
        {purchase.event}
      </h2>

      {/* Venue */}
      <div className="flex items-center gap-2 mb-2">
        <MapPinIcon />
        <span className="text-[12px] text-gray-500">
          {purchase.venue}・{purchase.location}
        </span>
      </div>

      {/* Date and time */}
      <div className="flex items-center gap-2 mb-3">
        <CalendarIcon />
        <span className="text-[12px] text-gray-500">
          {purchase.date} / {purchase.time}
        </span>
      </div>

      <div className="border-t border-gray-100 my-3" />

      {/* Price */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-[12px] text-gray-500">
          チケット料金
        </span>

        <span className="text-[19px] font-bold" style={{ color: PINK }}>
          {purchase.price}
          <span className="text-[11px] font-normal text-gray-400">
            {" "} / 枚
          </span>
        </span>
      </div>

      <div className="border-t border-gray-100 my-3" />

      {/* Ticket information */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <TicketIcon />
          <span className="text-[12px] text-gray-600">
            {purchase.seatType}
          </span>
        </div>

        <span className="text-[12px] text-gray-600">
          {purchase.seats}枚
        </span>
      </div>

      {/* Purchase date */}
      <div className="flex justify-between items-center mb-2">
        <span className="text-[12px] text-gray-400">
          購入日
        </span>
        <span className="text-[12px] text-gray-600">
          {purchase.purchaseDate}
        </span>
      </div>

      {/* Order number */}
      <div className="flex justify-between items-center">
        <span className="text-[12px] text-gray-400">
          注文番号
        </span>
        <span className="text-[11px] text-gray-500 font-medium">
          {purchase.orderNumber}
        </span>
      </div>

    </div>
  );
}

/* ── Purchase history page ─────────────────────────────── */

function PurchaseHistory() {
  const navigate = useNavigate();

  const [purchases] = useState(initialPurchases);

  return (
    <div className="min-h-screen pt-4 pb-8 font-sans max-w-100 mx-auto px-3">

      {/* Header */}
      <div className="flex items-center justify-between px-1 mb-4">
        <button
          onClick={() => navigate(-1)}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 transition-colors"
          aria-label="戻る"
        >
          <BackIcon />
        </button>

        <h1 className="text-[15px] font-semibold" style={{ color: DARK }}>
          購入履歴
        </h1>

        <Link
          to="/tickets"
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 transition-colors"
          aria-label="閉じる"
        >
          <CloseIcon />
        </Link>
      </div>

      {purchases.length === 0 ? (
        <div className="bg-white rounded-lg border shadow-lg border-gray-200 px-6 py-10 flex flex-col items-center text-center">

          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
            style={{ backgroundColor: "#FDEBEF" }}
          >
            <ReceiptIcon />
          </div>

          <p className="text-[14px] font-semibold mb-2" style={{ color: DARK }}>
            購入履歴はまだありません
          </p>

          <p className="text-[13px] text-gray-500 leading-relaxed mb-6">
            チケットを購入すると、
            <br />
            購入履歴がここに表示されます。
          </p>

          <Link
            to="/tickets"
            className="w-full text-white text-[14px] font-medium py-3 rounded transition-opacity hover:opacity-90"
            style={{ backgroundColor: PINK }}
          >
            チケットを探す
          </Link>
        </div>
      ) : (
        <div>

          {/* History heading */}
          <div className="flex items-center justify-between px-1 mb-3">
            <p className="text-[13px] font-semibold leading-none" style={{ color: BLUE }}>
              【購入履歴】
            </p>

            <span className="text-[11px] text-gray-400">
              全{purchases.length}件
            </span>
          </div>

          {/* Purchase list */}
          {purchases.map((purchase) => (
            <PurchaseCard
              key={purchase.id}
              purchase={purchase}
            />
          ))}

          <p className="text-[11px] text-center text-gray-400 mt-5">
            ご利用ありがとうございます。
          </p>

        </div>
      )}

    </div>
  );
}

export default PurchaseHistory;
