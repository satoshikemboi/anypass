
import { useLocation } from "react-router-dom";

const PINK = "#E6005C";

const parsePrice = (value) => {
  if (typeof value === "number") return value;

  return Number(String(value || "0").replace(/[^\d.-]/g, "")) || 0;
};

const formatYen = (value) =>
  `¥${Number(value || 0).toLocaleString("ja-JP")}`;

export default function Payment() {
  const { state } = useLocation();

  const selectedTickets = state?.selectedTickets ?? [];

  const ticketTotal = selectedTickets.reduce(
    (sum, ticket) =>
      sum + (ticket.priceNum || parsePrice(ticket.price)) * ticket.seats,
    0
  );

  const feeTotal = selectedTickets.reduce(
    (sum, ticket) =>
      sum +
      (ticket.systemFee || parsePrice(ticket.systemFeeLabel || 220)) *
        ticket.seats,
    0
  );

  const grandTotal = ticketTotal + feeTotal;

  return (
    <div className="min-h-screen bg-gray-100 font-sans px-4 py-6">
      <div className="max-w-xl mx-auto">

        {/* Payment Header */}
        <div className="bg-white rounded-2xl border border-gray-200 px-5 py-7 mb-5 flex flex-col items-center shadow-sm">
          <img
            src="/paypay.png"
            alt="PayPay"
            className="h-10 scale-[1.4] mb-5"
          />

          <h2 className="text-lg font-bold text-gray-900 text-center">
            PayPayでお支払い
          </h2>

          <p className="text-xs text-gray-400 text-center mt-2">
            以下のQRコードをスキャンしてお支払いください。
          </p>
        </div>

        {/* Amount to Pay */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-5 text-center shadow-sm">
          <p className="text-sm text-gray-500 font-medium">
            お支払い金額
          </p>

          <h1
            className="text-3xl font-bold mt-3"
            style={{ color: PINK }}
          >
            {formatYen(grandTotal)}
          </h1>
        </div>

        {/* QR Code */}
        <div className="bg-white rounded-2xl border border-gray-200 px-5 py-7 mb-5 shadow-sm">
          <h3 className="text-base font-bold text-gray-900 text-center mb-2">
            PayPay QRコード
          </h3>

          <p className="text-sm text-gray-500 text-center mb-6 leading-relaxed">
            PayPayアプリを開き、以下のQRコードをスキャンしてください。
          </p>

          <div className="flex justify-center">
            <div className="bg-white border border-gray-100 rounded-2xl p-3 shadow-sm">
              <img
                src="/paypayqr1.png"
                alt="PayPay Payment QR Code"
                className="w-64 h-64 object-contain"
              />
            </div>
          </div>

          <p className="text-xs text-gray-500 text-center mt-5 leading-relaxed">
            QRコードをスキャンして、上記のお支払い金額をご確認のうえ決済してください。
          </p>
        </div>

        {/* Payment Status Notice */}
        <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-start gap-3">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
              style={{ backgroundColor: "#FFF0F5" }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke={PINK}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
              </svg>
            </div>

            <div>
              <h4 className="text-sm font-bold text-gray-800">
                お支払いに関するお知らせ
              </h4>

              <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                お支払い確認後、サポートチームが購入状況を更新いたします。
                ステータスが変更されるまでしばらくお待ちください。
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
