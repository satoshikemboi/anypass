import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const PINK = "#E84060";

const fmt = (num) => `¥${Number(num || 0).toLocaleString("ja-JP")}`;

const parsePrice = (val) => {
  if (typeof val === "number") return val;
  if (typeof val === "string") return Number(val.replace(/[^0-9]/g, ""));
  return 0;
};

function LinkIcon({ size = 18, color = "#9CA3AF" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
      aria-hidden="true"
    >
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

function IdIcon({ size = 18, color = "#9CA3AF" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M5 21a7 7 0 0 1 14 0" />
    </svg>
  );
}

const linkInstructions = [
  {
    title: "PayPayアプリを開く",
    description: "PayPayアプリを起動してください。",
  },
  {
    title: "送る・受け取るを選択",
    description: "ホーム画面から「送る・受け取る」をタップします。",
  },
  {
    title: "送金情報を入力",
    description: "「送る」を選択し、上記に表示された合計金額を入力してください。",
  },
  {
    title: "リンクを作成",
    description:
      "連絡先を選択する代わりに、「リンクを作成」または「受け取りリンクを作成」を選択します。",
  },
  {
    title: "リンクをコピーして送信",
    description:
      "作成されたPayPayリンクをコピーして、上の入力欄に貼り付けてください。",
  },
];

const idInstructions = [
  {
    title: "PayPayアプリを開く",
    description: "PayPayアプリを起動してください。",
  },
  {
    title: "アカウントへ移動",
    description: "画面右下の「アカウント」をタップします。",
  },
  {
    title: "アカウント詳細を開く",
    description: "「詳細」または「アカウント情報」を開きます。",
  },
  {
    title: "PayPay IDを確認",
    description: "アカウント情報に表示されているPayPay IDを確認してください。",
  },
  {
    title: "PayPay IDをコピーして送信",
    description: "確認したPayPay IDをコピーし、上の入力欄に貼り付けてください。",
  },
];

function InstructionCard({ title, items }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 px-5 py-6 shadow-sm">
      <h3 className="text-[16px] font-bold text-gray-900 underline underline-offset-4 mb-7">
        {title}
      </h3>

      <div className="relative">
        <div
          className="absolute left-[15px] top-4 bottom-7 w-px"
          style={{ backgroundColor: "#F1D5DB" }}
        />
        <div className="space-y-7">
          {items.map((item, index) => (
            <div key={index} className="relative flex gap-4">
              <div
                className="relative z-10 w-[31px] h-[31px] rounded-full flex items-center justify-center shrink-0 text-[13px] font-bold"
                style={{
                  backgroundColor: "#FFF0F3",
                  color: PINK,
                  border: "1px solid #F9D9E0",
                }}
              >
                {index + 1}
              </div>
              <div className="pt-0.5 flex-1">
                <h4 className="text-[14px] font-bold text-gray-900">
                  {item.title}
                </h4>
                <p className="text-[13px] text-gray-500 mt-1.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-7 rounded-xl bg-gray-50 p-4">
        <p className="text-[12px] text-gray-500 leading-relaxed">
          <span className="font-bold text-gray-700">ご注意：</span>
          PayPayアプリのバージョンによって、画面やメニューの名称が異なる場合があります。
        </p>
      </div>
    </div>
  );
}

function PaymentContent({
  activeTab,
  setActiveTab,
  loading,
  errorMsg,
  paypayPaymentLink,
  setPaypayPaymentLink,
  paypayId,
  setPaypayId,
  handlePreSubmit,
}) {
  const isLink = activeTab === "link";
  const value = isLink ? paypayPaymentLink : paypayId;

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-200 px-5 pt-7 pb-6 mb-5 flex flex-col items-center shadow-sm">
        <img
          src="/paypay.png"
          alt="PayPay"
          className="h-10 scale-[1.4] mb-5"
        />
        <h2 className="text-[18px] font-bold text-gray-900 text-center leading-snug">
          お支払い情報をご入力ください。
        </h2>
        <p className="text-[12px] text-gray-400 text-center mt-2 leading-relaxed">
          PayPay IDまたはお支払いリンクを送信してください。
        </p>
      </div>

      <div className="flex rounded-xl bg-gray-200 p-1 mb-5">
        <button
          type="button"
          onClick={() => setActiveTab("id")}
          className="flex-1 rounded-lg py-3 text-[13px] font-bold transition-all"
          style={
            !isLink
              ? { backgroundColor: PINK, color: "#FFFFFF", boxShadow: "0 1px 3px rgba(0,0,0,.12)" }
              : { color: "#6B7280" }
          }
        >
          PayPay ID
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("link")}
          className="flex-1 rounded-lg py-3 text-[13px] font-bold transition-all"
          style={
            isLink
              ? { backgroundColor: PINK, color: "#FFFFFF", boxShadow: "0 1px 3px rgba(0,0,0,.12)" }
              : { color: "#6B7280" }
          }
        >
          支払いリンク
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 px-5 pt-6 pb-6 mb-5 shadow-sm">
        <p className="text-[14px] text-gray-500 mb-5 leading-relaxed">
          {isLink
            ? "PayPayのお支払いリンクを作成して、以下に貼り付けてください。"
            : "PayPayアプリで確認したPayPay IDを入力してください。"}
        </p>

        <label className="block text-[14px] font-bold text-gray-900 mb-3">
          {isLink ? "PayPay決済リンク" : "PayPay ID"}
        </label>

        <div
          className="flex items-center gap-3 w-full rounded-xl px-4 border-[1.5px] transition-colors"
          style={{
            borderColor: value ? PINK : "#E5E7EB",
            backgroundColor: loading ? "#F9FAFB" : "#FFFFFF",
          }}
        >
          {isLink ? (
            <LinkIcon color={PINK} />
          ) : (
            <IdIcon color={PINK} />
          )}
          <input
            type={isLink ? "url" : "text"}
            inputMode={isLink ? "url" : "text"}
            autoComplete={isLink ? "url" : "off"}
            placeholder={isLink ? "https://pay.paypay.ne.jp/..." : "your_paypay_id"}
            value={value}
            disabled={loading}
            onChange={(e) =>
              isLink
                ? setPaypayPaymentLink(e.target.value)
                : setPaypayId(e.target.value)
            }
            className="w-full py-4 text-[14px] text-gray-800 placeholder-gray-400 outline-none bg-transparent min-w-0"
          />
        </div>

        <p className="text-[11px] text-gray-400 mt-3 leading-relaxed">
          {isLink
            ? "作成したPayPayリンクをコピーして、こちらに貼り付けてください。"
            : "ご自身のPayPay IDを入力してください。"}
        </p>

        <div className="flex gap-3 mt-5 rounded-xl p-3.5 bg-[#FFF5F7]">
          <div className="shrink-0 mt-0.5" style={{ color: PINK }}>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v4" />
              <path d="M12 16h.01" />
            </svg>
          </div>
          <p className="text-[12px] text-gray-600 leading-relaxed">
            {isLink
              ? "送信前に、PayPayアプリで作成したリンクと金額をご確認ください。"
              : "入力したPayPay IDに間違いがないことをご確認ください。"}
            送信後、決済状況をご確認いただけます。
          </p>
        </div>

        {errorMsg && (
          <p className="text-xs text-red-500 font-medium mt-3 leading-relaxed">
            {errorMsg}
          </p>
        )}

        <button
          onClick={handlePreSubmit}
          disabled={!value.trim() || loading}
          className="w-full mt-5 py-4 rounded-xl text-white text-[14px] font-bold tracking-wide transition-all duration-200 hover:opacity-90 active:scale-[0.99]"
          style={{
            backgroundColor: PINK,
            opacity: value.trim() && !loading ? 1 : 0.4,
            cursor: value.trim() && !loading ? "pointer" : "not-allowed",
          }}
        >
          {loading
            ? "送信中..."
            : isLink
              ? "決済リンクを送信する"
              : "PayPay IDを送信する"}
        </button>
      </div>

      <InstructionCard
        title={isLink ? "PayPay決済リンクの作成方法" : "PayPay IDの確認方法"}
        items={isLink ? linkInstructions : idInstructions}
      />
    </>
  );
}

export default function Payment() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const selectedTickets = state?.selectedTickets ?? [];

  const ticketTotal = selectedTickets.reduce(
    (sum, t) => sum + (t.priceNum || parsePrice(t.price)) * t.seats,
    0
  );

  const feeTotal = selectedTickets.reduce(
    (sum, t) =>
      sum + (t.systemFee || parsePrice(t.systemFeeLabel || 220)) * t.seats,
    0
  );

  const grandTotal = ticketTotal + feeTotal;

  const [activeTab, setActiveTab] = useState("id");
  const [paypayPaymentLink, setPaypayPaymentLink] = useState("");
  const [paypayId, setPaypayId] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const submittedValue =
    activeTab === "link" ? paypayPaymentLink.trim() : paypayId.trim();

  function handlePreSubmit() {
    if (!submittedValue) {
      setErrorMsg(
        activeTab === "link"
          ? "PayPay決済リンクを入力してください。"
          : "PayPay IDを入力してください。"
      );
      return;
    }

    if (activeTab === "link") {
      try {
        const url = new URL(submittedValue);
        if (url.protocol !== "https:" && url.protocol !== "http:") {
          throw new Error("Invalid URL");
        }
      } catch {
        setErrorMsg("有効なPayPay決済リンクを入力してください。");
        return;
      }
    } else if (!/^[a-zA-Z0-9_-]{5,15}$/.test(submittedValue)) {
      setErrorMsg("有効なPayPay IDを入力してください（5〜15文字の英数字、-、_）。");
      return;
    }

    setErrorMsg("");
    setShowModal(true);
  }

  async function handleConfirmSubmit() {
    setShowModal(false);
    setLoading(true);
    setErrorMsg("");

    const paymentMethod = activeTab;
    const value = submittedValue;

    const paymentPayload = {
      paymentMethod,
      tickets: selectedTickets,
      ...(paymentMethod === "link"
        ? { paypayPaymentLink: value }
        : { paypayId: value }),
    };

    try {
      const res = await fetch(
        "https://anypass.onrender.com/api/payments/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(paymentPayload),
        }
      );

      if (!res.ok) {
        throw new Error(`Server responded with status: ${res.status}`);
      }

      navigate("/payment-waiting", {
        state: {
          paymentMethod,
          ...(paymentMethod === "link"
            ? { paypayPaymentLink: value }
            : { paypayId: value }),
          tickets: selectedTickets,
          grandTotal,
        },
      });
    } catch (err) {
      console.error("Error submitting PayPay payment details:", err);
      setErrorMsg(
        "決済処理サーバーへの接続に失敗しました。もう一度お試しください。"
      );
    } finally {
      setLoading(false);
    }
  }

  const contentProps = {
    activeTab,
    setActiveTab,
    loading,
    errorMsg,
    paypayPaymentLink,
    setPaypayPaymentLink,
    paypayId,
    setPaypayId,
    handlePreSubmit,
  };

  return (
    <div className="bg-gray-100 min-w-full min-h-screen font-sans relative">
      {/* Mobile / Tablet */}
      <div className="lg:hidden p-4 max-w-xl mx-auto pb-10">
        <PaymentContent {...contentProps} />
      </div>

      {/* Desktop */}
      <div className="hidden lg:block max-w-[640px] mx-auto px-5 py-10">
        <PaymentContent {...contentProps} />
      </div>

      {/* Confirmation Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden p-6">
            <div className="flex items-center gap-3 border-b border-gray-100 pb-4 mb-5">
              <img
                src="/paypaylogo.png"
                alt="PayPay"
                className="h-8"
              />
              <h3 className="text-[16px] font-bold text-gray-800">
                お申し込み内容の確認
              </h3>
            </div>

            <div className="mb-5">
              <p className="text-[12px] font-semibold text-gray-500 mb-2">
                {activeTab === "link" ? "PayPay決済リンク" : "PayPay ID"}
              </p>
              <div className="flex items-start gap-2 bg-gray-50 border border-gray-200 rounded-xl p-3">
                {activeTab === "link" ? (
                  <LinkIcon color={PINK} />
                ) : (
                  <IdIcon color={PINK} />
                )}
                <p className="text-[13px] text-gray-700 break-all leading-relaxed">
                  {submittedValue}
                </p>
              </div>
            </div>

            <div className="mb-5">
              <p className="text-[12px] font-semibold text-gray-500 mb-1">
                お支払い合計（税込）
              </p>
              <p className="text-[28px] font-bold" style={{ color: PINK }}>
                {fmt(grandTotal)}
              </p>
            </div>

            <div className="bg-[#FFF5F7] rounded-xl p-4 mb-6">
              <p className="text-[12px] text-gray-600 leading-relaxed">
                <span className="font-bold" style={{ color: PINK }}>
                  ご確認ください
                </span>
                <br />
                送信する情報と合計金額に間違いがないことをご確認ください。
                送信後は、決済状況を別途ご確認ください。
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setShowModal(false)}
                disabled={loading}
                className="w-full py-3 rounded-xl border border-gray-200 text-gray-600 text-[13px] font-bold hover:bg-gray-50 transition-colors"
              >
                戻る
              </button>
              <button
                onClick={handleConfirmSubmit}
                disabled={loading}
                className="w-full py-3 rounded-xl text-white text-[13px] font-bold hover:opacity-90 transition-opacity"
                style={{ backgroundColor: PINK }}
              >
                確認して送信
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
