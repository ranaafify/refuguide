import { useState, useEffect } from "react";
import { getUserDocuments, uploadDocument, getUserProfile } from "../api";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLock } from "@fortawesome/free-solid-svg-icons";
import imageIcon from "../assets/image_icon_153794.webp";

const STATUS_COLOR = {
  Approved: { bg: "#d1fae5", color: "#065f46" },
  Rejected: { bg: "#fee2e2", color: "#991b1b" },
  Pending: { bg: "#fef3c7", color: "#92400e" },
};

const lockKey = (id) => `docs_pin_${id}`;
const sessionKey = (id) => `docs_unlocked_${id}`;

export default function Documents({ user, t }) {
  const userId = user?.user_id || user?._id;
  const initialProfileId = user?.profile?.ProfileID || null;

  // ── Profile resolution ───────────────────────────────────────
  const [resolvedProfileId, setResolvedProfileId] = useState(initialProfileId);
  const [profileFetched, setProfileFetched] = useState(!!initialProfileId);

  // ── Upload state (always visible) ───────────────────────────
  const [docs, setDocs] = useState([]);
  const [docsLoaded, setDocsLoaded] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [docType, setDocType] = useState("");
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [uploadError, setUploadError] = useState("");
  const [uploadSuccess, setUploadSuccess] = useState("");

  // ── Lock state (for document list) ──────────────────────────
  const [lockState, setLockState] = useState("checking");
  const [pinInput, setPinInput] = useState("");
  const [confirmInput, setConfirmInput] = useState("");
  const [lockError, setLockError] = useState("");

  const docTypes = [
    { value: "Passport", label: t.passport },
    { value: "ID Card", label: t.idCard },
    { value: "UNHCR Card", label: t.unhcrCard },
    { value: "Residence Permit", label: t.residencePermit },
    { value: "Birth Certificate", label: t.birthCertificate },
    { value: "Other", label: t.other },
  ];

  // If ProfileID was missing from login payload, fetch it on demand
  useEffect(() => {
    if (initialProfileId || !userId) {
      setProfileFetched(true);
      return;
    }
    getUserProfile(userId)
      .then(res => {
        const pid = res.data?.ProfileID;
        if (pid) setResolvedProfileId(pid);
      })
      .catch(() => {})
      .finally(() => setProfileFetched(true));
  }, [userId]);

  // Set lock state once profile fetch is complete
  useEffect(() => {
    if (!profileFetched) return;
    if (!resolvedProfileId) {
      setLockState("noprofile");
      return;
    }
    const stored = localStorage.getItem(lockKey(resolvedProfileId));
    if (!stored) {
      setLockState("setup");
    } else if (sessionStorage.getItem(sessionKey(resolvedProfileId))) {
      setLockState("unlocked");
    } else {
      setLockState("locked");
    }
  }, [resolvedProfileId, profileFetched]);

  // Load docs when unlocked
  useEffect(() => {
    if (lockState !== "unlocked" || docsLoaded) return;
    getUserDocuments(resolvedProfileId)
      .then(res => setDocs(res.data || []))
      .catch(() => setDocs([]))
      .finally(() => setDocsLoaded(true));
  }, [lockState]);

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
    if (!docType || !file) { setUploadError("Please select a document type and file."); return; }
    if (!resolvedProfileId) { setUploadError("Profile not found. Please go to My Profile and complete your profile first."); return; }
    setUploading(true); setUploadError(""); setUploadSuccess("");
    try {
      const res = await uploadDocument(resolvedProfileId, docType, file);
      setDocs(prev => [res.data, ...prev]);
      setDocType(""); setFile(null); setFileName("");
      setUploadSuccess("Document uploaded successfully.");
    } catch (err) {
      setUploadError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleSetPassword = (e) => {
    e.preventDefault();
    if (pinInput.length < 4) { setLockError("Password must be at least 4 characters."); return; }
    if (pinInput !== confirmInput) { setLockError("Passwords do not match."); return; }
    localStorage.setItem(lockKey(resolvedProfileId), btoa(pinInput));
    sessionStorage.setItem(sessionKey(resolvedProfileId), "1");
    setPinInput(""); setConfirmInput(""); setLockError("");
    setLockState("unlocked");
  };

  const handleUnlock = (e) => {
    e.preventDefault();
    const stored = localStorage.getItem(lockKey(resolvedProfileId));
    if (btoa(pinInput) === stored) {
      sessionStorage.setItem(sessionKey(resolvedProfileId), "1");
      setPinInput(""); setLockError("");
      setLockState("unlocked");
    } else {
      setLockError("Incorrect password. Try again.");
      setPinInput("");
    }
  };

  const handleLock = () => {
    sessionStorage.removeItem(sessionKey(resolvedProfileId));
    setLockState("locked");
  };

  // ── Gate: show lock screen until unlocked ───────────────────
  if (lockState === "checking") {
    return (
      <div style={{ minHeight: "100vh", background: "#f0f4f8", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <p style={{ color: "#94a3b8", fontSize: "15px" }}>{t.loading || "Loading..."}</p>
      </div>
    );
  }

  if (lockState === "noprofile") {
    return (
      <div style={{ minHeight: "100vh", background: "#f0f4f8", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center", color: "#94a3b8" }}>
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>⚠️</div>
          <p style={{ margin: 0, fontSize: "15px" }}>Please go to <strong>My Profile</strong> and complete your profile to use this feature.</p>
        </div>
      </div>
    );
  }

  if (lockState === "setup" || lockState === "locked") {
    return (
      <div style={{ minHeight: "100vh", background: "#f0f4f8", display: "flex", alignItems: "center", justifyContent: "center", paddingTop: "80px" }}>
        <div style={{ background: "#fff", borderRadius: "18px", padding: "48px 40px", boxShadow: "0 4px 24px rgba(0,0,0,0.10)", maxWidth: "420px", width: "100%", textAlign: "center" }}>
          <FontAwesomeIcon icon={faLock} style={{ fontSize: "52px", color: "#1a3a5c", marginBottom: "18px" }} />
          <h2 style={{ fontSize: "22px", fontWeight: 700, color: "#1a3a5c", marginBottom: "8px" }}>
            {lockState === "setup" ? "Secure Your Documents" : "Documents Locked"}
          </h2>
          <p style={{ color: "#64748b", fontSize: "14px", lineHeight: "1.7", marginBottom: "28px" }}>
            {lockState === "setup"
              ? "Create a password to protect access to your documents. You will need it every time you visit this page."
              : "Enter your password to access your documents and upload new ones."}
          </p>
          <form onSubmit={lockState === "setup" ? handleSetPassword : handleUnlock}
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <input
              type="password"
              placeholder={lockState === "setup" ? "Create password" : "Enter password"}
              value={pinInput}
              autoFocus
              onChange={e => { setPinInput(e.target.value); setLockError(""); }}
              style={{ padding: "13px 16px", borderRadius: "10px", border: "1.5px solid #e2e8f0", fontSize: "15px", outline: "none", color: "#1e293b", textAlign: "center", letterSpacing: "2px" }}
            />
            {lockState === "setup" && (
              <input
                type="password"
                placeholder="Confirm password"
                value={confirmInput}
                onChange={e => { setConfirmInput(e.target.value); setLockError(""); }}
                style={{ padding: "13px 16px", borderRadius: "10px", border: "1.5px solid #e2e8f0", fontSize: "15px", outline: "none", color: "#1e293b", textAlign: "center", letterSpacing: "2px" }}
              />
            )}
            {lockError && (
              <p style={{ color: "#dc2626", fontSize: "13px", margin: 0, background: "#fee2e2", padding: "10px 14px", borderRadius: "8px" }}>
                {lockError}
              </p>
            )}
            <button type="submit"
              style={{ padding: "13px", background: "#1a3a5c", color: "#fff", border: "none", borderRadius: "10px", fontSize: "15px", fontWeight: 600, cursor: "pointer", marginTop: "4px" }}>
              {lockState === "setup" ? "Set Password & Continue" : "Unlock"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ── Unlocked: show full page ─────────────────────────────────
  return (
    <div style={{ minHeight: "100vh", background: "#f0f4f8", paddingTop: "100px", paddingBottom: "60px" }}>
      <div style={{ maxWidth: "780px", margin: "0 auto", padding: "0 24px" }}>

        {/* Page header */}
        <div style={{ marginBottom: "28px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <h1 style={{ fontSize: "26px", fontWeight: 700, color: "#1a3a5c", marginBottom: "4px" }}>📄 {t.myDocuments}</h1>
            <p style={{ color: "#64748b", margin: 0 }}>Manage and upload your official documents securely.</p>
          </div>
          <button onClick={handleLock}
            style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 16px", background: "#f1f5f9", border: "1.5px solid #e2e8f0", borderRadius: "8px", fontSize: "13px", fontWeight: 600, color: "#475569", cursor: "pointer", flexShrink: 0 }}>
            🔒 Lock
          </button>
        </div>

        {/* Upload form */}
        <div style={{ background: "#fff", borderRadius: "14px", padding: "28px", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", marginBottom: "28px" }}>
          <h3 style={{ fontSize: "16px", fontWeight: 600, color: "#1e293b", marginBottom: "18px" }}>
            ⬆️ {t.uploadDocument}
          </h3>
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
            {uploadError && <p style={{ color: "#dc2626", fontSize: "13px", margin: 0 }}>{uploadError}</p>}
            {uploadSuccess && <p style={{ color: "#16a34a", fontSize: "13px", margin: 0 }}>{uploadSuccess}</p>}
            <button type="submit" disabled={uploading}
              style={{ alignSelf: "flex-start", padding: "10px 28px", background: "#1a3a5c", color: "#fff", border: "none", borderRadius: "8px", fontSize: "14px", fontWeight: 600, cursor: uploading ? "not-allowed" : "pointer", opacity: uploading ? 0.7 : 1 }}>
              {uploading ? "Uploading..." : t.upload}
            </button>
          </form>
        </div>

        {/* Document list */}
        <div style={{ background: "#fff", borderRadius: "14px", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", overflow: "hidden" }}>
          <div style={{ padding: "20px 24px", borderBottom: "1.5px solid #f1f5f9", fontWeight: 700, color: "#1a3a5c", fontSize: "16px" }}>
            🗂️ {t.myDocuments}
          </div>
          <div style={{ padding: "16px 24px 24px", display: "flex", flexDirection: "column", gap: "12px" }}>
            {!docsLoaded && <p style={{ color: "#64748b", textAlign: "center", padding: "20px 0" }}>{t.loading || "Loading..."}</p>}
            {docsLoaded && docs.length === 0 && (
              <div style={{ textAlign: "center", color: "#94a3b8", padding: "32px 0" }}>
                <div style={{ fontSize: "48px", marginBottom: "12px" }}>📭</div>
                <p style={{ margin: 0 }}>{t.noDocuments}</p>
              </div>
            )}
            {docs.map(doc => {
              const statusStyle = STATUS_COLOR[doc.Status] || STATUS_COLOR.Pending;
              const isImage = doc.file_path?.startsWith("data:image");
              const isPdf = doc.file_path?.startsWith("data:application/pdf");
              return (
                <div key={doc.document_id} style={{ borderRadius: "10px", padding: "16px 20px", border: "1.5px solid #f1f5f9", background: "#fafafa", display: "flex", alignItems: "center", gap: "16px" }}>
                  <div style={{ fontSize: "28px", flexShrink: 0 }}>
                    {isPdf ? "📄" : isImage ? <img src={imageIcon} alt="image" style={{ width: "28px", height: "28px", objectFit: "contain" }} /> : "📎"}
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
    </div>
  );
}
