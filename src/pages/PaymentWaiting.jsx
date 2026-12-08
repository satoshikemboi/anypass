
import { useLocation } from "react-router-dom";

const PINK = "#E84060";

function LoadingSpinner() {
  return (
    <div className="relative flex items-center justify-center w-20 h-20">
      <div
        className="absolute inset-0 rounded-full border-[3px] animate-spin"
        style={{
          borderColor: "#FCE1E7",
          borderTopColor: PINK,
          animationDuration: "1.2s",
        }}
      />

      <div className="w-12 h-12 rounded-full bg-[#FFF0F3] flex items-center justify-center">
        <svg
          width="23"
          height="23"
          viewBox="0 0 24 24"
          fill="none"
          stroke={PINK}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 10h18" />
        </svg>
      </div>
    </div>
  );
}

function TicketIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke={PINK}
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 9a3 3 0 0 0 0 6v3a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3a3 3 0 0 0 0-6V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z" />
      <path d="M13 5v2M13 11v2M13 17v2" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#16A36A"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export default function PaymentWaiting() {
  const { state } = useLocation();

  const tickets = state?.tickets ?? [];

  const ticketCount = tickets.reduce(
    (sum, ticket) => sum + Number(ticket.seats || 1),
    0
  );

  return (
    <div className="min-h-screen bg-gray-100 font-sans">

      {/* モバイル */}

      <div className="lg:hidden px-4 py-5 max-w-xl mx-auto">

        <WaitingContent ticketCount={ticketCount} />

      </div>

      {/* デスクトップ */}

      <div className="hidden lg:block max-w-[640px] mx-auto px-5 py-12">

        <WaitingContent ticketCount={ticketCount} />

      </div>

    </div>
  );
}

function WaitingContent({ ticketCount }) {
  return (
    <>

      {/* メインの確認カード */}

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm px-6 pt-10 pb-9 flex flex-col items-center text-center">

        {/* PayPay ロゴ */}

        <img
          src="/paypay.png"
          alt="PayPay"
          className="h-9 object-contain mb-9"
        />

        {/* 読み込みアニメーション */}

        <LoadingSpinner />

        {/* ステータス */}

        <div className="mt-7">

          <div className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 bg-[#FFF0F3] mb-4">

            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: PINK }}
            />

            <span
              className="text-[11px] font-bold tracking-wide"
              style={{ color: PINK }}
            >
              お支払い内容を確認中
            </span>

          </div>

          <h1 className="text-[21px] font-bold text-gray-900 leading-snug">
            そのまましばらくお待ちください
          </h1>

          <p className="text-[14px] text-gray-500 mt-3 leading-relaxed">
            お支払い情報を受け付けました。
            現在、お支払いの確認を行っておりますので、
            完了までしばらくお待ちください。
          </p>

        </div>

        {/* 区切り線 */}

        <div className="w-full border-t border-gray-100 my-7" />

        {/* 確認に関する情報 */}

        <div className="w-full text-left space-y-5">

          <div className="flex gap-3 items-start">

            <div className="w-10 h-10 rounded-full bg-[#FFF0F3] flex items-center justify-center shrink-0">

              <ShieldIcon />

            </div>

            <div className="flex-1">

              <h3 className="text-[14px] font-bold text-gray-900">
                お支払いの確認
              </h3>

              <p className="text-[12px] text-gray-500 mt-1 leading-relaxed">
                ご提出いただいたお支払い情報を担当チームが確認しております。
                確認が完了するまで、今しばらくお待ちください。
              </p>

            </div>

          </div>

          <div className="flex gap-3 items-start">

            <div className="w-10 h-10 rounded-full bg-[#FFF0F3] flex items-center justify-center shrink-0">

              <TicketIcon />

            </div>

            <div className="flex-1">

              <h3 className="text-[14px] font-bold text-gray-900">
                チケットのお渡し
              </h3>

              <p className="text-[12px] text-gray-500 mt-1 leading-relaxed">
                お支払いの確認が正常に完了しましたら、
                チケットをお客様のアカウントへお渡しいたします。
              </p>

            </div>

          </div>

        </div>

        {/* チケット枚数 */}

        <div className="w-full mt-7 rounded-xl bg-gray-50 border border-gray-100 p-4 flex items-center justify-between">

          <div className="flex items-center gap-2">

            <TicketIcon />

            <span className="text-[13px] font-medium text-gray-600">
              お申し込みチケット枚数
            </span>

          </div>

          <span className="text-[15px] font-bold text-gray-900">
            {ticketCount}枚
          </span>

        </div>

      </div>

      {/* 下部のお知らせ */}

      <div className="mt-4 bg-white rounded-xl border border-gray-200 px-5 py-5 text-center">

        <p className="text-[13px] font-semibold text-gray-800">
          ご理解とご協力ありがとうございます。
        </p>

        <p className="text-[12px] text-gray-400 mt-1.5 leading-relaxed">
          お支払いの確認が完了するまで、このページを開いたままにしてください。
          確認が完了するまでは、チケットの確定とはなりませんのでご了承ください。
        </p>

      </div>

      {/* フッター */}

      <div className="py-6 text-center">

        <p className="text-[11px] text-gray-400">
          AnyPASS · 安全なお支払い確認
        </p>

      </div>

    </>
  );
}
