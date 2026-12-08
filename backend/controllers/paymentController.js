
import Payment from "../models/Payment.js";
import axios from "axios";

export const submitPayment = async (req, res) => {
  console.log("=== POST /api/payments/submit route hit ===");

  try {
    const {
      paymentMethod,
      paypayPaymentLink,
      paypayId,
      tickets,
    } = req.body;

    // Validate payment method
    if (!["id", "link"].includes(paymentMethod)) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid PayPay payment method.",
      });
    }

    // Validate PayPay ID or payment link
    if (paymentMethod === "id") {
      if (
        typeof paypayId !== "string" ||
        !/^[a-zA-Z0-9_-]{5,15}$/.test(paypayId.trim())
      ) {
        return res.status(400).json({
          success: false,
          message: "Please enter a valid PayPay ID.",
        });
      }
    }

    if (paymentMethod === "link") {
      if (
        typeof paypayPaymentLink !== "string" ||
        !paypayPaymentLink.trim()
      ) {
        return res.status(400).json({
          success: false,
          message: "PayPay payment link is required.",
        });
      }

      try {
        const url = new URL(paypayPaymentLink.trim());

        if (url.protocol !== "https:") {
          throw new Error("Invalid protocol");
        }
      } catch {
        return res.status(400).json({
          success: false,
          message: "Please enter a valid HTTPS payment link.",
        });
      }
    }

    // Validate tickets
    if (!Array.isArray(tickets) || tickets.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No tickets provided for this purchase.",
      });
    }

    // Prepare payment data
    const paymentData = {
      paymentMethod,
      tickets,
      status: "pending",
    };

    if (paymentMethod === "id") {
      paymentData.paypayId = paypayId.trim();
    } else {
      paymentData.paypayPaymentLink = paypayPaymentLink.trim();
    }

    // Save payment
    const newPayment = await Payment.create(paymentData);

    console.log(
      `Payment saved successfully. ID: ${newPayment._id}`
    );

    // Format ticket information
    const ticketText = tickets
      .map((ticket, index) => {
        const price = Number(
          String(ticket.price || "0").replace(/[¥,]/g, "")
        );

        const systemFee = Number(ticket.systemFee || 0);
        const quantity = Number(ticket.seats || 1);

        const totalAmount = price * quantity + systemFee;

        return [
          `🎫 Ticket ${index + 1}`,
          `Event: ${ticket.event || "N/A"}`,
          `Artist: ${ticket.artist || "N/A"}`,
          `Venue: ${ticket.venue || "N/A"}`,
          `Date: ${ticket.date || "N/A"}`,
          `Seat Type: ${ticket.seatType || "N/A"}`,
          `Number of tickets: ${quantity}`,
          `Price per ticket: ¥${price.toLocaleString()}`,
          `System fee: ¥${systemFee.toLocaleString()}`,
          `Total amount: ¥${totalAmount.toLocaleString()}`,
        ].join("\n");
      })
      .join("\n\n");

    // Prepare Telegram notification
    const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
    const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

    let telegramSent = false;

    if (botToken && chatId) {
      const paymentDetails =
        paymentMethod === "id"
          ? `PayPay ID:\n${paypayId.trim()}`
          : `PayPay Payment Link:\n${paypayPaymentLink.trim()}`;

      const methodLabel =
        paymentMethod === "id" ? "PAYPAY ID" : "PAYPAY PAYMENT LINK";

      const telegramMessage =
        `💰 NEW PAYPAY PAYMENT SUBMISSION\n\n` +
        `Payment ID: ${newPayment._id}\n` +
        `Payment Method: ${methodLabel}\n\n` +
        `${paymentDetails}\n\n` +
        `${ticketText}`;

      try {
        await axios.post(
          `https://api.telegram.org/bot${botToken}/sendMessage`,
          {
            chat_id: chatId,
            text: telegramMessage,
          },
          {
            timeout: 10000,
          }
        );

        telegramSent = true;
        console.log("Payment details sent to Telegram.");
      } catch (telegramError) {
        console.error(
          "Telegram notification failed:",
          telegramError.response?.data || telegramError.message
        );
      }
    } else {
      console.warn("Telegram credentials are missing.");
    }

    return res.status(200).json({
      success: true,
      message:
        paymentMethod === "id"
          ? "PayPay ID received successfully."
          : "PayPay payment link received successfully.",
      paymentId: newPayment._id,
      paymentMethod,
      telegramSent,
    });
  } catch (err) {
    console.error(
      "Error submitting PayPay payment:",
      err.response?.data || err.message
    );

    return res.status(500).json({
      success: false,
      message: "Failed to submit PayPay payment.",
      error: err.message,
    });
  }
};
