import { useState, useEffect } from "react";
import { createPayment, createBooking, createAppointment, bookSlot, getEmployees, requestTranslator } from "../api";

const CARD_TYPES = ["Visa", "mastercard", "Meeza"];
const BOOKING_FEE = 200;
const SPECIALIST_FEE = 500;

export default function PaymentForm({ user, booking, navigate, t }) {
  const userId = Number(user?.user_id || user?._id);

  const [method, setMethod] = useState("bank");
  const [form, setForm] = useState({ card_type: "", cardholder_name: "", card_number: "", expiry_date: "", cvv: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const [showSpecialists, setShowSpecialists] = useState(false);
  const [specialists, setSpecialists] = useState([]);
  const [loadingSpecialists, setLoadingSpecialists] = useState(false);
  const [selectedSpecialist, setSelectedSpecialist] = useState(null);

  const total = selectedSpecialist ? BOOKING_FEE + SPECIALIST_FEE : BOOKING_FEE;

  useEffect(() => {
    if (!showSpecialists || specialists.length > 0) return;
    setLoadingSpecialists(true);
    getEmployees()
      .then(res => setSpecialists(res.data || []))
      .catch(() => setSpecialists([]))
      .finally(() => setLoadingSpecialists(false));
  }, [showSpecialists]);

  if (!booking) {
    return (
      <div style={{ minHeight: "100vh", background: "#f0f4f8", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>⚠️</div>
          <p style={{ color: "#64748b" }}>{t?.noBookingFound || "No booking found. Please book an appointment first."}</p>
          <button onClick={() => navigate("booking")} style={{ marginTop: "16px", padding: "10px 24px", background: "#1a3a5c", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: 600 }}>
            ← {t?.goToBooking || "Go to Booking"}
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
      const bookingRes = await createBooking({
        booking_date: booking.booking_date,
        purpose: booking.purpose,
        user_id: userId,
      });
      const bookingId = Number(bookingRes.data?.booking_id || bookingRes.data?._id);

      if (booking.slot_id) await bookSlot(booking.slot_id, bookingId);

      const startDt = new Date(`${booking.booking_date}T${booking.slot_time || "09:00:00"}`);
      const endDt = new Date(startDt.getTime() + 60 * 60 * 1000);
      const fmt = dt => dt.toISOString().slice(0, 19).replace("T", " ");
      await createAppointment({
        booking_id: bookingId,
        agency_id: 1,
        ScheduledStartTime: fmt(startDt),
        ScheduledEndTime: fmt(endDt),
        location: "UNHCR Office Cairo",
      });

      await createPayment({
        booking_id: bookingId,
        user_id: userId,
        payment_method: method,
        card_type: method === "bank" ? form.card_type : null,
        cardholder_name: method === "bank" ? form.cardholder_name : null,
        card_number: method === "bank" ? form.card_number : null,
        expiry_date: method === "bank" ? form.expiry_date : null,
        amount: total,
      });

      if (selectedSpecialist) {
        const userName = user?.first_name
          ? `${user.first_name} ${user.last_name || ""}`.trim()
          : user?.email || "Refugee User";
        await requestTranslator({
          user_id: userId,
          employee_user_id: selectedSpecialist.user_id,
          full_name: userName,
          phone_number: user?.phone_number || null,
          language_needed: selectedSpecialist.language || "Arabic",
          appointment_date: booking.booking_date,
          appointment_location: "UNHCR Office Cairo",
          notes: booking.purpose,
          payment_method: method,
          card_type: method === "bank" ? form.card_type : null,
        });
      }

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
          <h2 style={{ fontSize: "22px", fontWeight: 800, color: "#1e293b", marginBottom: "10px" }}>{t?.paymentSubmitted || "Payment Submitted!"}</h2>
          <p style={{ color: "#64748b", fontSize: "14px", lineHeight: "1.7", marginBottom: "28px" }}>
            {t?.paymentSuccessDesc || "Your appointment booking and payment have been received. You will get a confirmation soon."}{" "}
            <strong>EGP {total}</strong>
          </p>
          <div style={{ background: "#f0fdf4", borderRadius: "12px", padding: "16px 20px", marginBottom: "16px", textAlign: "left" }}>
            <div style={{ fontSize: "13px", color: "#166534", fontWeight: 600, marginBottom: "6px" }}>{t?.bookingSummary || "Booking Summary"}</div>
            <div style={{ fontSize: "13px", color: "#15803d" }}>{booking.booking_date ? new Date(booking.booking_date).toLocaleDateString() : "—"}</div>
            <div style={{ fontSize: "13px", color: "#15803d", marginTop: "4px" }}>{booking.purpose}</div>
          </div>
          {selectedSpecialist && (
            <div style={{ background: "#eff6ff", borderRadius: "12px", padding: "16px 20px", marginBottom: "28px", textAlign: "left" }}>
              <div style={{ fontSize: "13px", color: "#1e40af", fontWeight: 600, marginBottom: "4px" }}>🌐 {t?.specialistAssigned || "Language Specialist Assigned"}</div>
              <div style={{ fontSize: "13px", color: "#1d4ed8" }}>
                {selectedSpecialist.first_name} {selectedSpecialist.last_name} — {selectedSpecialist.language || "General"}
              </div>
            </div>
          )}
          <button onClick={() => navigate("booking")} style={{ width: "100%", padding: "13px", background: "#1a3a5c", color: "#fff", border: "none", borderRadius: "10px", fontSize: "15px", fontWeight: 700, cursor: "pointer", marginBottom: "12px" }}>
            {t?.viewMyBookings || "View My Bookings"}
          </button>
          <button onClick={() => navigate("requireddocs")} style={{ width: "100%", padding: "13px", background: "#fff", color: "#1a3a5c", border: "2px solid #1a3a5c", borderRadius: "10px", fontSize: "15px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
            📄 {t?.svcReqDocsTitle || "Required Documents & Permits"}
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
            ← {t?.backToBooking || "Back to Booking"}
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ fontSize: "36px" }}>💳</span>
            <h1 style={{ fontSize: "24px", fontWeight: 800, color: "#1a3a5c", margin: 0 }}>{t?.completePayment || "Complete Payment"}</h1>
          </div>
        </div>

        {/* Booking summary */}
        <div style={{ background: "#dbeafe", borderRadius: "12px", padding: "16px 20px", marginBottom: "16px", display: "flex", gap: "14px", alignItems: "center" }}>
          <span style={{ fontSize: "22px" }}>📅</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, color: "#1e40af", fontSize: "14px" }}>{t?.appointmentDetails || "Appointment Details"}</div>
            <div style={{ color: "#1e40af", fontSize: "13px", marginTop: "4px" }}>
              {booking.booking_date ? new Date(booking.booking_date).toLocaleDateString("en-GB", { weekday: "long", year: "numeric", month: "long", day: "numeric" }) : "—"}
            </div>
            <div style={{ color: "#1e40af", fontSize: "13px" }}>{booking.purpose}</div>
          </div>
          <div style={{ textAlign: "right", flexShrink: 0 }}>
            <div style={{ fontWeight: 800, fontSize: "18px", color: "#1e40af" }}>EGP {BOOKING_FEE}</div>
            <div style={{ fontSize: "11px", color: "#3b82f6" }}>{t?.serviceFee || "Service fee"}</div>
          </div>
        </div>

        {/* Language Specialist add-on */}
        {!selectedSpecialist ? (
          <div style={{ marginBottom: "16px" }}>
            <button
              type="button"
              onClick={() => setShowSpecialists(p => !p)}
              style={{ width: "100%", padding: "14px 20px", background: showSpecialists ? "#eff6ff" : "#fff", border: `2px dashed ${showSpecialists ? "#3b82f6" : "#cbd5e1"}`, borderRadius: "12px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "14px", fontWeight: 600, color: "#1e40af" }}
            >
              <span>🌐 {t?.addSpecialist || "Add a Language Specialist"} <span style={{ color: "#64748b", fontWeight: 400 }}>({t?.notesOptional || "optional"})</span></span>
              <span style={{ fontSize: "13px", background: "#dbeafe", color: "#1e40af", padding: "3px 10px", borderRadius: "20px", fontWeight: 700 }}>+ EGP {SPECIALIST_FEE}</span>
            </button>

            {showSpecialists && (
              <div style={{ background: "#fff", border: "1.5px solid #e2e8f0", borderRadius: "12px", padding: "16px", marginTop: "8px" }}>
                {loadingSpecialists ? (
                  <p style={{ color: "#64748b", fontSize: "13px", textAlign: "center", margin: "12px 0" }}>{t?.loadingSpecialists || "Loading specialists…"}</p>
                ) : specialists.length === 0 ? (
                  <p style={{ color: "#94a3b8", fontSize: "13px", textAlign: "center", margin: "12px 0" }}>{t?.noSpecialists || "No specialists available at the moment."}</p>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    {specialists.map(sp => (
                      <button
                        key={sp.user_id}
                        type="button"
                        onClick={() => { setSelectedSpecialist(sp); setShowSpecialists(false); }}
                        style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 14px", borderRadius: "10px", border: "2px solid #e2e8f0", background: "#f8fafc", cursor: "pointer", textAlign: "left", transition: "all 0.15s" }}
                        onMouseEnter={e => e.currentTarget.style.borderColor = "#3b82f6"}
                        onMouseLeave={e => e.currentTarget.style.borderColor = "#e2e8f0"}
                      >
                        <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#dbeafe", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", fontWeight: 700, color: "#1e40af", flexShrink: 0 }}>
                          {sp.profile_picture
                            ? <img src={sp.profile_picture} alt="" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} />
                            : (sp.first_name?.[0] || sp.email?.[0] || "?").toUpperCase()}
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontWeight: 600, color: "#1e293b", fontSize: "14px" }}>
                            {sp.first_name} {sp.last_name}
                          </div>
                          {sp.language && (
                            <div style={{ fontSize: "12px", color: "#64748b", marginTop: "2px" }}>🗣 {sp.language}</div>
                          )}
                        </div>
                        <div style={{ fontSize: "12px", color: "#3b82f6", fontWeight: 600 }}>{t?.selectBtn || "Select"} →</div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <div style={{ background: "#eff6ff", border: "2px solid #3b82f6", borderRadius: "12px", padding: "14px 16px", marginBottom: "16px", display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: "38px", height: "38px", borderRadius: "50%", background: "#dbeafe", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "15px", fontWeight: 700, color: "#1e40af", flexShrink: 0 }}>
              {selectedSpecialist.profile_picture
                ? <img src={selectedSpecialist.profile_picture} alt="" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} />
                : (selectedSpecialist.first_name?.[0] || "?").toUpperCase()}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: "13px", fontWeight: 700, color: "#1e40af" }}>
                ✓ {selectedSpecialist.first_name} {selectedSpecialist.last_name}
              </div>
              {selectedSpecialist.language && <div style={{ fontSize: "12px", color: "#3b82f6" }}>🗣 {selectedSpecialist.language}</div>}
            </div>
            <div style={{ textAlign: "right", flexShrink: 0 }}>
              <div style={{ fontWeight: 800, fontSize: "15px", color: "#1e40af" }}>+ EGP {SPECIALIST_FEE}</div>
              <button type="button" onClick={() => setSelectedSpecialist(null)} style={{ fontSize: "11px", color: "#ef4444", background: "none", border: "none", cursor: "pointer", padding: 0, marginTop: "2px" }}>
                ✕ Remove
              </button>
            </div>
          </div>
        )}

        {/* Total */}
        <div style={{ background: selectedSpecialist ? "#1a3a5c" : "#f8fafc", border: "1.5px solid #e2e8f0", borderRadius: "12px", padding: "14px 20px", marginBottom: "24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: "13px", fontWeight: 600, color: selectedSpecialist ? "#93c5fd" : "#64748b" }}>{t?.totalAmount || "Total Amount"}</div>
            {selectedSpecialist && (
              <div style={{ fontSize: "11px", color: "#93c5fd", marginTop: "2px" }}>Appointment EGP {BOOKING_FEE} + Specialist EGP {SPECIALIST_FEE}</div>
            )}
          </div>
          <div style={{ fontWeight: 800, fontSize: "24px", color: selectedSpecialist ? "#fff" : "#1a3a5c" }}>EGP {total}</div>
        </div>

        {/* Payment form */}
        <div style={{ background: "#fff", borderRadius: "16px", padding: "32px", boxShadow: "0 2px 16px rgba(0,0,0,0.08)" }}>
          <h2 style={{ fontSize: "16px", fontWeight: 700, color: "#1e293b", marginBottom: "20px" }}>{t?.paymentMethodTitle || "Payment Method"}</h2>

          {error && <div style={{ background: "#fee2e2", color: "#991b1b", borderRadius: "8px", padding: "12px 16px", fontSize: "13px", marginBottom: "16px" }}>{error}</div>}

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>

            {method === "bank" && (
              <>
                <div>
                  <label style={labelStyle}>{t?.cardType || "Card Type"} *</label>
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
                  <label style={labelStyle}>{t?.cardholderName || "Cardholder Name"} *</label>
                  <input required value={form.cardholder_name} onChange={e => setForm(p => ({ ...p, cardholder_name: e.target.value }))}
                    placeholder={t?.cardholderName || "Name on card"} style={inputStyle} />
                </div>

                <div>
                  <label style={labelStyle}>{t?.cardNumber || "Card Number"} *</label>
                  <input required value={form.card_number} onChange={e => setForm(p => ({ ...p, card_number: e.target.value.replace(/\D/g, "").slice(0, 16) }))}
                    placeholder="0000 0000 0000 0000" style={inputStyle} maxLength={16} />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                  <div>
                    <label style={labelStyle}>{t?.expiryDate || "Expiry Date"} *</label>
                    <input required value={form.expiry_date} onChange={e => setForm(p => ({ ...p, expiry_date: e.target.value }))}
                      placeholder="MM/YY" style={inputStyle} maxLength={5} />
                  </div>
                  <div>
                    <label style={labelStyle}>{t?.cvv || "CVV"} *</label>
                    <input required value={form.cvv} onChange={e => setForm(p => ({ ...p, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) }))}
                      placeholder="•••" type="password" style={inputStyle} maxLength={4} />
                  </div>
                </div>
              </>
            )}

            {method === "instapay" && (
              <div style={{ background: "#f0fdf4", borderRadius: "12px", padding: "20px", textAlign: "center" }}>
                <div style={{ fontSize: "40px", marginBottom: "10px" }}>📱</div>
                <div style={{ fontWeight: 700, color: "#166534", fontSize: "15px", marginBottom: "6px" }}>{t?.payViaInstapay || "Pay via InstaPay"}</div>
                <div style={{ color: "#15803d", fontSize: "13px", lineHeight: "1.7" }}>
                  Send <strong>EGP {total}</strong> to InstaPay number <strong>01234567890</strong><br />
                  {t?.instapayConfirm || "then click the button below to confirm."}
                </div>
              </div>
            )}

            <button type="submit" disabled={submitting}
              style={{ padding: "14px", background: submitting ? "#94a3b8" : "#1a3a5c", color: "#fff", border: "none", borderRadius: "10px", fontSize: "15px", fontWeight: 700, cursor: submitting ? "not-allowed" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
              {submitting ? (t?.processing || "Processing…") : `${t?.completePayment || "Pay"} EGP ${total}`}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

const labelStyle = { display: "block", fontSize: "13px", fontWeight: 600, color: "#475569", marginBottom: "7px" };
const inputStyle = { width: "100%", padding: "11px 14px", borderRadius: "10px", border: "1.5px solid #e2e8f0", fontSize: "14px", color: "#1e293b", boxSizing: "border-box", outline: "none", fontFamily: "inherit" };
