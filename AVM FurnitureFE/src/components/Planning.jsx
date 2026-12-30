import React, { useState } from "react";
import {
  FaProjectDiagram,
  FaPlus,
  FaEdit,
  FaTrash,
  FaCheckCircle,
  FaClock,
  FaExclamationCircle,
  FaTimes,
  FaSave,
} from "react-icons/fa";

const STATUS_OPTIONS = ["Planning", "In Progress", "Completed", "On Hold"];
const PRIORITY_OPTIONS = ["Low", "Medium", "High", "Critical"];

const STATUS_COLORS = {
  Planning:    { bg: "rgba(59,130,246,0.15)",  color: "#60a5fa",  border: "rgba(59,130,246,0.3)"  },
  "In Progress":{ bg: "rgba(245,158,11,0.15)", color: "#fbbf24",  border: "rgba(245,158,11,0.3)"  },
  Completed:   { bg: "rgba(16,185,129,0.15)",  color: "#34d399",  border: "rgba(16,185,129,0.3)"  },
  "On Hold":   { bg: "rgba(239,68,68,0.15)",   color: "#f87171",  border: "rgba(239,68,68,0.3)"   },
};

const PRIORITY_COLORS = {
  Low:      "#34d399",
  Medium:   "#fbbf24",
  High:     "#f97316",
  Critical: "#ef4444",
};

const BLANK = {
  title: "",
  description: "",
  status: "Planning",
  priority: "Medium",
  assigned_to: "",
  due_date: "",
};

export default function Planning() {
  const [architectures, setArchitectures] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(BLANK);
  const [filterStatus, setFilterStatus] = useState("All");
  const [search, setSearch] = useState("");

  const openAdd = () => {
    setForm(BLANK);
    setEditingId(null);
    setShowModal(true);
  };

  const openEdit = (item) => {
    setForm({ ...item });
    setEditingId(item.id);
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.title.trim()) { alert("Title is required"); return; }
    if (editingId) {
      setArchitectures(prev => prev.map(a => a.id === editingId ? { ...form, id: editingId } : a));
    } else {
      setArchitectures(prev => [...prev, { ...form, id: Date.now() }]);
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this architecture item?")) {
      setArchitectures(prev => prev.filter(a => a.id !== id));
    }
  };

  const filtered = architectures.filter(a => {
    const matchStatus = filterStatus === "All" || a.status === filterStatus;
    const matchSearch = a.title.toLowerCase().includes(search.toLowerCase()) ||
      (a.description || "").toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const counts = STATUS_OPTIONS.reduce((acc, s) => {
    acc[s] = architectures.filter(a => a.status === s).length;
    return acc;
  }, {});

  return (
    <div style={s.container}>
      {/* ── Page Header ── */}
      <div style={s.pageHeader}>
        <div>
          <h2 style={s.pageTitle}>📋 Planning</h2>
          <p style={s.pageSubtitle}>CRM Architecture & Module Planning</p>
        </div>
        <button style={s.addBtn} onClick={openAdd}>
          <FaPlus style={{ marginRight: 8 }} /> New Architecture
        </button>
      </div>

      {/* ── KPI Cards ── */}
      <div style={s.kpiGrid}>
        {STATUS_OPTIONS.map(st => {
          const cfg = STATUS_COLORS[st];
          return (
            <div key={st} style={{ ...s.kpiCard, borderTop: `3px solid ${cfg.color}` }}>
              <div style={{ fontSize: 22, color: cfg.color, fontWeight: 800 }}>{counts[st] || 0}</div>
              <div style={{ fontSize: 13, color: "#94a3b8", marginTop: 4 }}>{st}</div>
            </div>
          );
        })}
      </div>

      {/* ── Filters ── */}
      <div style={s.toolbar}>
        <input
          style={s.searchInput}
          placeholder="Search architecture..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <div style={{ display: "flex", gap: 6 }}>
          {["All", ...STATUS_OPTIONS].map(st => (
            <button
              key={st}
              style={{ ...s.filterBtn, ...(filterStatus === st ? s.filterBtnActive : {}) }}
              onClick={() => setFilterStatus(st)}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* ── Architecture Cards ── */}
      {filtered.length === 0 ? (
        <div style={s.empty}>
          <FaProjectDiagram style={{ fontSize: 48, color: "#334155", marginBottom: 12 }} />
          <div style={{ color: "#64748b" }}>No architecture items found. Click "New Architecture" to add one.</div>
        </div>
      ) : (
        <div style={s.cardGrid}>
          {filtered.map(item => {
            const stCfg = STATUS_COLORS[item.status] || STATUS_COLORS["Planning"];
            return (
              <div key={item.id} style={s.card}>
                {/* Card Header */}
                <div style={s.cardHeader}>
                  <div style={{ flex: 1 }}>
                    <div style={s.cardTitle}>{item.title}</div>
                    {item.description && (
                      <div style={s.cardDesc}>{item.description}</div>
                    )}
                  </div>
                  <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                    <button style={s.iconBtn} onClick={() => openEdit(item)} title="Edit">
                      <FaEdit color="#38bdf8" />
                    </button>
                    <button style={s.iconBtn} onClick={() => handleDelete(item.id)} title="Delete">
                      <FaTrash color="#f87171" />
                    </button>
                  </div>
                </div>

                {/* Badges */}
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
                  <span style={{ ...s.badge, background: stCfg.bg, color: stCfg.color, border: `1px solid ${stCfg.border}` }}>
                    {item.status}
                  </span>
                  <span style={{ ...s.badge, background: "rgba(255,255,255,0.05)", color: PRIORITY_COLORS[item.priority], border: `1px solid ${PRIORITY_COLORS[item.priority]}40` }}>
                    {item.priority}
                  </span>
                </div>

                {/* Footer */}
                <div style={s.cardFooter}>
                  {item.assigned_to && (
                    <span style={{ color: "#94a3b8", fontSize: 12 }}>👤 {item.assigned_to}</span>
                  )}
                  {item.due_date && (
                    <span style={{ color: "#94a3b8", fontSize: 12 }}>📅 {item.due_date}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── Modal ── */}
      {showModal && (
        <div style={s.overlay} onClick={() => setShowModal(false)}>
          <div style={s.modal} onClick={e => e.stopPropagation()}>
            <div style={s.modalHeader}>
              <h3 style={{ margin: 0, color: "#4da6ff" }}>
                {editingId ? "✏️ Edit Architecture" : "➕ New Architecture"}
              </h3>
              <button style={s.closeBtn} onClick={() => setShowModal(false)}><FaTimes /></button>
            </div>

            <div style={s.modalBody}>
              <div style={s.formGrid}>
                <div style={s.formGroup}>
                  <label style={s.label}>Title *</label>
                  <input style={s.input} value={form.title}
                    onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
                    placeholder="Architecture title" />
                </div>

                <div style={s.formGroup}>
                  <label style={s.label}>Assigned To</label>
                  <input style={s.input} value={form.assigned_to}
                    onChange={e => setForm(p => ({ ...p, assigned_to: e.target.value }))}
                    placeholder="Person / Team" />
                </div>

                <div style={s.formGroup}>
                  <label style={s.label}>Status</label>
                  <select style={s.input} value={form.status}
                    onChange={e => setForm(p => ({ ...p, status: e.target.value }))}>
                    {STATUS_OPTIONS.map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>

                <div style={s.formGroup}>
                  <label style={s.label}>Priority</label>
                  <select style={s.input} value={form.priority}
                    onChange={e => setForm(p => ({ ...p, priority: e.target.value }))}>
                    {PRIORITY_OPTIONS.map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>

                <div style={s.formGroup}>
                  <label style={s.label}>Due Date</label>
                  <input style={s.input} type="date" value={form.due_date}
                    onChange={e => setForm(p => ({ ...p, due_date: e.target.value }))} />
                </div>
              </div>

              <div style={s.formGroup}>
                <label style={s.label}>Description</label>
                <textarea style={{ ...s.input, minHeight: 80, resize: "vertical" }}
                  value={form.description}
                  onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                  placeholder="Describe the architecture module..." />
              </div>
            </div>

            <div style={s.modalFooter}>
              <button style={s.cancelBtn} onClick={() => setShowModal(false)}>Cancel</button>
              <button style={s.saveBtn} onClick={handleSave}>
                <FaSave style={{ marginRight: 6 }} /> {editingId ? "Update" : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const s = {
  container: { padding: "0", color: "#fff", minHeight: "100vh" },
  pageHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24, flexWrap: "wrap", gap: 12 },
  pageTitle: { margin: 0, fontSize: 28, fontWeight: 800, color: "#fff" },
  pageSubtitle: { margin: "4px 0 0", color: "#6b7280", fontSize: 14 },
  addBtn: { display: "flex", alignItems: "center", background: "linear-gradient(135deg, #4da6ff, #a855f7)", border: "none", borderRadius: 10, color: "#fff", cursor: "pointer", padding: "11px 22px", fontWeight: 700, fontSize: 14 },
  kpiGrid: { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 },
  kpiCard: { background: "rgba(255,255,255,0.05)", borderRadius: 14, padding: "18px 20px", textAlign: "center", border: "1px solid rgba(255,255,255,0.08)" },
  toolbar: { display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap", alignItems: "center" },
  searchInput: { flex: 1, minWidth: 200, background: "rgba(255,255,255,0.07)", border: "1px solid rgba(77,166,255,0.2)", borderRadius: 10, padding: "9px 14px", color: "#fff", outline: "none", fontSize: 14 },
  filterBtn: { background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#9ca3af", cursor: "pointer", padding: "8px 14px", fontSize: 12 },
  filterBtnActive: { background: "rgba(77,166,255,0.2)", color: "#4da6ff", borderColor: "#4da6ff" },
  cardGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px,1fr))", gap: 16 },
  card: { background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: 20 },
  cardHeader: { display: "flex", gap: 12, alignItems: "flex-start" },
  cardTitle: { fontWeight: 700, fontSize: 16, color: "#f8fafc" },
  cardDesc: { fontSize: 13, color: "#94a3b8", marginTop: 4, lineHeight: 1.5 },
  cardFooter: { display: "flex", gap: 16, marginTop: 14, flexWrap: "wrap" },
  badge: { padding: "3px 10px", borderRadius: 6, fontSize: 12, fontWeight: 600 },
  iconBtn: { background: "rgba(255,255,255,0.06)", border: "none", borderRadius: 6, cursor: "pointer", padding: "6px 8px", display: "flex", alignItems: "center" },
  empty: { textAlign: "center", padding: "80px 20px", color: "#64748b" },
  overlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000 },
  modal: { background: "linear-gradient(135deg,#111827,#1e2a3a)", borderRadius: 18, padding: 28, width: "90%", maxWidth: 680, maxHeight: "90vh", overflowY: "auto", border: "1px solid rgba(77,166,255,0.2)" },
  modalHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  modalBody: { marginBottom: 20 },
  modalFooter: { display: "flex", justifyContent: "flex-end", gap: 12 },
  formGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px 20px", marginBottom: 14 },
  formGroup: { display: "flex", flexDirection: "column" },
  label: { fontSize: 13, color: "#9ca3af", marginBottom: 5 },
  input: { background: "rgba(255,255,255,0.07)", border: "1px solid rgba(77,166,255,0.3)", borderRadius: 8, padding: "9px 12px", color: "#fff", fontSize: 14, outline: "none" },
  closeBtn: { background: "rgba(255,255,255,0.1)", border: "none", borderRadius: 8, color: "#9ca3af", cursor: "pointer", padding: "6px 10px", fontSize: 16 },
  cancelBtn: { background: "rgba(255,255,255,0.1)", border: "none", borderRadius: 8, color: "#9ca3af", cursor: "pointer", padding: "10px 22px", fontSize: 14 },
  saveBtn: { background: "linear-gradient(135deg,#4da6ff,#a855f7)", border: "none", borderRadius: 8, color: "#fff", cursor: "pointer", padding: "10px 24px", fontSize: 14, fontWeight: 700, display: "flex", alignItems: "center" },
};
