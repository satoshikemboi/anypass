
import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    paymentMethod: {
      type: String,
      enum: ["id", "link"],
      required: true,
    },

    paypayId: {
      type: String,
      trim: true,
      required: function () {
        return this.paymentMethod === "id";
      },
    },

    paypayPaymentLink: {
      type: String,
      trim: true,
      required: function () {
        return this.paymentMethod === "link";
      },
    },

    tickets: [
      {
        _id: { type: String, required: true },
        artist: String,
        event: String,
        venue: String,
        date: String,
        price: String,
        priceNum: Number,
        seats: Number,
        seatType: String,
        seatUnit: String,
        systemFee: Number,
      },
    ],

    status: {
      type: String,
      enum: ["pending", "completed", "expired"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Payment", paymentSchema);
