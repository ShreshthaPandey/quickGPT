import Stripe from "stripe";
import Transaction from "../models/Transactions.js";
import User from "../models/User.js";

export const stripeWebhooks = async (req, res) => {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const sig = req.headers['stripe-signature'];

  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (error) {
    return res.status(400).send(`Webhook Error: ${error.message}`);
  }

  try {
    switch (event.type) {
      case 'payment_intent.succeeded': {
        const paymentIntent = event.data.object;
        const sessionList = await stripe.checkout.sessions.list({
          payment_intent: paymentIntent.id,
        });

        const session = sessionList.data[0];
        const { transactionId, appId } = session.metadata;

        if (appId === 'quickgpt') {
          const transaction = await Transaction.findOne({ _id: transactionId, isPaid: false });
          if (!transaction) return res.json({ received: true, message: "Transaction already processed or not found" });

          // update user credits
          await User.updateOne({ _id: transaction.userID }, { $inc: { credits: transaction.credits } });

          // mark transaction as paid
          transaction.isPaid = true;
          await transaction.save();

          return res.json({ received: true });
        } else {
          return res.json({ received: true, message: "ignored event: invalid app" });
        }
      }
      default:
        console.log("Unhandled event type:", event.type);
        return res.json({ received: true });
    }
  } catch (error) {
    console.log("Webhook processing error:", error);
    return res.status(500).send("Internal server error");
  }
};
