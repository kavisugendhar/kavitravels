import { useState } from "react";

export default function PayButton({ amount = 500 }) {
  const [loading, setLoading] = useState(false);

  const handlePay = async () => {
    if (!window.Razorpay) {
      alert("Razorpay SDK failed to load. Check your connection.");
      return;
    }

    setLoading(true);
    try {
      const apiBase = import.meta.env.VITE_API_URL || "http://localhost:5000";

      const orderRes = await fetch(`${apiBase}/api/create-order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amountInRupees: amount }),
      });
      const order = await orderRes.json();
      if (!orderRes.ok) throw new Error(order.error || "Order creation failed");

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID, // rzp_test_... or rzp_live_...
        amount: order.amount,
        currency: order.currency,
        name: "My Store",
        description: "Order Payment",
        order_id: order.id,
        handler: async (response) => {
          const verifyRes = await fetch(`${apiBase}/api/verify-payment`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(response),
          });
          const data = await verifyRes.json();
          alert(data.verified ? "Payment successful!" : "Payment verification failed.");
        },
        prefill: {
          name: "Test User",
          email: "test@example.com",
          contact: "9999999999",
        },
        theme: { color: "#3399cc" },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", (res) => {
        alert(res.error?.description || "Payment failed");
      });
      rzp.open();
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button onClick={handlePay} disabled={loading}>
      {loading ? "Starting checkout..." : `Pay ₹${amount}`}
    </button>
  );
}