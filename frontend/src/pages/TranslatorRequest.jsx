import { useState, useEffect } from "react";
import { getEmployees, requestTranslator } from "../api";
import "./TranslatorRequest.css";

function EmployeeCard({ emp, selected, onSelect }) {
  const name = `${emp.first_name} ${emp.last_name}`.trim() || emp.email?.split("@")[0] || "Employee";
  const initials = name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
  const isSelected = selected?.user_id === emp.user_id;

  return (
    <div
      className={`tr-emp-card ${isSelected ? "tr-emp-selected" : ""}`}
      onClick={() => onSelect(emp)}
    >
      <div className="tr-emp-avatar">
        {emp.profile_picture
          ? <img src={emp.profile_picture} alt={name} />
          : <span>{initials}</span>
        }
      </div>
      <div className="tr-emp-info">
        <div className="tr-emp-name">{name}</div>
        <div className="tr-emp-lang">
          {emp.language
            ? <><span className="tr-lang-dot">🌐</span> {emp.language}</>
            : <span style={{ color: "#aaa", fontSize: "0.8rem" }}>Language not specified</span>
          }
        </div>
      </div>
      {isSelected && <span className="tr-emp-check">✓</span>}
    </div>
  );
}

export default function TranslatorRequest({ user, navigate }) {
  const [employees, setEmployees] = useState([]);
  const [loadingEmps, setLoadingEmps] = useState(true);
  const [empError, setEmpError] = useState("");
  const [selectedEmp, setSelectedEmp] = useState(null);

  const [fullName, setFullName] = useState(
    user?.profile?.first_name
      ? `${user.profile.first_name} ${user.profile.last_name || ""}`.trim()
      : ""
  );
  const [phoneNumber, setPhoneNumber] = useState(user?.profile?.phone_number || "");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentLocation, setAppointmentLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    getEmployees()
      .then(res => setEmployees(res.data || []))
      .catch(err => setEmpError(err.message || "Could not load employees."))
      .finally(() => setLoadingEmps(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedEmp) { setFormError("Please select a language specialist."); return; }
    setSubmitting(true);
    setFormError("");
    try {
      await requestTranslator({
        user_id: user?.user_id || user?._id || null,
        employee_user_id: selectedEmp.user_id,
        full_name: fullName,
        phone_number: phoneNumber,
        language_needed: selectedEmp.specialty_language || "Not specified",
        appointment_date: appointmentDate,
        appointment_location: appointmentLocation,
        notes,
      });
      setSuccess(true);
    } catch (err) {
      setFormError(err.message || "Failed to submit request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    const empName = selectedEmp ? `${selectedEmp.first_name} ${selectedEmp.last_name}`.trim() : "the specialist";
    return (
      <div className="tr-container">
        <div className="tr-card tr-success-card">
          <div className="tr-success-icon">✅</div>
          <h2>Request Submitted!</h2>
          <p>
            Your request for <strong>{empName}</strong>
            {selectedEmp?.specialty_language && <> ({selectedEmp.specialty_language} specialist)</>}
            {" "}has been received. Our team will confirm before your appointment.
          </p>
          <div className="tr-success-actions">
            <button className="tr-btn-primary" onClick={() => navigate("services")}>Back to Services</button>
            <button className="tr-btn-outline" onClick={() => navigate("home")}>Go Home</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="tr-container">
      <div className="tr-card">
        <button className="tr-back" onClick={() => navigate("services")}>← Back to Services</button>

        {/* Header */}
        <div className="tr-header">
          <div className="tr-header-icon">🌐</div>
          <div>
            <h2 className="tr-title">Request a Language Specialist</h2>
            <p className="tr-subtitle">
              Choose one of our bilingual employees to accompany you to your appointment and help you communicate clearly.
            </p>
          </div>
        </div>


        {/* Employee list */}
        <div className="tr-section-label">Step 1 — Choose a specialist</div>

        {loadingEmps && <div className="tr-emp-loading">Loading available specialists…</div>}
        {empError && <div className="tr-error">{empError}</div>}

        {!loadingEmps && !empError && employees.length === 0 && (
          <div className="tr-emp-empty">No specialists are currently available. Please check back later.</div>
        )}

        {!loadingEmps && employees.length > 0 && (
          <div className="tr-emp-grid">
            {employees.map(emp => (
              <EmployeeCard
                key={emp.user_id}
                emp={emp}
                selected={selectedEmp}
                onSelect={setSelectedEmp}
              />
            ))}
          </div>
        )}

        {/* Request form — shown once an employee is selected */}
        {selectedEmp && (
          <>
            <div className="tr-section-label" style={{ marginTop: 28 }}>Step 2 — Fill in your appointment details</div>
            <form className="tr-form" onSubmit={handleSubmit}>

              <div className="tr-row">
                <div className="tr-field">
                  <label>Full Name <span className="tr-req">*</span></label>
                  <input type="text" value={fullName} onChange={e => setFullName(e.target.value)}
                    placeholder="Your full name" required className="tr-input" />
                </div>
                <div className="tr-field">
                  <label>Phone Number</label>
                  <input type="tel" value={phoneNumber} onChange={e => setPhoneNumber(e.target.value)}
                    placeholder="+20 1xx xxx xxxx" className="tr-input" />
                </div>
              </div>

              <div className="tr-row">
                <div className="tr-field">
                  <label>Appointment Date <span className="tr-req">*</span></label>
                  <input type="date" value={appointmentDate} onChange={e => setAppointmentDate(e.target.value)}
                    min={today} required className="tr-input" />
                </div>
                <div className="tr-field">
                  <label>Appointment Location <span className="tr-req">*</span></label>
                  <input type="text" value={appointmentLocation} onChange={e => setAppointmentLocation(e.target.value)}
                    placeholder="e.g. UNHCR Cairo Office" required className="tr-input" />
                </div>
              </div>

              <div className="tr-field">
                <label>Additional Notes</label>
                <textarea value={notes} onChange={e => setNotes(e.target.value)}
                  placeholder="Any special requirements or context about your appointment…"
                  rows={3} className="tr-input tr-textarea" />
              </div>

              {formError && <div className="tr-error">{formError}</div>}

              <button type="submit" className="tr-btn-primary tr-submit" disabled={submitting}>
                {submitting ? "Submitting…" : "Submit Request"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
