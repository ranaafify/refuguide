import { useState, useEffect } from "react";
import { getUserDocuments, uploadDocument } from "../api";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLock } from "@fortawesome/free-solid-svg-icons";

const STATUS_COLOR = {
  Approved: { bg: "#d1fae5", color: "#065f46" },
  Rejected: { bg: "#fee2e2", color: "#991b1b" },
  Pending: { bg: "#fef3c7", color: "#92400e" },
};

const lockKey = (id) => `docs_pin_${id}`;
const sessionKey = (id) => `docs_unlocked_${id}`;

export default function Documents({ user, t }) {
  const profileId = user?.profile?.ProfileID;
  const [lockState, setLockState] = useState("checking");
  const [pinInput, setPinInput] = useState("");
  const [confirmInput, setConfirmInput] = useState("");
  const [lockError, setLockError] = useState("");

  useEffect(() => {
    if (!profileId) return;
    const stored = localStorage.getItem(lockKey(profileId));
    if (!stored) {
      setLockState("setup");
    } else if (sessionStorage.getItem(sessionKey(profileId))) {
      setLockState("unlocked");
    } else {
      setLockState("locked");
    }
  }, [profileId]);

  const handleSetPassword = (e) => {
    e.preventDefault();
    if (pinInput.length < 4) { setLockError("Password must be at least 4 characters."); return; }
    if (pinInput !== confirmInput) { setLockError("Passwords do not match."); return; }
    localStorage.setItem(lockKey(profileId), btoa(pinInput));
    sessionStorage.setItem(sessionKey(profileId), "1");
    setPinInput(""); setConfirmInput(""); setLockError("");
    setLockState("unlocked");
  };

  const handleUnlock = (e) => {
    e.preventDefault();
    const stored = localStorage.getItem(lockKey(profileId));
    if (btoa(pinInput) === stored) {
      sessionStorage.setItem(sessionKey(profileId), "1");
      setPinInput(""); setLockError("");
      setLockState("unlocked");
    } else {
      setLockError("Incorrect password. Try again.");
      setPinInput("");
    }
  };

  const handleLock = () => {
    sessionStorage.removeItem(sessionKey(profileId));
    setLockState("locked");
  };


  if (lockState === "checking") return null;

  if (lockState === "setup" || lockState === "locked") {
    const isSetup = lockState === "setup";
    return (
      <div style={{ minHeight: "100vh", background: "#f0f4f8", paddingTop: "80px", display: "flex", alignItems: "center", justifyContent: "center", padding: "80px 24px 60px" }}>
        <div style={{ background: "#fff", borderRadius: "20px", padding: "48px 40px", boxShadow: "0 8px 32px rgba(0,0,0,0.12)", maxWidth: "420px", width: "100%", textAlign: "center" }}>
          <FontAwesomeIcon icon={faLock} style={{ fontSize: "64px", color: "#1a3a5c", marginBottom: "16px" }} />
          <h2 style={{ fontSize: "22px", fontWeight: 700, color: "#1a3a5c", marginBottom: "8px" }}>
            {isSetup ? "Secure Your Documents" : "Documents Locked"}
          </h2>
          <p style={{ color: "#64748b", fontSize: "14px", lineHeight: "1.7", marginBottom: "32px" }}>
            {isSetup
              ? "Create a password to protect your private documents."
              : "Enter your password to access your documents."}
          </p>
          <form onSubmit={isSetup ? handleSetPassword : handleUnlock} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <input
              type="password"
              placeholder={isSetup ? "Create password" : "Enter password"}
              value={pinInput}
              autoFocus
              onChange={e => { setPinInput(e.target.value); setLockError(""); }}
              style={{ padding: "13px 16px", borderRadius: "10px", border: "1.5px solid #e2e8f0", fontSize: "15px", outline: "none", color: "#1e293b" }}
            />
            {isSetup && (
              <input
                type="password"
                placeholder="Confirm password"
                value={confirmInput}
                onChange={e => { setConfirmInput(e.target.value); setLockError(""); }}
                style={{ padding: "13px 16px", borderRadius: "10px", border: "1.5px solid #e2e8f0", fontSize: "15px", outline: "none", color: "#1e293b" }}
              />
            )}
            {lockError && (
              <p style={{ color: "#dc2626", fontSize: "13px", margin: "0", background: "#fee2e2", padding: "8px 12px", borderRadius: "8px" }}>
                {lockError}
              </p>
            )}
            <button
              type="submit"
              style={{ padding: "13px", background: "#1a3a5c", color: "#fff", border: "none", borderRadius: "10px", fontSize: "15px", fontWeight: 600, cursor: "pointer", marginTop: "4px" }}
            >
              {isSetup ? "Set Password & Continue" : "Unlock"}
            </button>
          </form>
        </div>
      </div>
    );
  }


  return <DocumentsContent profileId={profileId} user={user} t={t} onLock={handleLock} />;
}

function DocumentsContent({ profileId, t, onLock }) {
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [docType, setDocType] = useState("");
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const docTypes = [
    { value: "Passport", label: t.passport },
    { value: "ID Card", label: t.idCard },
    { value: "UNHCR Card", label: t.unhcrCard },
    { value: "Residence Permit", label: t.residencePermit },
    { value: "Birth Certificate", label: t.birthCertificate },
    { value: "Other", label: t.other },
  ];

  useEffect(() => {
    if (!profileId) { setLoading(false); return; }
    getUserDocuments(profileId)
      .then(res => setDocs(res.data || []))
      .catch(() => setDocs([]))
      .finally(() => setLoading(false));
  }, [profileId]);

  const handleFile = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setFileName(f.name);
    const reader = new FileReader();
    reader.onload = (ev) => setFile(ev.target.result);
    reader.readAsDataURL(f);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!docType || !file) { setError("Please select a document type and file."); return; }
    setUploading(true); setError(""); setSuccess("");
    try {
      const res = await uploadDocument(profileId, docType, file);
      setDocs(prev => [res.data, ...prev]);
      setDocType(""); setFile(null); setFileName("");
      setSuccess("Document uploaded successfully.");
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f0f4f8", paddingTop: "100px", paddingBottom: "60px" }}>
      <div style={{ maxWidth: "780px", margin: "0 auto", padding: "0 24px" }}>

        {/* Header with lock button */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
          <div>
            <h1 style={{ fontSize: "26px", fontWeight: 700, color: "#1a3a5c", marginBottom: "4px" }}>📄 {t.myDocuments}</h1>
            <p style={{ color: "#64748b", marginBottom: "0" }}>Your private documents — only you can see these.</p>
          </div>
          <button
            onClick={onLock}
            title="Lock this section"
            style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 16px", background: "#f1f5f9", border: "1.5px solid #e2e8f0", borderRadius: "8px", fontSize: "13px", fontWeight: 600, color: "#475569", cursor: "pointer", marginTop: "4px", whiteSpace: "nowrap" }}
          >
            🔒 Lock
          </button>
        </div>

        <div style={{ marginBottom: "28px" }} />

        {/* Upload form */}
        <div style={{ background: "#fff", borderRadius: "14px", padding: "28px", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", marginBottom: "28px" }}>
          <h3 style={{ fontSize: "16px", fontWeight: 600, color: "#1e293b", marginBottom: "18px" }}>{t.uploadDocument}</h3>
          <form onSubmit={handleUpload} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div>
              <label style={{ fontSize: "13px", fontWeight: 500, color: "#475569", display: "block", marginBottom: "6px" }}>{t.documentType} *</label>
              <select
                required value={docType} onChange={e => setDocType(e.target.value)}
                style={{ width: "100%", padding: "10px 14px", borderRadius: "8px", border: "1.5px solid #e2e8f0", fontSize: "14px", background: "#fff", color: "#1e293b" }}
              >
                <option value="">— Select —</option>
                {docTypes.map(d => <option key={d.value} value={d.value}>{d.label}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: "13px", fontWeight: 500, color: "#475569", display: "block", marginBottom: "6px" }}>{t.chooseFile} *</label>
              <label style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer" }}>
                <span style={{ padding: "9px 18px", background: "#3b82f6", color: "#fff", borderRadius: "8px", fontSize: "13px", fontWeight: 600, whiteSpace: "nowrap" }}>
                  {t.chooseFile}
                </span>
                <span style={{ fontSize: "13px", color: "#64748b", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {fileName || "No file chosen"}
                </span>
                <input type="file" accept="image/*,.pdf" onChange={handleFile} style={{ display: "none" }} />
              </label>
            </div>
            {error && <p style={{ color: "#dc2626", fontSize: "13px", margin: 0 }}>{error}</p>}
            {success && <p style={{ color: "#16a34a", fontSize: "13px", margin: 0 }}>{success}</p>}
            <button type="submit" disabled={uploading}
              style={{ alignSelf: "flex-start", padding: "10px 28px", background: "#1a3a5c", color: "#fff", border: "none", borderRadius: "8px", fontSize: "14px", fontWeight: 600, cursor: uploading ? "not-allowed" : "pointer", opacity: uploading ? 0.7 : 1 }}>
              {uploading ? "Uploading..." : t.upload}
            </button>
          </form>
        </div>

        {/* Document list */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {loading && <p style={{ color: "#64748b", textAlign: "center" }}>Loading...</p>}
          {!loading && docs.length === 0 && (
            <div style={{ background: "#fff", borderRadius: "14px", padding: "40px", textAlign: "center", color: "#94a3b8", boxShadow: "0 2px 12px rgba(0,0,0,0.07)" }}>
              <div style={{ fontSize: "48px", marginBottom: "12px" }}></div>
              <p style={{ margin: 0 }}>{t.noDocuments}</p>
            </div>
          )}
          {docs.map(doc => {
            const statusStyle = STATUS_COLOR[doc.Status] || STATUS_COLOR.Pending;
            const isImage = doc.file_path?.startsWith("data:image");
            const isPdf = doc.file_path?.startsWith("data:application/pdf");
            return (
              <div key={doc.document_id} style={{ background: "#fff", borderRadius: "12px", padding: "18px 22px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ fontSize: "32px", flexShrink: 0 }}>
                  {isPdf ? "📄" : isImage ? "📄" : "📎"}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, color: "#1e293b", marginBottom: "4px" }}>{doc.document_type}</div>
                  <div style={{ fontSize: "12px", color: "#94a3b8" }}>
                    {t.uploadedOn}: {doc.upload_at ? new Date(doc.upload_at).toLocaleDateString() : "—"}
                  </div>
                </div>
                <span style={{ padding: "4px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: 600, background: statusStyle.bg, color: statusStyle.color, flexShrink: 0 }}>
                  {doc.Status}
                </span>
                {(isImage || isPdf) && (
                  <a href={doc.file_path} target="_blank" rel="noreferrer"
                    style={{ flexShrink: 0, fontSize: "13px", color: "#3b82f6", fontWeight: 500, textDecoration: "none" }}>
                    {isPdf ? "Open ↗" : "View ↗"}
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
