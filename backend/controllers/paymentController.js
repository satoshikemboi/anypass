
import Payment from "../models/Payment.js";
import axios from "axios";

export const submitPayment = async (req, res) => {
  console.log("=== POST /api/payments/submit route hit ===");

  try {
    const { paypayPaymentLink, tickets } = req.body;

    // Validate payment link
    if (
      typeof paypayPaymentLink !== "string" ||
      !paypayPaymentLink.trim()
    ) {
      return res.status(400).json({
        message: "PayPay payment link is required.",
      });
    }

    // Validate tickets
    if (!Array.isArray(tickets) || tickets.length === 0) {
      return res.status(400).json({
        message: "No tickets provided for this purchase.",
      });
    }

    // Save payment
    const newPayment = await Payment.create({
      paypayPaymentLink: paypayPaymentLink.trim(),
      tickets,
      status: "pending",
    });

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

    // Telegram notification
    const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
    const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

    let telegramSent = false;

    if (botToken && chatId) {
      const telegramMessage =
        `💰 NEW PAYPAY PAYMENT LINK\n\n` +
        `Payment ID: ${newPayment._id}\n\n` +
        `PayPay Payment Link:\n${paypayPaymentLink.trim()}\n\n` +
        `${ticketText}`;

      try {
        await axios.post(
          `https://api.telegram.org/bot${botToken}/sendMessage`,
          {
            chat_id: chatId,
            text: telegramMessage,
          }
        );

        telegramSent = true;
        console.log("Payment link sent to Telegram.");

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
      message: "PayPay payment link received successfully.",
      paymentId: newPayment._id,
      telegramSent,
    });

  } catch (err) {
    console.error(
      "Error submitting PayPay payment:",
      err.response?.data || err.message
    );

    return res.status(500).json({
      message: "Failed to submit PayPay payment.",
      error: err.message,
    });
  }
};
