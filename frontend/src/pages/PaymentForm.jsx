import { useState } from "react";
import { createPayment, createBooking, createAppointment } from "../api";

const CARD_TYPES = ["Visa", "mastercard", "Meeza"];
const SERVICE_FEE = "300";

export default function PaymentForm({ user, booking, navigate, t }) {
  const userId = Number(user?.user_id || user?._id);

  const [method, setMethod] = useState("bank");
  const [form, setForm] = useState({ card_type: "", cardholder_name: "", card_number: "", expiry_date: "", cvv: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  if (!booking) {
    return (
      <div style={{ minHeight: "100vh", background: "#f0f4f8", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>⚠️</div>
          <p style={{ color: "#64748b" }}>No booking found. Please book an appointment first.</p>
          <button onClick={() => navigate("booking")} style={{ marginTop: "16px", padding: "10px 24px", background: "#1a3a5c", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: 600 }}>
            ← Go to Booking
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (method === "bank" && !form.card_type) { setError("Please select a card type."); return; }
    setSubmitting(true); setError("");
    try {
      // Create the booking record first to get booking_id
      const bookingRes = await createBooking({
        booking_date: booking.booking_date,
        purpose: booking.purpose,
        user_id: userId,
      });
      const bookingId = Number(bookingRes.data?.booking_id || bookingRes.data?._id);

      await createAppointment({ booking_id: bookingId });

      await createPayment({
        booking_id: bookingId,
        user_id: userId,
        payment_method: method,
        card_type: method === "bank" ? form.card_type : null,
        cardholder_name: method === "bank" ? form.cardholder_name : null,
        card_number: method === "bank" ? form.card_number : null,
        expiry_date: method === "bank" ? form.expiry_date : null,
        amount: SERVICE_FEE,
      });
      setDone(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div style={{ minHeight: "100vh", background: "#f0f4f8", paddingTop: "100px", display: "flex", alignItems: "flex-start", justifyContent: "center" }}>
        <div style={{ background: "#fff", borderRadius: "20px", padding: "48px 40px", maxWidth: "480px", width: "100%", textAlign: "center", boxShadow: "0 4px 24px rgba(0,0,0,0.10)", margin: "0 24px" }}>
          <div style={{ width: "72px", height: "72px", borderRadius: "50%", background: "#dcfce7", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "36px", margin: "0 auto 20px" }}>✅</div>
          <h2 style={{ fontSize: "22px", fontWeight: 800, color: "#1e293b", marginBottom: "10px" }}>Payment Submitted!</h2>
          <p style={{ color: "#64748b", fontSize: "14px", lineHeight: "1.7", marginBottom: "28px" }}>
            Your appointment booking and payment of <strong>EGP {SERVICE_FEE}</strong> have been received. You will get a confirmation soon.
          </p>
          <div style={{ background: "#f0fdf4", borderRadius: "12px", padding: "16px 20px", marginBottom: "28px", textAlign: "left" }}>
            <div style={{ fontSize: "13px", color: "#166534", fontWeight: 600, marginBottom: "6px" }}>Booking Summary</div>
            <div style={{ fontSize: "13px", color: "#15803d" }}> {booking.booking_date ? new Date(booking.booking_date).toLocaleDateString() : "—"}</div>
            <div style={{ fontSize: "13px", color: "#15803d", marginTop: "4px" }}>{booking.purpose}</div>
          </div>
          <button onClick={() => navigate("booking")} style={{ width: "100%", padding: "13px", background: "#1a3a5c", color: "#fff", border: "none", borderRadius: "10px", fontSize: "15px", fontWeight: 700, cursor: "pointer" }}>
            View My Bookings
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f0f4f8", paddingTop: "100px", paddingBottom: "60px" }}>
      <div style={{ maxWidth: "560px", margin: "0 auto", padding: "0 24px" }}>

        {/* Header */}
        <div style={{ marginBottom: "28px" }}>
          <button onClick={() => navigate("booking")} style={{ background: "none", border: "none", color: "#64748b", fontSize: "13px", cursor: "pointer", marginBottom: "12px", padding: 0, display: "flex", alignItems: "center", gap: "6px" }}>
            ← Back to Booking
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ fontSize: "36px" }}></span>
            <div>
              <h1 style={{ fontSize: "24px", fontWeight: 800, color: "#1a3a5c", margin: 0 }}>Complete Payment</h1>

            </div>
          </div>
        </div>

        {/* Booking summary */}
        <div style={{ background: "#dbeafe", borderRadius: "12px", padding: "16px 20px", marginBottom: "24px", display: "flex", gap: "14px" }}>
          <span style={{ fontSize: "22px" }}></span>
          <div>
            <div style={{ fontWeight: 700, color: "#1e40af", fontSize: "14px" }}>Appointment Details</div>
            <div style={{ color: "#1e40af", fontSize: "13px", marginTop: "4px" }}>
              {booking.booking_date ? new Date(booking.booking_date).toLocaleDateString("en-GB", { weekday: "long", year: "numeric", month: "long", day: "numeric" }) : "—"}
            </div>
            <div style={{ color: "#1e40af", fontSize: "13px" }}>{booking.purpose}</div>
          </div>
          <div style={{ marginLeft: "auto", textAlign: "right", flexShrink: 0 }}>
            <div style={{ fontWeight: 800, fontSize: "20px", color: "#1e40af" }}>EGP {SERVICE_FEE}</div>
            <div style={{ fontSize: "11px", color: "#3b82f6" }}>Service fee</div>
          </div>
        </div>

        {/* Payment form */}
        <div style={{ background: "#fff", borderRadius: "16px", padding: "32px", boxShadow: "0 2px 16px rgba(0,0,0,0.08)" }}>
          <h2 style={{ fontSize: "16px", fontWeight: 700, color: "#1e293b", marginBottom: "20px" }}>Payment Method</h2>

          {/* Method selector */}


          {error && <div style={{ background: "#fee2e2", color: "#991b1b", borderRadius: "8px", padding: "12px 16px", fontSize: "13px", marginBottom: "16px" }}>{error}</div>}

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>

            {method === "bank" && (
              <>
                {/* Card type */}
                <div>
                  <label style={labelStyle}>Card Type *</label>
                  <div style={{ display: "flex", gap: "10px" }}>
                    {CARD_TYPES.map(ct => (
                      <button key={ct} type="button" onClick={() => setForm(p => ({ ...p, card_type: ct }))}
                        style={{ flex: 1, padding: "10px 8px", borderRadius: "8px", border: form.card_type === ct ? "2px solid #1a3a5c" : "2px solid #e2e8f0", background: form.card_type === ct ? "#eff6ff" : "#f8fafc", cursor: "pointer", fontSize: "13px", fontWeight: 600, color: form.card_type === ct ? "#1a3a5c" : "#64748b" }}>
                        {ct}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label style={labelStyle}>Cardholder Name *</label>
                  <input required value={form.cardholder_name} onChange={e => setForm(p => ({ ...p, cardholder_name: e.target.value }))}
                    placeholder="Name on card" style={inputStyle} />
                </div>

                <div>
                  <label style={labelStyle}>Card Number *</label>
                  <input required value={form.card_number} onChange={e => setForm(p => ({ ...p, card_number: e.target.value.replace(/\D/g, "").slice(0, 16) }))}
                    placeholder="0000 0000 0000 0000" style={inputStyle} maxLength={16} />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                  <div>
                    <label style={labelStyle}>Expiry Date *</label>
                    <input required value={form.expiry_date} onChange={e => setForm(p => ({ ...p, expiry_date: e.target.value }))}
                      placeholder="MM/YY" style={inputStyle} maxLength={5} />
                  </div>
                  <div>
                    <label style={labelStyle}>CVV *</label>
                    <input required value={form.cvv} onChange={e => setForm(p => ({ ...p, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) }))}
                      placeholder="•••" type="password" style={inputStyle} maxLength={4} />
                  </div>
                </div>
              </>
            )}

            {method === "instapay" && (
              <div style={{ background: "#f0fdf4", borderRadius: "12px", padding: "20px", textAlign: "center" }}>
                <div style={{ fontSize: "40px", marginBottom: "10px" }}>📱</div>
                <div style={{ fontWeight: 700, color: "#166534", fontSize: "15px", marginBottom: "6px" }}>Pay via InstaPay</div>
                <div style={{ color: "#15803d", fontSize: "13px", lineHeight: "1.7" }}>
                  Send <strong>EGP {SERVICE_FEE}</strong> to InstaPay number <strong>01234567890</strong><br />
                  then click the button below to confirm.
                </div>
              </div>
            )}

            <button type="submit" disabled={submitting}
              style={{ padding: "14px", background: submitting ? "#94a3b8" : "#1a3a5c", color: "#fff", border: "none", borderRadius: "10px", fontSize: "15px", fontWeight: 700, cursor: submitting ? "not-allowed" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
              {submitting ? "Processing…" : `Pay Now`}
            </button>

         
          </form>
        </div>
      </div>
    </div>
  );
}

const labelStyle = { display: "block", fontSize: "13px", fontWeight: 600, color: "#475569", marginBottom: "7px" };
const inputStyle = { width: "100%", padding: "11px 14px", borderRadius: "10px", border: "1.5px solid #e2e8f0", fontSize: "14px", color: "#1e293b", boxSizing: "border-box", outline: "none", fontFamily: "inherit" };
