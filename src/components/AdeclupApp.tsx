"use client";
import { useState, useEffect } from "react";

// ============================================================
// COLORES INSTITUCIONALES
// ============================================================
const C = {
  azul: "#0B3D8F", azulLight: "#1A56C4", azulDark: "#072970",
  verde: "#1A8C3E", verdeLight: "#22A84B",
  amarillo: "#F5C518", blanco: "#FFFFFF",
  grisClaro: "#F1F5F9", gris: "#94A3B8", grisDark: "#475569",
  texto: "#0F172A", sup: "#F8FAFC",
};

// ============================================================
// DATOS INICIALES
// ============================================================
const GRUPOS = [
  { id: 1, nombre: "Baby Vóley", dias: "Lun-Mié-Vie", hora: "3:00 PM - 4:30 PM", color: "#F5C518" },
  { id: 2, nombre: "Vóley Medio", dias: "Lun-Mié-Vie", hora: "4:30 PM - 6:00 PM", color: "#1A8C3E" },
  { id: 3, nombre: "Vóley Avanzado", dias: "Lun-Mié-Vie", hora: "6:00 PM - 7:30 PM", color: "#0B3D8F" },
  { id: 4, nombre: "Grupo Especial", dias: "Mar-Jue-Sáb", hora: "3:00 PM - 4:30 PM", color: "#E11D48" },
];

const initAlumnas = [
  { id: 1, codigo: "ADC-001", nombres: "Valentina", apellidos: "Quispe Flores", dni: "72345678", fechaNacimiento: "2012-03-15", colegio: "Manuel González Prada", grado: "6to Primaria", apoderado: "Rosa Flores", celular: "987654321", celular2: "", email: "valentina@gmail.com", fechaIngreso: "2023-01-10", grupo: 1, estado: "Activa", mensualidad: 120, observaciones: "Muy puntual" },
  { id: 2, codigo: "ADC-002", nombres: "Luciana", apellidos: "Mamani Torres", dni: "72345679", fechaNacimiento: "2010-07-22", colegio: "San Juan Bosco", grado: "2do Secundaria", apoderado: "Carmen Torres", celular: "912345678", celular2: "923456789", email: "luciana@gmail.com", fechaIngreso: "2023-02-05", grupo: 2, estado: "Activa", mensualidad: 150, observaciones: "" },
  { id: 3, codigo: "ADC-003", nombres: "Camila", apellidos: "Huanca Pérez", dni: "72345680", fechaNacimiento: "2009-11-08", colegio: "Técnico Industrial", grado: "3er Secundaria", apoderado: "Jorge Pérez", celular: "934567890", celular2: "", email: "", fechaIngreso: "2023-03-12", grupo: 3, estado: "Activa", mensualidad: 150, observaciones: "Talento especial" },
  { id: 4, codigo: "ADC-004", nombres: "Isabella", apellidos: "Condori Ramos", dni: "72345681", fechaNacimiento: "2013-06-30", colegio: "Manuel González Prada", grado: "5to Primaria", apoderado: "Ana Ramos", celular: "945678901", celular2: "", email: "isabella@gmail.com", fechaIngreso: "2023-04-01", grupo: 1, estado: "Activa", mensualidad: 120, observaciones: "" },
  { id: 5, codigo: "ADC-005", nombres: "Sofía", apellidos: "Layme Cusi", dni: "72345682", fechaNacimiento: "2011-12-20", colegio: "Fe y Alegría", grado: "1ro Secundaria", apoderado: "Pedro Cusi", celular: "956789012", celular2: "", email: "", fechaIngreso: "2023-05-15", grupo: 2, estado: "Inactiva", mensualidad: 150, observaciones: "" },
  { id: 6, codigo: "ADC-006", nombres: "Daniela", apellidos: "Ccoa Vargas", dni: "72345683", fechaNacimiento: "2008-09-05", colegio: "Nuestra Señora", grado: "4to Secundaria", apoderado: "María Vargas", celular: "978901234", celular2: "", email: "daniela@gmail.com", fechaIngreso: "2022-08-20", grupo: 3, estado: "Activa", mensualidad: 150, observaciones: "Capitana del equipo" },
];

const initPagos = [
  { id: 1, alumnaId: 1, fecha: "2024-06-05", periodo: "Junio 2024", monto: 120, metodo: "Yape", recibo: "R-001", estado: "Pagado", observaciones: "" },
  { id: 2, alumnaId: 2, fecha: "2024-06-03", periodo: "Junio 2024", monto: 150, metodo: "Efectivo", recibo: "R-002", estado: "Pagado", observaciones: "" },
  { id: 3, alumnaId: 3, fecha: "2024-05-28", periodo: "Mayo 2024", monto: 150, metodo: "Transferencia", recibo: "R-003", estado: "Pagado", observaciones: "" },
  { id: 4, alumnaId: 4, fecha: "", periodo: "Junio 2024", monto: 120, metodo: "", recibo: "", estado: "Pendiente", observaciones: "" },
  { id: 5, alumnaId: 6, fecha: "2024-06-10", periodo: "Junio 2024", monto: 150, metodo: "Plin", recibo: "R-005", estado: "Pagado", observaciones: "" },
];

const initInventario = [
  { id: 1, sku: "INV-001", nombre: "Balón Mikasa", categoria: "Balones", talla: "5", color: "Azul/Amarillo", stock: 8, stockMin: 3, stockMax: 15, precioCompra: 85, precioVenta: 120, proveedor: "Deportes Lima" },
  { id: 2, sku: "INV-002", nombre: "Rodilleras Totto", categoria: "Rodilleras", talla: "M", color: "Negro", stock: 12, stockMin: 5, stockMax: 20, precioCompra: 25, precioVenta: 45, proveedor: "Deportes Lima" },
  { id: 3, sku: "INV-003", nombre: "Polo ADECLUP", categoria: "Polos", talla: "S", color: "Azul", stock: 2, stockMin: 5, stockMax: 25, precioCompra: 30, precioVenta: 55, proveedor: "Confecciones Perú" },
  { id: 4, sku: "INV-004", nombre: "Polo ADECLUP", categoria: "Polos", talla: "M", color: "Azul", stock: 7, stockMin: 5, stockMax: 25, precioCompra: 30, precioVenta: 55, proveedor: "Confecciones Perú" },
  { id: 5, sku: "INV-005", nombre: "Short Deportivo", categoria: "Shorts", talla: "S", color: "Negro", stock: 10, stockMin: 4, stockMax: 20, precioCompra: 20, precioVenta: 38, proveedor: "Confecciones Perú" },
  { id: 6, sku: "INV-006", nombre: "Mochila ADECLUP", categoria: "Mochilas", talla: "Única", color: "Azul", stock: 4, stockMin: 2, stockMax: 10, precioCompra: 45, precioVenta: 75, proveedor: "Importaciones JL" },
];

const initCaja = [
  { id: 1, fecha: "2024-06-10", tipo: "Ingreso", categoria: "Mensualidades", descripcion: "Pago junio - Valentina Quispe", monto: 120, metodo: "Yape" },
  { id: 2, fecha: "2024-06-10", tipo: "Ingreso", categoria: "Ventas", descripcion: "Venta rodilleras x2", monto: 90, metodo: "Efectivo" },
  { id: 3, fecha: "2024-06-09", tipo: "Egreso", categoria: "Sueldos", descripcion: "Adelanto entrenadora María", monto: 300, metodo: "Efectivo" },
  { id: 4, fecha: "2024-06-08", tipo: "Ingreso", categoria: "Mensualidades", descripcion: "Pago junio - Luciana Mamani", monto: 150, metodo: "Efectivo" },
  { id: 5, fecha: "2024-06-07", tipo: "Egreso", categoria: "Compra de implementos", descripcion: "Balones Mikasa x2", monto: 170, metodo: "Transferencia" },
];

const initVentas = [
  { id: 1, fecha: "2024-06-08", cliente: "Rosa Flores", alumnaId: 1, productos: [{ invId: 2, cantidad: 2, precio: 45 }], total: 90, metodo: "Efectivo", comprobante: "V-001" },
  { id: 2, fecha: "2024-06-10", cliente: "Externo", alumnaId: null, productos: [{ invId: 1, cantidad: 1, precio: 120 }], total: 120, metodo: "Yape", comprobante: "V-002" },
];

const initAsistencia = [
  { id: 1, alumnaId: 1, fecha: "2024-06-10", estado: "Asistió" },
  { id: 2, alumnaId: 2, fecha: "2024-06-10", estado: "Asistió" },
  { id: 3, alumnaId: 3, fecha: "2024-06-10", estado: "Tardanza" },
  { id: 4, alumnaId: 4, fecha: "2024-06-10", estado: "Falta Injustificada" },
  { id: 5, alumnaId: 6, fecha: "2024-06-10", estado: "Asistió" },
];

const initEntrenadores = [
  { id: 1, nombres: "Carlos", apellidos: "Mendoza Ríos", dni: "42345678", celular: "987123456", email: "carlos@adeclup.pe", especialidad: "Vóley Avanzado", grupos: [3, 4], sueldo: 1500, estado: "Activo" },
  { id: 2, nombres: "María", apellidos: "Sánchez Vega", dni: "48765432", celular: "965432198", email: "maria@adeclup.pe", especialidad: "Baby Vóley", grupos: [1, 2], sueldo: 1200, estado: "Activo" },
];

const initTorneos = [
  { id: 1, nombre: "Copa Pichanaki 2024", fecha: "2024-05-15", categoria: "Vóley Avanzado", resultado: "2do lugar", posicion: 2, observaciones: "Excelente participación" },
  { id: 2, nombre: "Torneo Regional Junín", fecha: "2024-03-20", categoria: "Vóley Medio", resultado: "3er lugar", posicion: 3, observaciones: "Primera participación" },
];

// ============================================================
// UTILS
// ============================================================
const edad = (f: string) => {
  const h = new Date(), n = new Date(f);
  let e = h.getFullYear() - n.getFullYear();
  if (h.getMonth() - n.getMonth() < 0 || (h.getMonth() === n.getMonth() && h.getDate() < n.getDate())) e--;
  return e;
};
const fmt = (n: number) => `S/ ${Number(n).toFixed(2)}`;
const fDate = (f: string) => f ? new Date(f).toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric" }) : "—";
const wa = (cel: string, msg: string) => `https://wa.me/51${cel.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`;
const cumpleProx = (f: string) => {
  const h = new Date(), n = new Date(f);
  const p = new Date(h.getFullYear(), n.getMonth(), n.getDate());
  if (p < h) p.setFullYear(h.getFullYear() + 1);
  return (p.getTime() - h.getTime()) / 86400000 <= 30;
};

// ============================================================
// COMPONENTS BASE
// ============================================================
type BtnVariant = "primary"|"success"|"danger"|"outline"|"ghost"|"amarillo";
const Btn = ({ children, onClick, variant = "primary" as BtnVariant, size = "md", disabled = false, full = false, style: s = {} }: any) => {
  const v: any = {
    primary: { background: C.azul, color: C.blanco, border: "none" },
    success: { background: C.verde, color: C.blanco, border: "none" },
    danger: { background: "#EF4444", color: C.blanco, border: "none" },
    outline: { background: "transparent", color: C.azul, border: `1.5px solid ${C.azul}` },
    ghost: { background: C.grisClaro, color: C.texto, border: "none" },
    amarillo: { background: C.amarillo, color: C.azul, border: "none" },
  };
  const sz: any = { sm: "5px 12px", md: "8px 18px", lg: "12px 28px" };
  return (
    <button disabled={disabled} onClick={onClick} style={{
      ...v[variant], padding: sz[size], borderRadius: 8, fontWeight: 700,
      fontSize: size === "lg" ? 15 : size === "sm" ? 12 : 14,
      cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1,
      display: "inline-flex", alignItems: "center", gap: 6,
      width: full ? "100%" : "auto", justifyContent: full ? "center" : "flex-start",
      fontFamily: "inherit", ...s,
    }}>{children}</button>
  );
};

const Inp = ({ label, value, onChange, type = "text", placeholder = "", options, req = false, style: s = {} }: any) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 4, ...s }}>
    {label && <label style={{ fontSize: 12, fontWeight: 600, color: C.grisDark }}>{label}{req && <span style={{ color: "#EF4444" }}>*</span>}</label>}
    {options ? (
      <select value={value} onChange={(e: any) => onChange(e.target.value)} style={{ border: `1.5px solid #E2E8F0`, borderRadius: 8, padding: "8px 10px", fontSize: 14, background: C.blanco, color: C.texto, fontFamily: "inherit" }}>
        {options.map((o: any) => <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>)}
      </select>
    ) : (
      <input type={type} value={value} onChange={(e: any) => onChange(e.target.value)} placeholder={placeholder} style={{ border: `1.5px solid #E2E8F0`, borderRadius: 8, padding: "8px 10px", fontSize: 14, fontFamily: "inherit", outline: "none" }} />
    )}
  </div>
);

const Badge = ({ children, color = C.azul }: any) => (
  <span style={{ display: "inline-flex", alignItems: "center", padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700, backgroundColor: color + "18", color, border: `1px solid ${color}30` }}>{children}</span>
);

const EstBadge = ({ e }: any) => {
  const m: any = {
    "Activa": [C.verde, "● Activa"], "Inactiva": [C.gris, "● Inactiva"],
    "Suspendida": ["#F59E0B", "● Suspendida"], "Retirada": ["#EF4444", "● Retirada"],
    "Pagado": [C.verde, "✓ Pagado"], "Pendiente": ["#EF4444", "⚠ Pendiente"],
    "Activo": [C.verde, "● Activo"], "Inactivo": [C.gris, "● Inactivo"],
    "Asistió": [C.verde, "✓ Asistió"], "Tardanza": ["#F59E0B", "⏰ Tardanza"],
    "Falta Justificada": ["#6366F1", "○ F.Justif."], "Falta Injustificada": ["#EF4444", "✗ F.Injust."],
  };
  const [col, lbl] = m[e] || [C.gris, e];
  return <Badge color={col}>{lbl}</Badge>;
};

const KPI = ({ label, value, sub, icon, color = C.azul }: any) => (
  <div style={{ background: C.blanco, borderRadius: 14, padding: "16px 18px", border: `1px solid ${color}20`, boxShadow: `0 2px 12px ${color}10` }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
      <span style={{ fontSize: 10, fontWeight: 700, color: C.grisDark, textTransform: "uppercase", letterSpacing: "0.5px" }}>{label}</span>
      <span style={{ fontSize: 20 }}>{icon}</span>
    </div>
    <div style={{ fontSize: 26, fontWeight: 800, color, lineHeight: 1.1, marginTop: 6 }}>{value}</div>
    {sub && <div style={{ fontSize: 11, color: C.gris, marginTop: 4 }}>{sub}</div>}
  </div>
);

const Card = ({ children, title, action, style: s }: any) => (
  <div style={{ background: C.blanco, borderRadius: 14, border: "1px solid #E2E8F0", overflow: "hidden", ...s }}>
    {title && (
      <div style={{ padding: "13px 18px", borderBottom: "1px solid #F1F5F9", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontWeight: 700, fontSize: 14, color: C.texto }}>{title}</span>
        {action}
      </div>
    )}
    <div style={{ padding: "14px 18px" }}>{children}</div>
  </div>
);

const Modal = ({ open, onClose, title, children, width = 580 }: any) => {
  if (!open) return null;
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}
      onClick={(e: any) => e.target === e.currentTarget && onClose()}>
      <div style={{ background: C.blanco, borderRadius: 16, width: "100%", maxWidth: width, maxHeight: "92vh", overflow: "auto", boxShadow: "0 24px 64px rgba(0,0,0,0.3)" }}>
        <div style={{ padding: "16px 22px", borderBottom: "1px solid #F1F5F9", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, background: C.blanco, zIndex: 1 }}>
          <span style={{ fontWeight: 800, fontSize: 16 }}>{title}</span>
          <button onClick={onClose} style={{ background: C.grisClaro, border: "none", borderRadius: 8, width: 32, height: 32, cursor: "pointer", fontSize: 18, color: C.grisDark }}>×</button>
        </div>
        <div style={{ padding: "18px 22px" }}>{children}</div>
      </div>
    </div>
  );
};

const MiniBar = ({ data, h = 110 }: any) => {
  const max = Math.max(...data.map((d: any) => d.v), 1);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 5, height: h }}>
      {data.map((d: any, i: number) => (
        <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
          <div style={{ fontSize: 9, color: C.grisDark, fontWeight: 700 }}>{d.v2 || ""}</div>
          <div style={{ width: "100%", height: `${(d.v / max) * 78}%`, background: d.c || C.azul, borderRadius: "4px 4px 0 0", minHeight: 4 }} />
          <div style={{ fontSize: 9, color: C.grisDark, fontWeight: 600 }}>{d.l}</div>
        </div>
      ))}
    </div>
  );
};

const Tbl = ({ cols, data, empty = "Sin datos" }: any) => (
  <div style={{ overflowX: "auto" }}>
    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
      <thead>
        <tr style={{ borderBottom: `2px solid ${C.azul}18` }}>
          {cols.map((c: any, i: number) => <th key={i} style={{ padding: "9px 10px", textAlign: "left", fontWeight: 700, color: C.azul, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.5px", whiteSpace: "nowrap" }}>{c.h}</th>)}
        </tr>
      </thead>
      <tbody>
        {data.length === 0
          ? <tr><td colSpan={cols.length} style={{ textAlign: "center", padding: 28, color: C.gris }}>{empty}</td></tr>
          : data.map((row: any, ri: number) => (
            <tr key={ri} style={{ borderBottom: "1px solid #F1F5F9" }}
              onMouseEnter={(e: any) => e.currentTarget.style.background = C.sup}
              onMouseLeave={(e: any) => e.currentTarget.style.background = ""}>
              {cols.map((c: any, ci: number) => <td key={ci} style={{ padding: "9px 10px", whiteSpace: c.nw ? "nowrap" : "normal" }}>{c.r ? c.r(row) : row[c.k]}</td>)}
            </tr>
          ))
        }
      </tbody>
    </table>
  </div>
);

// ============================================================
// LOGO
// ============================================================
const Logo = ({ size = 40, text = false }: any) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <circle cx="40" cy="40" r="38" fill={C.azul} stroke={C.amarillo} strokeWidth="3" />
      <circle cx="40" cy="40" r="26" fill="none" stroke={C.blanco} strokeWidth="2" strokeDasharray="4 2" />
      <circle cx="40" cy="40" r="12" fill={C.verde} />
      <text x="40" y="45" textAnchor="middle" fill={C.blanco} fontSize="11" fontWeight="800" fontFamily="Arial">ADC</text>
      <path d="M28 20 L40 10 L52 20" stroke={C.amarillo} strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
    {text && (
      <div>
        <div style={{ fontWeight: 800, fontSize: 14, color: C.azul, lineHeight: 1.1 }}>ADECLUP</div>
        <div style={{ fontWeight: 700, fontSize: 9, color: C.verde, letterSpacing: "1.5px" }}>MANAGER PRO</div>
      </div>
    )}
  </div>
);

// ============================================================
// LOGIN
// ============================================================
const Login = ({ onLogin }: any) => {
  const [u, setU] = useState(""), [p, setP] = useState(""), [err, setErr] = useState(""), [load, setLoad] = useState(false);
  const login = () => {
    setLoad(true);
    setTimeout(() => {
      if (u === "Adeclup2011" && p === "Favichu2026") onLogin({ nombre: "Administrador Principal", rol: "Administrador" });
      else { setErr("Usuario o contraseña incorrectos."); setLoad(false); }
    }, 700);
  };
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: `linear-gradient(135deg, ${C.azulDark} 0%, ${C.azul} 55%, ${C.azulLight} 100%)`, padding: 16, position: "relative", overflow: "hidden" }}>
      {[300, 200, 150].map((sz, i) => (
        <div key={i} style={{ position: "absolute", width: sz, height: sz, borderRadius: "50%", border: `2px solid rgba(255,255,255,0.06)`, top: ["8%","62%","35%"][i], left: ["68%","3%","80%"][i] }} />
      ))}
      <div style={{ background: "rgba(255,255,255,0.97)", borderRadius: 20, padding: "40px 36px", width: "100%", maxWidth: 400, boxShadow: "0 30px 80px rgba(0,0,0,0.35)", position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: 30 }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}><Logo size={60} /></div>
          <h1 style={{ fontSize: 20, fontWeight: 900, color: C.azul, margin: 0 }}>ADECLUP MANAGER</h1>
          <p style={{ fontSize: 11, color: C.verde, fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", margin: "4px 0 0" }}>PRO ENTERPRISE</p>
          <p style={{ fontSize: 12, color: C.gris, margin: "8px 0 0" }}>Sistema Integral de Gestión Deportiva</p>
          <p style={{ fontSize: 11, color: C.gris, margin: "2px 0 0" }}>📍 Pichanaki, Perú</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
          <Inp label="Usuario" value={u} onChange={setU} placeholder="Tu usuario" />
          <Inp label="Contraseña" type="password" value={p} onChange={setP} placeholder="Tu contraseña" />
          {err && <div style={{ background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 8, padding: "9px 13px", color: "#EF4444", fontSize: 13 }}>{err}</div>}
          <Btn onClick={login} disabled={load} size="lg" full>{load ? "⏳ Verificando..." : "🔐 Ingresar al Sistema"}</Btn>
        </div>
        <div style={{ background: C.grisClaro, borderRadius: 8, padding: "10px 14px", marginTop: 16, fontSize: 12 }}>
          <strong style={{ color: C.azul }}>👤 Usuario:</strong> Adeclup2011<br />
          <strong style={{ color: C.azul }}>🔑 Contraseña:</strong> Favichu2026
        </div>
        <div style={{ textAlign: "center", marginTop: 14, fontSize: 10, color: C.gris }}>© 2024 Academia Deportiva ADECLUP · Pichanaki, Junín, Perú</div>
      </div>
    </div>
  );
};

// ============================================================
// NAV
// ============================================================
const NAV = [
  { id: "dashboard", label: "Dashboard", icon: "📊", g: "Principal" },
  { id: "alumnas", label: "Alumnas", icon: "👧", g: "Gestión" },
  { id: "asistencia", label: "Asistencia", icon: "✅", g: "Gestión" },
  { id: "pagos", label: "Pagos", icon: "💳", g: "Gestión" },
  { id: "horarios", label: "Horarios", icon: "🕐", g: "Gestión" },
  { id: "entrenadores", label: "Entrenadores", icon: "🏋️", g: "Gestión" },
  { id: "torneos", label: "Torneos", icon: "🏆", g: "Gestión" },
  { id: "inventario", label: "Inventario", icon: "📦", g: "Tienda" },
  { id: "ventas", label: "Ventas", icon: "🛒", g: "Tienda" },
  { id: "caja", label: "Caja Diaria", icon: "💰", g: "Finanzas" },
  { id: "tesoreria", label: "Tesorería", icon: "📈", g: "Finanzas" },
  { id: "cumpleanos", label: "Cumpleaños", icon: "🎂", g: "Extras" },
  { id: "comunicaciones", label: "Comunicaciones", icon: "📢", g: "Extras" },
  { id: "reportes", label: "Reportes", icon: "📋", g: "Extras" },
];

const Sidebar = ({ active, onNav, col, user }: any) => {
  const groups = [...new Set(NAV.map(n => n.g))];
  return (
    <div style={{ width: col ? 62 : 218, minHeight: "100vh", background: C.azulDark, display: "flex", flexDirection: "column", transition: "width 0.2s", position: "fixed", top: 0, left: 0, zIndex: 100, overflowY: "auto", overflowX: "hidden" }}>
      <div style={{ padding: "16px 12px 12px", borderBottom: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", gap: 10 }}>
        <Logo size={30} />
        {!col && <div><div style={{ fontWeight: 800, fontSize: 11, color: C.blanco }}>ADECLUP</div><div style={{ fontSize: 9, color: C.amarillo, letterSpacing: "1px" }}>MANAGER PRO</div></div>}
      </div>
      <div style={{ flex: 1, padding: "6px 0" }}>
        {groups.map(g => (
          <div key={g}>
            {!col && <div style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.3)", padding: "10px 14px 3px", letterSpacing: "1.5px", textTransform: "uppercase" }}>{g}</div>}
            {NAV.filter(n => n.g === g).map(item => (
              <button key={item.id} onClick={() => onNav(item.id)} style={{
                width: "100%", padding: col ? "9px 0" : "8px 14px",
                display: "flex", alignItems: "center", gap: 9, cursor: "pointer", border: "none",
                background: active === item.id ? "rgba(255,255,255,0.12)" : "transparent",
                color: active === item.id ? C.amarillo : "rgba(255,255,255,0.72)",
                fontSize: 13, fontWeight: active === item.id ? 700 : 400,
                justifyContent: col ? "center" : "flex-start",
                borderLeft: active === item.id ? `3px solid ${C.amarillo}` : "3px solid transparent",
                fontFamily: "inherit",
              }}>
                <span style={{ fontSize: 15 }}>{item.icon}</span>
                {!col && item.label}
              </button>
            ))}
          </div>
        ))}
      </div>
      {!col && (
        <div style={{ padding: "10px 14px", borderTop: "1px solid rgba(255,255,255,0.1)", fontSize: 11, color: "rgba(255,255,255,0.45)" }}>
          <div style={{ fontWeight: 700, color: "rgba(255,255,255,0.65)" }}>{user?.nombre}</div>
          <div>{user?.rol}</div>
        </div>
      )}
    </div>
  );
};

// ============================================================
// DASHBOARD
// ============================================================
const Dashboard = ({ alumnas, pagos, inventario, caja, torneos, asistencia }: any) => {
  const activas = alumnas.filter((a: any) => a.estado === "Activa").length;
  const pendientes = pagos.filter((p: any) => p.estado === "Pendiente").length;
  const ingresosMes = caja.filter((c: any) => c.tipo === "Ingreso" && c.fecha.startsWith("2024-06")).reduce((s: number, c: any) => s + c.monto, 0);
  const egresosMes = caja.filter((c: any) => c.tipo === "Egreso" && c.fecha.startsWith("2024-06")).reduce((s: number, c: any) => s + c.monto, 0);
  const stockBajo = inventario.filter((i: any) => i.stock <= i.stockMin).length;
  const cumple = alumnas.filter((a: any) => cumpleProx(a.fechaNacimiento)).length;
  const meses = ["E","F","M","A","M","J"];
  const ingData = meses.map((l, i) => ({ l, v: [2200,2800,3100,2900,3400,ingresosMes||3800][i], c: C.verde }));
  const egData = meses.map((l, i) => ({ l, v: [1200,1500,1800,1600,1900,egresosMes||2100][i], c: "#EF4444" }));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 12 }}>
        <KPI label="Total Alumnas" value={alumnas.length} sub={`${activas} activas`} icon="👧" color={C.azul} />
        <KPI label="Pagos Pendientes" value={pendientes} sub="Morosidad" icon="⚠️" color="#EF4444" />
        <KPI label="Ingresos Junio" value={fmt(ingresosMes)} icon="💰" color={C.verde} />
        <KPI label="Utilidad Neta" value={fmt(ingresosMes - egresosMes)} icon="📈" color={ingresosMes - egresosMes >= 0 ? C.verde : "#EF4444"} />
        <KPI label="Stock Bajo" value={stockBajo} sub="productos" icon="📦" color={stockBajo > 0 ? "#F59E0B" : C.verde} />
        <KPI label="Cumpleaños" value={cumple} sub="próximos 30 días" icon="🎂" color={C.amarillo} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <Card title="📈 Ingresos 2024"><MiniBar data={ingData} /></Card>
        <Card title="📉 Egresos 2024"><MiniBar data={egData} /></Card>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <Card title="👧 Estado Alumnas">
          {[["Activas",C.verde],["Inactivas",C.gris],["Suspendidas","#F59E0B"],["Retiradas","#EF4444"]].map(([lbl,col]) => (
            <div key={lbl as string} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: "1px solid #F1F5F9", fontSize: 13 }}>
              <span>{lbl as string}</span>
              <strong style={{ color: col as string }}>{alumnas.filter((a: any) => a.estado === (lbl as string).slice(0,-1) || (lbl === "Activas" && a.estado === "Activa") || (lbl === "Inactivas" && a.estado === "Inactiva") || (lbl === "Suspendidas" && a.estado === "Suspendida") || (lbl === "Retiradas" && a.estado === "Retirada")).length}</strong>
            </div>
          ))}
        </Card>
        <Card title="📦 Stock Bajo — Alertas">
          {inventario.filter((i: any) => i.stock <= i.stockMin).length === 0
            ? <div style={{ color: C.verde, textAlign: "center", padding: 16, fontSize: 13 }}>✅ Todo en niveles óptimos</div>
            : inventario.filter((i: any) => i.stock <= i.stockMin).map((p: any) => (
              <div key={p.id} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid #F1F5F9", fontSize: 12 }}>
                <span>{p.nombre} ({p.talla})</span>
                <span style={{ color: "#EF4444", fontWeight: 700 }}>{p.stock} unid.</span>
              </div>
            ))
          }
        </Card>
      </div>
    </div>
  );
};

// ============================================================
// ALUMNAS
// ============================================================
const Alumnas = ({ alumnas, setAlumnas }: any) => {
  const [filtro, setFiltro] = useState(""), [estFiltro, setEst] = useState("Todas");
  const [modal, setModal] = useState(false), [ed, setEd] = useState<any>(null), [perfil, setPerfil] = useState<any>(null);
  const empty = { nombres:"",apellidos:"",dni:"",fechaNacimiento:"",colegio:"",grado:"",apoderado:"",celular:"",celular2:"",email:"",fechaIngreso:new Date().toISOString().slice(0,10),grupo:1,estado:"Activa",mensualidad:150,observaciones:"" };
  const [form, setForm] = useState<any>(empty);
  const f = (k: string, v: any) => setForm((p: any) => ({ ...p, [k]: v }));
  const list = alumnas.filter((a: any) => {
    const m = `${a.nombres} ${a.apellidos} ${a.codigo} ${a.dni}`.toLowerCase().includes(filtro.toLowerCase());
    return m && (estFiltro === "Todas" || a.estado === estFiltro);
  });
  const save = () => {
    if (!form.nombres || !form.apellidos) return alert("Nombres y apellidos son obligatorios");
    if (ed) setAlumnas((p: any) => p.map((a: any) => a.id === ed.id ? { ...ed, ...form } : a));
    else setAlumnas((p: any) => [...p, { ...form, id: Date.now(), codigo: `ADC-${String(p.length+1).padStart(3,"0")}` }]);
    setModal(false); setEd(null); setForm(empty);
  };
  const gNom = (id: number) => GRUPOS.find(g => g.id === id)?.nombre || "—";
  if (perfil) {
    const a = perfil;
    return (
      <div>
        <Btn onClick={() => setPerfil(null)} variant="ghost" size="sm" style={{ marginBottom: 14 }}>← Volver</Btn>
        <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: 16 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <Card>
              <div style={{ textAlign: "center" }}>
                <div style={{ width: 72, height: 72, borderRadius: "50%", background: `linear-gradient(135deg,${C.azul},${C.verde})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, margin: "0 auto 10px", color: C.blanco, fontWeight: 700 }}>{a.nombres[0]}</div>
                <div style={{ fontWeight: 800, fontSize: 16 }}>{a.nombres} {a.apellidos}</div>
                <div style={{ fontSize: 12, color: C.gris, margin: "3px 0 8px" }}>{a.codigo}</div>
                <EstBadge e={a.estado} />
              </div>
              <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 6 }}>
                {[["DNI",a.dni],["Edad",`${edad(a.fechaNacimiento)} años`],["Colegio",a.colegio],["Grado",a.grado],["Grupo",gNom(a.grupo)],["Mensualidad",fmt(a.mensualidad)],["Ingreso",fDate(a.fechaIngreso)]].map(([k,v]) => (
                  <div key={k as string} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, borderBottom: "1px solid #F1F5F9", paddingBottom: 5 }}>
                    <span style={{ color: C.gris }}>{k as string}</span><strong>{v as string}</strong>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
                <Btn onClick={() => { setEd(a); setForm(a); setModal(true); }} variant="outline" size="sm">✏️ Editar</Btn>
                {a.celular && <a href={wa(a.celular, `Hola ${a.apoderado}, saludos de ADECLUP.`)} target="_blank" rel="noreferrer"><Btn variant="success" size="sm">💬</Btn></a>}
              </div>
            </Card>
            <Card title="🏅 Carnet Digital">
              <div style={{ background: `linear-gradient(135deg,${C.azul},${C.azulLight})`, borderRadius: 10, padding: "18px 14px", color: C.blanco, position: "relative" }}>
                <div style={{ fontSize: 9, letterSpacing: "2px", opacity: 0.7 }}>ACADEMIA DEPORTIVA</div>
                <div style={{ fontSize: 14, fontWeight: 900, letterSpacing: "1px" }}>ADECLUP</div>
                <div style={{ margin: "10px 0" }}>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{a.nombres} {a.apellidos}</div>
                  <div style={{ fontSize: 11, opacity: 0.8 }}>{gNom(a.grupo)}</div>
                </div>
                <div style={{ fontSize: 10, opacity: 0.6 }}>Código: {a.codigo}</div>
                <div style={{ position: "absolute", top: 14, right: 14, width: 40, height: 40, background: C.blanco, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: C.azul, fontWeight: 800, textAlign: "center", lineHeight: 1.2 }}>QR<br/>CODE</div>
              </div>
            </Card>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <Card title="👤 Apoderado">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {[["Nombre",a.apoderado],["Celular",a.celular],["Celular 2",a.celular2||"—"],["Email",a.email||"—"]].map(([k,v]) => (
                  <div key={k as string}><div style={{ fontSize: 11, color: C.gris, fontWeight: 600 }}>{k as string}</div><div style={{ fontSize: 13, fontWeight: 700 }}>{v as string}</div></div>
                ))}
              </div>
            </Card>
            <Card title="📊 Evaluación Deportiva">
              {["Saque","Recepción","Armado","Ataque","Defensa","Desplazamiento","Disciplina","Liderazgo"].map(hab => {
                const val = ((a.id * hab.length) % 4) + 6;
                return (
                  <div key={hab} style={{ display: "flex", alignItems: "center", gap: 10, padding: "4px 0", borderBottom: "1px solid #F1F5F9" }}>
                    <span style={{ fontSize: 12, width: 110 }}>{hab}</span>
                    <div style={{ flex: 1, height: 7, background: C.grisClaro, borderRadius: 4 }}>
                      <div style={{ height: 7, width: `${val*10}%`, background: val>=8?C.verde:C.azul, borderRadius: 4 }} />
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 700, color: C.azul, width: 20, textAlign: "right" }}>{val}</span>
                  </div>
                );
              })}
            </Card>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div>
      <div style={{ display: "flex", gap: 10, marginBottom: 14, flexWrap: "wrap" }}>
        <input value={filtro} onChange={e => setFiltro(e.target.value)} placeholder="🔍 Buscar alumna..." style={{ flex: 1, minWidth: 180, border: "1.5px solid #E2E8F0", borderRadius: 8, padding: "8px 12px", fontSize: 14 }} />
        <select value={estFiltro} onChange={e => setEst(e.target.value)} style={{ border: "1.5px solid #E2E8F0", borderRadius: 8, padding: "8px 12px", fontSize: 14 }}>
          {["Todas","Activa","Inactiva","Suspendida","Retirada"].map(e => <option key={e}>{e}</option>)}
        </select>
        <Btn onClick={() => { setEd(null); setForm(empty); setModal(true); }}>+ Nueva Alumna</Btn>
      </div>
      <Card>
        <Tbl cols={[
          { h: "Código", k: "codigo", nw: true },
          { h: "Alumna", r: (a: any) => <button onClick={() => setPerfil(a)} style={{ background: "none", border: "none", cursor: "pointer", fontWeight: 700, color: C.azul, fontSize: 13, fontFamily: "inherit" }}>{a.nombres} {a.apellidos}</button> },
          { h: "Edad", r: (a: any) => `${edad(a.fechaNacimiento)} años` },
          { h: "Grupo", r: (a: any) => <Badge color={GRUPOS.find(g => g.id===a.grupo)?.color||C.azul}>{gNom(a.grupo)}</Badge> },
          { h: "Apoderado", k: "apoderado" },
          { h: "Celular", k: "celular" },
          { h: "Mensual.", r: (a: any) => fmt(a.mensualidad), nw: true },
          { h: "Estado", r: (a: any) => <EstBadge e={a.estado} /> },
          { h: "", r: (a: any) => <div style={{ display:"flex",gap:5 }}><Btn onClick={() => setPerfil(a)} variant="ghost" size="sm">👁</Btn><Btn onClick={() => { setEd(a); setForm(a); setModal(true); }} variant="outline" size="sm">✏️</Btn>{a.celular&&<a href={wa(a.celular,`Hola ${a.apoderado}, saludos de ADECLUP.`)} target="_blank" rel="noreferrer"><Btn variant="success" size="sm">💬</Btn></a>}</div> },
        ]} data={list} empty="No se encontraron alumnas" />
      </Card>
      <Modal open={modal} onClose={() => setModal(false)} title={ed ? "✏️ Editar Alumna" : "➕ Nueva Alumna"} width={650}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Inp label="Nombres" value={form.nombres} onChange={(v: string) => f("nombres",v)} req />
          <Inp label="Apellidos" value={form.apellidos} onChange={(v: string) => f("apellidos",v)} req />
          <Inp label="DNI" value={form.dni} onChange={(v: string) => f("dni",v)} />
          <Inp label="Fecha Nacimiento" type="date" value={form.fechaNacimiento} onChange={(v: string) => f("fechaNacimiento",v)} />
          <Inp label="Colegio" value={form.colegio} onChange={(v: string) => { f("colegio",v); f("mensualidad", v==="Manuel González Prada"?120:150); }} options={["","Manuel González Prada","San Juan Bosco","Técnico Industrial","Fe y Alegría","Nuestra Señora","Otro"]} />
          <Inp label="Grado" value={form.grado} onChange={(v: string) => f("grado",v)} />
          <Inp label="Apoderado" value={form.apoderado} onChange={(v: string) => f("apoderado",v)} />
          <Inp label="Celular" value={form.celular} onChange={(v: string) => f("celular",v)} />
          <Inp label="Celular 2" value={form.celular2} onChange={(v: string) => f("celular2",v)} />
          <Inp label="Email" type="email" value={form.email} onChange={(v: string) => f("email",v)} />
          <Inp label="Grupo" value={form.grupo} onChange={(v: string) => f("grupo",Number(v))} options={GRUPOS.map(g => ({ value: g.id, label: g.nombre }))} />
          <Inp label="Estado" value={form.estado} onChange={(v: string) => f("estado",v)} options={["Activa","Inactiva","Suspendida","Retirada"]} />
          <Inp label="Fecha Ingreso" type="date" value={form.fechaIngreso} onChange={(v: string) => f("fechaIngreso",v)} />
          <Inp label="Mensualidad (S/)" type="number" value={form.mensualidad} onChange={(v: string) => f("mensualidad",Number(v))} />
        </div>
        {form.colegio === "Manuel González Prada" && <div style={{ background:"#EFF6FF",borderRadius:8,padding:"7px 12px",marginTop:10,fontSize:12,color:C.azul }}>ℹ️ Tarifa especial: <strong>S/ 120</strong></div>}
        <Inp label="Observaciones" value={form.observaciones} onChange={(v: string) => f("observaciones",v)} style={{ marginTop: 12 }} />
        <div style={{ display: "flex", gap: 10, marginTop: 18, justifyContent: "flex-end" }}>
          <Btn onClick={() => setModal(false)} variant="ghost">Cancelar</Btn>
          <Btn onClick={save} variant="primary">💾 Guardar</Btn>
        </div>
      </Modal>
    </div>
  );
};

// ============================================================
// ASISTENCIA
// ============================================================
const Asistencia = ({ alumnas, asistencia, setAsistencia }: any) => {
  const [fecha, setFecha] = useState("2024-06-10"), [grupo, setGrupo] = useState(0);
  const hoy = asistencia.filter((a: any) => a.fecha === fecha);
  const getEst = (id: number) => hoy.find((a: any) => a.alumnaId === id)?.estado || "";
  const reg = (id: number, est: string) => {
    setAsistencia((prev: any) => {
      const ex = prev.find((a: any) => a.alumnaId === id && a.fecha === fecha);
      if (ex) return prev.map((a: any) => a.alumnaId === id && a.fecha === fecha ? { ...a, estado: est } : a);
      return [...prev, { id: Date.now()+id, alumnaId: id, fecha, estado: est }];
    });
  };
  const lista = alumnas.filter((a: any) => a.estado === "Activa" && (grupo === 0 || a.grupo === grupo));
  const stats = { asistio: hoy.filter((a: any) => a.estado==="Asistió").length, tardanza: hoy.filter((a: any) => a.estado==="Tardanza").length, fj: hoy.filter((a: any) => a.estado==="Falta Justificada").length, fi: hoy.filter((a: any) => a.estado==="Falta Injustificada").length };
  return (
    <div>
      <div style={{ display: "flex", gap: 10, marginBottom: 14, flexWrap: "wrap" }}>
        <input type="date" value={fecha} onChange={e => setFecha(e.target.value)} style={{ border: "1.5px solid #E2E8F0", borderRadius: 8, padding: "8px 12px", fontSize: 14 }} />
        <select value={grupo} onChange={e => setGrupo(Number(e.target.value))} style={{ border: "1.5px solid #E2E8F0", borderRadius: 8, padding: "8px 12px", fontSize: 14 }}>
          <option value={0}>Todos los grupos</option>
          {GRUPOS.map(g => <option key={g.id} value={g.id}>{g.nombre}</option>)}
        </select>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 14 }}>
        <KPI label="Asistió" value={stats.asistio} icon="✅" color={C.verde} />
        <KPI label="Tardanza" value={stats.tardanza} icon="⏰" color="#F59E0B" />
        <KPI label="F.Justificada" value={stats.fj} icon="📋" color="#6366F1" />
        <KPI label="F.Injustificada" value={stats.fi} icon="❌" color="#EF4444" />
      </div>
      <Card title={`📋 Asistencia — ${fDate(fecha)}`}>
        <Tbl cols={[
          { h: "Alumna", r: (a: any) => `${a.nombres} ${a.apellidos}` },
          { h: "Grupo", r: (a: any) => GRUPOS.find(g => g.id===a.grupo)?.nombre },
          { h: "Estado", r: (a: any) => getEst(a.id) ? <EstBadge e={getEst(a.id)} /> : <span style={{ color:C.gris,fontSize:12 }}>Sin registro</span> },
          { h: "Marcar", r: (a: any) => (
            <div style={{ display:"flex",gap:4 }}>
              {[["A","Asistió",C.verde],["T","Tardanza","#F59E0B"],["FJ","Falta Justificada","#6366F1"],["FI","Falta Injustificada","#EF4444"]].map(([lbl,est,col]) => (
                <button key={est as string} onClick={() => reg(a.id,est as string)} style={{ padding:"3px 7px",borderRadius:5,border:`1.5px solid ${col}`,background:getEst(a.id)===est?col:"transparent",color:getEst(a.id)===est?C.blanco:col,cursor:"pointer",fontSize:10,fontWeight:700,fontFamily:"inherit" }}>{lbl as string}</button>
              ))}
            </div>
          ) },
        ]} data={lista} />
      </Card>
    </div>
  );
};

// ============================================================
// PAGOS
// ============================================================
const Pagos = ({ alumnas, pagos, setPagos }: any) => {
  const [modal, setModal] = useState(false);
  const empty = { alumnaId:"",fecha:new Date().toISOString().slice(0,10),periodo:"",monto:"",metodo:"Efectivo",recibo:"",estado:"Pagado",observaciones:"" };
  const [form, setForm] = useState<any>(empty);
  const f = (k: string, v: any) => setForm((p: any) => ({ ...p, [k]: v }));
  const save = () => {
    if (!form.alumnaId) return alert("Selecciona una alumna");
    setPagos((p: any) => [...p, { ...form, id: Date.now(), alumnaId: Number(form.alumnaId), monto: Number(form.monto) }]);
    setModal(false); setForm(empty);
  };
  const activas = alumnas.filter((a: any) => a.estado === "Activa").map((a: any) => {
    const ult = pagos.filter((p: any) => p.alumnaId===a.id && p.estado==="Pagado").sort((x: any,y: any) => y.fecha>x.fecha?1:-1)[0];
    const pend = pagos.find((p: any) => p.alumnaId===a.id && p.estado==="Pendiente");
    return { ...a, ult, pend };
  });
  const totalCobrado = pagos.filter((p: any) => p.estado==="Pagado" && p.fecha?.startsWith("2024-06")).reduce((s: number,p: any)=>s+p.monto,0);
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 14 }}>
        <KPI label="Cobrado (Mes)" value={fmt(totalCobrado)} icon="💰" color={C.verde} />
        <KPI label="Pagos Pendientes" value={pagos.filter((p: any)=>p.estado==="Pendiente").length} icon="⚠️" color="#EF4444" />
        <KPI label="Por Cobrar" value={fmt(pagos.filter((p: any)=>p.estado==="Pendiente").reduce((s: number,p: any)=>s+p.monto,0))} icon="📋" color="#F59E0B" />
      </div>
      <div style={{ display:"flex",justifyContent:"flex-end",marginBottom:12 }}>
        <Btn onClick={() => setModal(true)}>+ Registrar Pago</Btn>
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:14 }}>
        <Card title="📋 Estado Alumnas Activas">
          <Tbl cols={[
            { h:"Alumna",r:(a: any)=>`${a.nombres} ${a.apellidos}` },
            { h:"Mensual.",r:(a: any)=>fmt(a.mensualidad),nw:true },
            { h:"Últ. Pago",r:(a: any)=>a.ult?fDate(a.ult.fecha):"Sin pago",nw:true },
            { h:"Estado",r:(a: any)=>a.pend?<Badge color="#EF4444">🔴 Pendiente</Badge>:<Badge color={C.verde}>🟢 Al día</Badge> },
            { h:"",r:(a: any)=>a.pend&&a.celular?<a href={wa(a.celular,`Estimado/a ${a.apoderado}, recuerde su mensualidad pendiente de ${fmt(a.mensualidad)} en ADECLUP. Gracias.`)} target="_blank" rel="noreferrer"><Btn variant="success" size="sm">💬</Btn></a>:null },
          ]} data={activas} />
        </Card>
        <Card title="🧾 Historial de Pagos">
          <Tbl cols={[
            { h:"Alumna",r:(p: any)=>{const a=alumnas.find((al: any)=>al.id===p.alumnaId);return a?`${a.nombres} ${a.apellidos}`:"—";}},
            { h:"Periodo",k:"periodo" },
            { h:"Monto",r:(p: any)=>fmt(p.monto),nw:true },
            { h:"Método",k:"metodo" },
            { h:"Estado",r:(p: any)=><EstBadge e={p.estado} /> },
          ]} data={pagos} />
        </Card>
      </div>
      <Modal open={modal} onClose={() => setModal(false)} title="➕ Registrar Pago">
        <div style={{ display:"flex",flexDirection:"column",gap:13 }}>
          <Inp label="Alumna" value={form.alumnaId} onChange={(v: string)=>{ const a=alumnas.find((al: any)=>al.id===Number(v)); f("alumnaId",v); if(a)f("monto",a.mensualidad); }} options={[{value:"",label:"Seleccionar..."},...alumnas.filter((a: any)=>a.estado==="Activa").map((a: any)=>({value:a.id,label:`${a.nombres} ${a.apellidos}`}))]} />
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12 }}>
            <Inp label="Periodo" placeholder="ej: Junio 2024" value={form.periodo} onChange={(v: string)=>f("periodo",v)} />
            <Inp label="Fecha" type="date" value={form.fecha} onChange={(v: string)=>f("fecha",v)} />
            <Inp label="Monto (S/)" type="number" value={form.monto} onChange={(v: string)=>f("monto",v)} />
            <Inp label="Método" value={form.metodo} onChange={(v: string)=>f("metodo",v)} options={["Efectivo","Yape","Plin","Transferencia","Tarjeta"]} />
            <Inp label="N° Recibo" value={form.recibo} onChange={(v: string)=>f("recibo",v)} placeholder="ej: R-010" />
            <Inp label="Estado" value={form.estado} onChange={(v: string)=>f("estado",v)} options={["Pagado","Pendiente"]} />
          </div>
          <div style={{ display:"flex",gap:10,justifyContent:"flex-end" }}>
            <Btn onClick={() => setModal(false)} variant="ghost">Cancelar</Btn>
            <Btn onClick={save} variant="success">💾 Registrar</Btn>
          </div>
        </div>
      </Modal>
    </div>
  );
};

// ============================================================
// INVENTARIO
// ============================================================
const Inventario = ({ inventario, setInventario }: any) => {
  const [modal, setModal] = useState(false), [ed, setEd] = useState<any>(null);
  const empty = { nombre:"",categoria:"Balones",talla:"",color:"",stock:0,stockMin:3,stockMax:20,precioCompra:0,precioVenta:0,proveedor:"" };
  const [form, setForm] = useState<any>(empty);
  const f = (k: string,v: any) => setForm((p: any)=>({...p,[k]:v}));
  const save = () => {
    if(ed) setInventario((p: any)=>p.map((i: any)=>i.id===ed.id?{...ed,...form}:i));
    else setInventario((p: any)=>[...p,{...form,id:Date.now(),sku:`INV-${String(p.length+1).padStart(3,"0")}`}]);
    setModal(false); setEd(null); setForm(empty);
  };
  const alertas = inventario.filter((i: any)=>i.stock<=i.stockMin);
  return (
    <div>
      {alertas.length>0 && <div style={{ background:"#FEF3C7",border:"1px solid #F59E0B",borderRadius:10,padding:"10px 14px",marginBottom:14,fontSize:13 }}>⚠️ <strong>Stock bajo:</strong> {alertas.map((i: any)=>i.nombre).join(", ")}</div>}
      <div style={{ display:"flex",justifyContent:"flex-end",marginBottom:12 }}>
        <Btn onClick={() => { setEd(null); setForm(empty); setModal(true); }}>+ Nuevo Producto</Btn>
      </div>
      <Card>
        <Tbl cols={[
          {h:"SKU",k:"sku",nw:true},
          {h:"Producto",k:"nombre"},
          {h:"Categoría",r:(i: any)=><Badge>{i.categoria}</Badge>},
          {h:"Talla/Color",r:(i: any)=>`${i.talla}/${i.color}`},
          {h:"Stock",r:(i: any)=><span style={{fontWeight:700,color:i.stock<=i.stockMin?"#EF4444":C.verde}}>{i.stock}</span>},
          {h:"P.Compra",r:(i: any)=>fmt(i.precioCompra),nw:true},
          {h:"P.Venta",r:(i: any)=>fmt(i.precioVenta),nw:true},
          {h:"Proveedor",k:"proveedor"},
          {h:"",r:(i: any)=><Btn onClick={()=>{setEd(i);setForm(i);setModal(true);}} variant="outline" size="sm">✏️</Btn>},
        ]} data={inventario} />
      </Card>
      <Modal open={modal} onClose={()=>setModal(false)} title={ed?"✏️ Editar":"➕ Nuevo Producto"}>
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12 }}>
          <Inp label="Nombre" value={form.nombre} onChange={(v: string)=>f("nombre",v)} />
          <Inp label="Categoría" value={form.categoria} onChange={(v: string)=>f("categoria",v)} options={["Balones","Rodilleras","Polos","Casacas","Shorts","Mochilas","Medias","Botellas","Accesorios"]} />
          <Inp label="Talla" value={form.talla} onChange={(v: string)=>f("talla",v)} />
          <Inp label="Color" value={form.color} onChange={(v: string)=>f("color",v)} />
          <Inp label="Stock" type="number" value={form.stock} onChange={(v: string)=>f("stock",Number(v))} />
          <Inp label="Stock Mínimo" type="number" value={form.stockMin} onChange={(v: string)=>f("stockMin",Number(v))} />
          <Inp label="P. Compra (S/)" type="number" value={form.precioCompra} onChange={(v: string)=>f("precioCompra",Number(v))} />
          <Inp label="P. Venta (S/)" type="number" value={form.precioVenta} onChange={(v: string)=>f("precioVenta",Number(v))} />
          <Inp label="Proveedor" value={form.proveedor} onChange={(v: string)=>f("proveedor",v)} style={{gridColumn:"span 2"}} />
        </div>
        <div style={{ display:"flex",gap:10,marginTop:16,justifyContent:"flex-end" }}>
          <Btn onClick={()=>setModal(false)} variant="ghost">Cancelar</Btn>
          <Btn onClick={save}>💾 Guardar</Btn>
        </div>
      </Modal>
    </div>
  );
};

// ============================================================
// VENTAS
// ============================================================
const Ventas = ({ ventas, setVentas, inventario, setInventario, alumnas }: any) => {
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState<any>({ cliente:"",alumnaId:"",prodId:"",cantidad:1,descuento:0,metodo:"Efectivo" });
  const f = (k: string,v: any) => setForm((p: any)=>({...p,[k]:v}));
  const prod = inventario.find((i: any)=>i.id===Number(form.prodId));
  const sub = prod?prod.precioVenta*form.cantidad:0;
  const total = sub - sub*form.descuento/100;
  const save = () => {
    if(!prod||form.cantidad<1) return alert("Selecciona producto y cantidad");
    if(prod.stock<form.cantidad) return alert(`Stock insuficiente: ${prod.stock}`);
    setVentas((p: any)=>[...p,{id:Date.now(),fecha:new Date().toISOString().slice(0,10),cliente:form.cliente||"General",alumnaId:form.alumnaId?Number(form.alumnaId):null,productos:[{invId:prod.id,cantidad:Number(form.cantidad),precio:prod.precioVenta}],total,metodo:form.metodo,comprobante:`V-${String(p.length+1).padStart(3,"0")}`}]);
    setInventario((p: any)=>p.map((i: any)=>i.id===prod.id?{...i,stock:i.stock-Number(form.cantidad)}:i));
    setModal(false);
    setForm({ cliente:"",alumnaId:"",prodId:"",cantidad:1,descuento:0,metodo:"Efectivo" });
  };
  return (
    <div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:14 }}>
        <KPI label="Total Ventas" value={ventas.length} icon="🛒" color={C.azul} />
        <KPI label="Ingresos Ventas" value={fmt(ventas.reduce((s: number,v: any)=>s+v.total,0))} icon="💰" color={C.verde} />
        <KPI label="Venta Promedio" value={fmt(ventas.length>0?ventas.reduce((s: number,v: any)=>s+v.total,0)/ventas.length:0)} icon="📊" color={C.azulLight} />
      </div>
      <div style={{ display:"flex",justifyContent:"flex-end",marginBottom:12 }}><Btn onClick={()=>setModal(true)}>🛒 Nueva Venta</Btn></div>
      <Card title="🛒 Historial de Ventas">
        <Tbl cols={[
          {h:"Comprobante",k:"comprobante",nw:true},
          {h:"Fecha",r:(v: any)=>fDate(v.fecha),nw:true},
          {h:"Cliente",k:"cliente"},
          {h:"Total",r:(v: any)=><strong style={{color:C.verde}}>{fmt(v.total)}</strong>,nw:true},
          {h:"Método",k:"metodo"},
        ]} data={ventas} />
      </Card>
      <Modal open={modal} onClose={()=>setModal(false)} title="🛒 Nueva Venta">
        <div style={{ display:"flex",flexDirection:"column",gap:13 }}>
          <Inp label="Cliente" value={form.cliente} onChange={(v: string)=>f("cliente",v)} placeholder="Nombre del cliente" />
          <Inp label="Producto" value={form.prodId} onChange={(v: string)=>f("prodId",v)} options={[{value:"",label:"Seleccionar..."}, ...inventario.map((i: any)=>({value:i.id,label:`${i.nombre} (${i.talla}) — Stock:${i.stock} — S/${i.precioVenta}`}))]} />
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12 }}>
            <Inp label="Cantidad" type="number" value={form.cantidad} onChange={(v: string)=>f("cantidad",Number(v))} />
            <Inp label="Descuento %" type="number" value={form.descuento} onChange={(v: string)=>f("descuento",Number(v))} />
            <Inp label="Método" value={form.metodo} onChange={(v: string)=>f("metodo",v)} options={["Efectivo","Yape","Plin","Transferencia"]} />
          </div>
          {prod && <div style={{ background:"#EFF6FF",borderRadius:8,padding:"12px 14px",fontSize:13 }}>
            <div style={{ display:"flex",justifyContent:"space-between" }}><span>Subtotal</span><strong>{fmt(sub)}</strong></div>
            <div style={{ display:"flex",justifyContent:"space-between",color:"#EF4444" }}><span>Descuento</span><strong>- {fmt(sub*form.descuento/100)}</strong></div>
            <div style={{ display:"flex",justifyContent:"space-between",color:C.verde,fontSize:15,marginTop:8 }}><strong>TOTAL</strong><strong>{fmt(total)}</strong></div>
          </div>}
          <div style={{ display:"flex",gap:10,justifyContent:"flex-end" }}>
            <Btn onClick={()=>setModal(false)} variant="ghost">Cancelar</Btn>
            <Btn onClick={save} variant="success">✅ Confirmar Venta</Btn>
          </div>
        </div>
      </Modal>
    </div>
  );
};

// ============================================================
// CAJA
// ============================================================
const Caja = ({ caja, setCaja }: any) => {
  const [modal, setModal] = useState(false);
  const empty = { fecha:new Date().toISOString().slice(0,10),tipo:"Ingreso",categoria:"Mensualidades",descripcion:"",monto:"",metodo:"Efectivo" };
  const [form, setForm] = useState<any>(empty);
  const f = (k: string,v: any) => setForm((p: any)=>({...p,[k]:v}));
  const save = () => {
    if(!form.descripcion||!form.monto) return alert("Completa todos los campos");
    setCaja((p: any)=>[...p,{...form,id:Date.now(),monto:Number(form.monto)}]);
    setModal(false); setForm(empty);
  };
  const mes = caja.filter((c: any)=>c.fecha.startsWith("2024-06"));
  const ing = mes.filter((c: any)=>c.tipo==="Ingreso").reduce((s: number,c: any)=>s+c.monto,0);
  const eg = mes.filter((c: any)=>c.tipo==="Egreso").reduce((s: number,c: any)=>s+c.monto,0);
  const catIng = ["Mensualidades","Ventas","Eventos","Donaciones","Otros"];
  const catEg = ["Sueldos","Compra de uniformes","Compra de implementos","Transporte","Alquileres","Servicios","Otros gastos"];
  return (
    <div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:14 }}>
        <KPI label="Ingresos Mes" value={fmt(ing)} icon="💰" color={C.verde} />
        <KPI label="Egresos Mes" value={fmt(eg)} icon="📤" color="#EF4444" />
        <KPI label="Utilidad" value={fmt(ing-eg)} icon="📈" color={ing-eg>=0?C.verde:"#EF4444"} />
      </div>
      <div style={{ display:"flex",justifyContent:"flex-end",marginBottom:12 }}><Btn onClick={()=>setModal(true)}>+ Registrar Movimiento</Btn></div>
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:14 }}>
        <Card title="📊 Movimientos Junio 2024">
          <Tbl cols={[
            {h:"Fecha",r:(c: any)=>fDate(c.fecha),nw:true},
            {h:"Tipo",r:(c: any)=><Badge color={c.tipo==="Ingreso"?C.verde:"#EF4444"}>{c.tipo==="Ingreso"?"⬆":"⬇"} {c.tipo}</Badge>},
            {h:"Categoría",k:"categoria"},
            {h:"Descripción",k:"descripcion"},
            {h:"Monto",r:(c: any)=><span style={{fontWeight:700,color:c.tipo==="Ingreso"?C.verde:"#EF4444"}}>{c.tipo==="Egreso"?"-":"+"}{fmt(c.monto)}</span>,nw:true},
          ]} data={mes} />
        </Card>
        <Card title="📊 Resumen por Categoría">
          <div style={{ fontWeight:700,fontSize:13,color:C.verde,marginBottom:8 }}>Ingresos</div>
          {catIng.map(cat=>{const v=mes.filter((c: any)=>c.tipo==="Ingreso"&&c.categoria===cat).reduce((s: number,c: any)=>s+c.monto,0);return v>0?<div key={cat} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:"1px solid #F1F5F9",fontSize:12}}><span>{cat}</span><strong style={{color:C.verde}}>{fmt(v)}</strong></div>:null;})}
          <div style={{ fontWeight:700,fontSize:13,color:"#EF4444",margin:"14px 0 8px" }}>Egresos</div>
          {catEg.map(cat=>{const v=mes.filter((c: any)=>c.tipo==="Egreso"&&c.categoria===cat).reduce((s: number,c: any)=>s+c.monto,0);return v>0?<div key={cat} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:"1px solid #F1F5F9",fontSize:12}}><span>{cat}</span><strong style={{color:"#EF4444"}}>{fmt(v)}</strong></div>:null;})}
          <div style={{ marginTop:12,padding:"10px 0",borderTop:`2px solid ${C.azul}`,display:"flex",justifyContent:"space-between",fontWeight:800,fontSize:15 }}>
            <span>UTILIDAD</span><span style={{color:ing-eg>=0?C.verde:"#EF4444"}}>{fmt(ing-eg)}</span>
          </div>
        </Card>
      </div>
      <Modal open={modal} onClose={()=>setModal(false)} title="➕ Registrar Movimiento">
        <div style={{ display:"flex",flexDirection:"column",gap:13 }}>
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12 }}>
            <Inp label="Fecha" type="date" value={form.fecha} onChange={(v: string)=>f("fecha",v)} />
            <Inp label="Tipo" value={form.tipo} onChange={(v: string)=>{ f("tipo",v); f("categoria",v==="Ingreso"?"Mensualidades":"Sueldos"); }} options={["Ingreso","Egreso"]} />
            <Inp label="Categoría" value={form.categoria} onChange={(v: string)=>f("categoria",v)} options={form.tipo==="Ingreso"?catIng:catEg} />
            <Inp label="Método" value={form.metodo} onChange={(v: string)=>f("metodo",v)} options={["Efectivo","Yape","Plin","Transferencia"]} />
            <Inp label="Monto (S/)" type="number" value={form.monto} onChange={(v: string)=>f("monto",v)} style={{gridColumn:"span 2"}} />
          </div>
          <Inp label="Descripción" value={form.descripcion} onChange={(v: string)=>f("descripcion",v)} />
          <div style={{ display:"flex",gap:10,justifyContent:"flex-end" }}>
            <Btn onClick={()=>setModal(false)} variant="ghost">Cancelar</Btn>
            <Btn onClick={save} variant={form.tipo==="Ingreso"?"success":"danger"}>💾 Registrar {form.tipo}</Btn>
          </div>
        </div>
      </Modal>
    </div>
  );
};

// ============================================================
// CUMPLEAÑOS
// ============================================================
const Cumpleanos = ({ alumnas }: any) => {
  const h = new Date();
  const cumpleHoy = alumnas.filter((a: any) => { const n=new Date(a.fechaNacimiento); return n.getMonth()===h.getMonth()&&n.getDate()===h.getDate(); });
  const msg = (a: any) => `🎂 ¡Feliz Cumpleaños ${a.nombres}! 🎉\n\nToda la familia ADECLUP te desea un día increíble. ¡Sigue brillando en la cancha y en la vida! 🏐✨\n\n— Academia Deportiva ADECLUP, Pichanaki 📍`;
  return (
    <div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:16 }}>
        <KPI label="Hoy" value={cumpleHoy.length} icon="🎂" color={C.amarillo} />
        <KPI label="Este Mes" value={alumnas.filter((a: any)=>{const n=new Date(a.fechaNacimiento);return n.getMonth()===h.getMonth();}).length} icon="📅" color={C.azul} />
        <KPI label="Próximos 30 días" value={alumnas.filter((a: any)=>cumpleProx(a.fechaNacimiento)).length} icon="🎉" color={C.verde} />
      </div>
      {cumpleHoy.length>0 && (
        <div style={{ background:`linear-gradient(135deg,${C.amarillo}25,${C.amarillo}10)`,border:`2px solid ${C.amarillo}`,borderRadius:14,padding:18,marginBottom:16 }}>
          <h3 style={{ margin:"0 0 12px",color:C.azul }}>🎂 ¡Cumpleaños HOY!</h3>
          {cumpleHoy.map((a: any) => (
            <div key={a.id} style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:"1px solid rgba(0,0,0,0.05)" }}>
              <div><div style={{ fontWeight:800,fontSize:16 }}>🎉 {a.nombres} {a.apellidos}</div><div style={{ fontSize:12,color:C.grisDark }}>¡Cumple {edad(a.fechaNacimiento)} años!</div></div>
              {a.celular && <a href={wa(a.celular,msg(a))} target="_blank" rel="noreferrer"><Btn variant="success">💬 Enviar Saludo</Btn></a>}
            </div>
          ))}
        </div>
      )}
      <Card title="📅 Próximos Cumpleaños">
        {alumnas.filter((a: any)=>cumpleProx(a.fechaNacimiento)).map((a: any) => {
          const n=new Date(a.fechaNacimiento),p=new Date(h.getFullYear(),n.getMonth(),n.getDate());
          if(p<h)p.setFullYear(h.getFullYear()+1);
          const dias=Math.ceil((p.getTime()-h.getTime())/86400000);
          return (
            <div key={a.id} style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:"1px solid #F1F5F9" }}>
              <div><div style={{ fontWeight:700 }}>{a.nombres} {a.apellidos}</div><div style={{ fontSize:12,color:C.gris }}>{fDate(a.fechaNacimiento)} — {edad(a.fechaNacimiento)} años</div></div>
              <div style={{ display:"flex",gap:10,alignItems:"center" }}>
                <Badge color={dias<=7?"#EF4444":dias<=15?"#F59E0B":C.azul}>En {dias} días</Badge>
                {a.celular&&<a href={wa(a.celular,msg(a))} target="_blank" rel="noreferrer"><Btn variant="success" size="sm">💬</Btn></a>}
              </div>
            </div>
          );
        })}
      </Card>
    </div>
  );
};

// ============================================================
// COMUNICACIONES
// ============================================================
const Comunicaciones = ({ alumnas }: any) => {
  const [msg, setMsg] = useState("");
  const plantillas: any = {
    "Recordatorio de Pago": "Estimado/a apoderado/a, le recordamos que tiene una mensualidad pendiente en Academia Deportiva ADECLUP. Por favor regularice a la brevedad. Gracias.",
    "Convocatoria Torneo": "Estimado/a apoderado/a, su hija ha sido convocada para participar en el próximo torneo deportivo. Confirmar asistencia. Academia ADECLUP 🏐",
    "Reunión de Padres": "Estimados padres, les invitamos a la reunión de padres de familia en nuestras instalaciones. Su presencia es fundamental. Academia ADECLUP.",
    "Suspensión de Clases": "Estimados padres, comunicamos que los entrenamientos de mañana quedan suspendidos. Se informará nueva fecha. Academia ADECLUP.",
  };
  return (
    <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:20 }}>
      <Card title="📢 Enviar Comunicado">
        <div style={{ display:"flex",flexDirection:"column",gap:14 }}>
          <div style={{ display:"flex",flexDirection:"column",gap:4 }}>
            <label style={{ fontSize:12,fontWeight:600,color:C.grisDark }}>Mensaje</label>
            <textarea value={msg} onChange={e=>setMsg(e.target.value)} rows={6} placeholder="Escribe tu comunicado..." style={{ border:"1.5px solid #E2E8F0",borderRadius:8,padding:"10px 12px",fontSize:14,resize:"vertical",fontFamily:"inherit" }} />
          </div>
          <div style={{ display:"flex",flexDirection:"column",gap:8 }}>
            {alumnas.filter((a: any)=>a.estado==="Activa"&&a.celular).slice(0,3).map((a: any) => (
              <a key={a.id} href={wa(a.celular,msg)} target="_blank" rel="noreferrer">
                <Btn variant="success" size="sm" full>💬 Enviar a {a.nombres} {a.apellidos}</Btn>
              </a>
            ))}
            {alumnas.filter((a: any)=>a.estado==="Activa"&&a.celular).length>3 && <div style={{ fontSize:12,color:C.gris,textAlign:"center" }}>y {alumnas.filter((a: any)=>a.estado==="Activa"&&a.celular).length-3} alumnas más</div>}
          </div>
        </div>
      </Card>
      <Card title="📋 Plantillas Rápidas">
        {Object.entries(plantillas).map(([titulo,texto]) => (
          <div key={titulo} style={{ padding:"12px 0",borderBottom:"1px solid #F1F5F9" }}>
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:5 }}>
              <span style={{ fontWeight:700,fontSize:13 }}>{titulo}</span>
              <Btn onClick={()=>setMsg(texto as string)} variant="outline" size="sm">Usar</Btn>
            </div>
            <p style={{ fontSize:12,color:C.grisDark,margin:0,lineHeight:1.5 }}>{(texto as string).slice(0,80)}...</p>
          </div>
        ))}
      </Card>
    </div>
  );
};

// ============================================================
// ENTRENADORES
// ============================================================
const Entrenadores = ({ entrenadores, setEntrenadores }: any) => {
  const [modal, setModal] = useState(false);
  const empty = { nombres:"",apellidos:"",dni:"",celular:"",email:"",especialidad:"",sueldo:0,estado:"Activo" };
  const [form, setForm] = useState<any>(empty);
  const f = (k: string,v: any) => setForm((p: any)=>({...p,[k]:v}));
  const save = () => {
    if(!form.nombres) return;
    setEntrenadores((p: any)=>[...p,{...form,id:Date.now(),grupos:[]}]);
    setModal(false); setForm(empty);
  };
  return (
    <div>
      <div style={{ display:"flex",justifyContent:"flex-end",marginBottom:14 }}><Btn onClick={()=>setModal(true)}>+ Nuevo Entrenador</Btn></div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:16 }}>
        {entrenadores.map((e: any) => (
          <Card key={e.id}>
            <div style={{ display:"flex",gap:14 }}>
              <div style={{ width:52,height:52,borderRadius:"50%",background:`linear-gradient(135deg,${C.azul},${C.verde})`,display:"flex",alignItems:"center",justifyContent:"center",color:C.blanco,fontWeight:800,fontSize:20,flexShrink:0 }}>{e.nombres[0]}</div>
              <div>
                <div style={{ fontWeight:800,fontSize:15 }}>{e.nombres} {e.apellidos}</div>
                <div style={{ fontSize:12,color:C.gris,marginBottom:8 }}>{e.especialidad}</div>
                <EstBadge e={e.estado} />
                <div style={{ marginTop:10,display:"flex",flexDirection:"column",gap:4 }}>
                  {[["📋 DNI",e.dni],["📱",e.celular],["💰 Sueldo",fmt(e.sueldo)]].map(([k,v]) => (
                    <div key={k as string} style={{ fontSize:12,display:"flex",gap:8 }}><span style={{ color:C.gris }}>{k as string}</span><strong>{v as string}</strong></div>
                  ))}
                </div>
                {e.celular && <div style={{ marginTop:10 }}><a href={wa(e.celular,"Hola, te contactamos de Academia ADECLUP.")} target="_blank" rel="noreferrer"><Btn variant="success" size="sm">💬 WhatsApp</Btn></a></div>}
              </div>
            </div>
          </Card>
        ))}
      </div>
      <Modal open={modal} onClose={()=>setModal(false)} title="➕ Nuevo Entrenador">
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12 }}>
          <Inp label="Nombres" value={form.nombres} onChange={(v: string)=>f("nombres",v)} />
          <Inp label="Apellidos" value={form.apellidos} onChange={(v: string)=>f("apellidos",v)} />
          <Inp label="DNI" value={form.dni} onChange={(v: string)=>f("dni",v)} />
          <Inp label="Celular" value={form.celular} onChange={(v: string)=>f("celular",v)} />
          <Inp label="Email" type="email" value={form.email} onChange={(v: string)=>f("email",v)} />
          <Inp label="Especialidad" value={form.especialidad} onChange={(v: string)=>f("especialidad",v)} />
          <Inp label="Sueldo (S/)" type="number" value={form.sueldo} onChange={(v: string)=>f("sueldo",Number(v))} />
          <Inp label="Estado" value={form.estado} onChange={(v: string)=>f("estado",v)} options={["Activo","Inactivo"]} />
        </div>
        <div style={{ display:"flex",gap:10,marginTop:16,justifyContent:"flex-end" }}>
          <Btn onClick={()=>setModal(false)} variant="ghost">Cancelar</Btn>
          <Btn onClick={save}>💾 Guardar</Btn>
        </div>
      </Modal>
    </div>
  );
};

// ============================================================
// TORNEOS
// ============================================================
const Torneos = ({ torneos, setTorneos }: any) => {
  const [modal, setModal] = useState(false);
  const empty = { nombre:"",fecha:"",categoria:"Vóley Avanzado",resultado:"",posicion:1,observaciones:"" };
  const [form, setForm] = useState<any>(empty);
  const f = (k: string,v: any) => setForm((p: any)=>({...p,[k]:v}));
  const save = () => { if(!form.nombre) return; setTorneos((p: any)=>[...p,{...form,id:Date.now()}]); setModal(false); setForm(empty); };
  const med: any = {1:"🥇",2:"🥈",3:"🥉"};
  return (
    <div>
      <div style={{ display:"flex",justifyContent:"flex-end",marginBottom:14 }}><Btn onClick={()=>setModal(true)}>+ Nuevo Torneo</Btn></div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:16 }}>
        {torneos.map((t: any) => (
          <div key={t.id} style={{ background:C.blanco,borderRadius:14,border:`2px solid ${C.amarillo}30`,padding:"18px 18px",boxShadow:"0 4px 16px rgba(0,0,0,0.06)" }}>
            <div style={{ display:"flex",gap:12,alignItems:"center",marginBottom:12 }}>
              <div style={{ fontSize:36 }}>{med[t.posicion]||"🏅"}</div>
              <div><div style={{ fontWeight:800,fontSize:15,color:C.azul }}>{t.nombre}</div><div style={{ fontSize:12,color:C.gris }}>{fDate(t.fecha)}</div></div>
            </div>
            <div style={{ display:"flex",gap:8 }}><Badge>{t.categoria}</Badge><Badge color={C.verde}>{t.resultado}</Badge></div>
            {t.observaciones&&<p style={{ fontSize:12,color:C.grisDark,marginTop:10,marginBottom:0 }}>{t.observaciones}</p>}
          </div>
        ))}
      </div>
      <Modal open={modal} onClose={()=>setModal(false)} title="➕ Nuevo Torneo">
        <div style={{ display:"flex",flexDirection:"column",gap:13 }}>
          <Inp label="Nombre del Torneo" value={form.nombre} onChange={(v: string)=>f("nombre",v)} />
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12 }}>
            <Inp label="Fecha" type="date" value={form.fecha} onChange={(v: string)=>f("fecha",v)} />
            <Inp label="Categoría" value={form.categoria} onChange={(v: string)=>f("categoria",v)} options={["Baby Vóley","Vóley Medio","Vóley Avanzado","Grupo Especial"]} />
            <Inp label="Resultado" value={form.resultado} onChange={(v: string)=>f("resultado",v)} placeholder="ej: Campeón" />
            <Inp label="Posición" type="number" value={form.posicion} onChange={(v: string)=>f("posicion",Number(v))} />
          </div>
          <Inp label="Observaciones" value={form.observaciones} onChange={(v: string)=>f("observaciones",v)} />
          <div style={{ display:"flex",gap:10,justifyContent:"flex-end" }}>
            <Btn onClick={()=>setModal(false)} variant="ghost">Cancelar</Btn>
            <Btn onClick={save} variant="amarillo">🏆 Registrar</Btn>
          </div>
        </div>
      </Modal>
    </div>
  );
};

// ============================================================
// HORARIOS
// ============================================================
const Horarios = ({ alumnas }: any) => (
  <div>
    <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:16,marginBottom:20 }}>
      {GRUPOS.map(g => {
        const count = alumnas.filter((a: any)=>a.grupo===g.id&&a.estado==="Activa").length;
        return (
          <div key={g.id} style={{ background:C.blanco,borderRadius:14,border:`2px solid ${g.color}30`,overflow:"hidden" }}>
            <div style={{ background:g.color,padding:"14px 16px",color:C.blanco }}>
              <div style={{ fontWeight:800,fontSize:16 }}>{g.nombre}</div>
              <div style={{ fontSize:12,opacity:0.9 }}>{count} alumnas activas</div>
            </div>
            <div style={{ padding:"14px 16px" }}>
              <div style={{ fontSize:13,marginBottom:6 }}>📅 <strong>{g.dias}</strong></div>
              <div style={{ fontSize:13,marginBottom:14 }}>🕐 <strong>{g.hora}</strong></div>
              {alumnas.filter((a: any)=>a.grupo===g.id&&a.estado==="Activa").map((a: any) => (
                <div key={a.id} style={{ fontSize:12,padding:"4px 0",borderBottom:"1px solid #F1F5F9" }}>{a.nombres} {a.apellidos}</div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
    <Card title="📅 Vista Semanal">
      <div style={{ overflowX:"auto" }}>
        <table style={{ width:"100%",borderCollapse:"collapse",fontSize:12,minWidth:500 }}>
          <thead>
            <tr>{["Hora","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"].map(d=><th key={d} style={{padding:"9px 8px",background:C.azul,color:C.blanco,fontWeight:700}}>{d}</th>)}</tr>
          </thead>
          <tbody>
            {[["3:00-4:30","Baby Vóley","Grupo Especial","Baby Vóley","Grupo Especial","Baby Vóley","Grupo Especial"],["4:30-6:00","Vóley Medio","—","Vóley Medio","—","Vóley Medio","—"],["6:00-7:30","V.Avanzado","—","V.Avanzado","—","V.Avanzado","—"]].map((row,ri)=>(
              <tr key={ri} style={{borderBottom:"1px solid #E2E8F0"}}>
                {row.map((cell,ci)=><td key={ci} style={{padding:"10px 8px",textAlign:"center",background:ci===0?C.sup:"transparent",fontWeight:ci===0?700:400,color:cell==="—"?C.gris:ci===0?C.texto:GRUPOS.find(g=>g.nombre===cell||g.nombre.startsWith(cell.split(" ")[0]))?.color||C.texto}}>{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  </div>
);

// ============================================================
// TESORERÍA
// ============================================================
const Tesoreria = ({ caja, alumnas, pagos, inventario, ventas }: any) => {
  const ing = caja.filter((c: any)=>c.tipo==="Ingreso"&&c.fecha.startsWith("2024-06")).reduce((s: number,c: any)=>s+c.monto,0);
  const eg = caja.filter((c: any)=>c.tipo==="Egreso"&&c.fecha.startsWith("2024-06")).reduce((s: number,c: any)=>s+c.monto,0);
  const pend = pagos.filter((p: any)=>p.estado==="Pendiente").reduce((s: number,p: any)=>s+p.monto,0);
  const meses = ["Ene","Feb","Mar","Abr","May","Jun"];
  return (
    <div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:16 }}>
        <KPI label="Ingresos Mes" value={fmt(ing)} icon="💰" color={C.verde} />
        <KPI label="Egresos Mes" value={fmt(eg)} icon="📤" color="#EF4444" />
        <KPI label="Utilidad Neta" value={fmt(ing-eg)} icon="📈" color={ing-eg>=0?C.verde:"#EF4444"} />
        <KPI label="Por Cobrar" value={fmt(pend)} icon="📋" color="#F59E0B" />
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14,marginBottom:16 }}>
        <Card title="📈 Ingresos 2024"><MiniBar data={meses.map((l,i)=>({l,v:[2200,2800,3100,2900,3400,ing||3800][i],c:C.verde}))} /></Card>
        <Card title="📉 Egresos 2024"><MiniBar data={meses.map((l,i)=>({l,v:[1200,1500,1800,1600,1900,eg||2100][i],c:"#EF4444"}))} /></Card>
        <Card title="💹 Utilidad 2024"><MiniBar data={meses.map((l,i)=>({l,v:[1000,1300,1300,1300,1500,1700][i],c:C.azul}))} /></Card>
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:14 }}>
        <Card title="📋 Cuentas por Cobrar">
          {pagos.filter((p: any)=>p.estado==="Pendiente").map((p: any)=>{
            const a=alumnas.find((al: any)=>al.id===p.alumnaId);
            return <div key={p.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"9px 0",borderBottom:"1px solid #F1F5F9"}}>
              <div><div style={{fontWeight:700,fontSize:13}}>{a?.nombres} {a?.apellidos}</div><div style={{fontSize:11,color:C.gris}}>{p.periodo}</div></div>
              <div style={{textAlign:"right"}}><div style={{fontWeight:800,color:"#EF4444"}}>{fmt(p.monto)}</div>{a?.celular&&<a href={wa(a.celular,`Estimado/a ${a.apoderado}, le recordamos su pago pendiente de ${fmt(p.monto)} en ADECLUP.`)} target="_blank" rel="noreferrer" style={{fontSize:11,color:C.verde}}>💬 Cobrar</a>}</div>
            </div>;
          })}
          <div style={{marginTop:10,padding:"10px 0",borderTop:`2px solid ${C.azul}`,display:"flex",justifyContent:"space-between",fontWeight:800}}><span>TOTAL PENDIENTE</span><span style={{color:"#EF4444"}}>{fmt(pend)}</span></div>
        </Card>
        <Card title="💡 Business Intelligence">
          {[
            ["Ingreso promedio/alumna", fmt(alumnas.filter((a: any)=>a.estado==="Activa").length>0?ing/alumnas.filter((a: any)=>a.estado==="Activa").length:0)],
            ["Tasa de permanencia", `${Math.round(alumnas.filter((a: any)=>a.estado==="Activa").length/alumnas.length*100)}%`],
            ["Tasa de abandono", `${Math.round(alumnas.filter((a: any)=>a.estado==="Retirada").length/alumnas.length*100)}%`],
            ["Morosidad", `${pagos.filter((p: any)=>p.estado==="Pendiente").length} alumnas`],
            ["Rentabilidad mensual", `${ing>0?Math.round((ing-eg)/ing*100):0}%`],
            ["Valor inventario", fmt(inventario.reduce((s: number,i: any)=>s+i.stock*i.precioVenta,0))],
          ].map(([k,v])=>(
            <div key={k as string} style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:"1px solid #F1F5F9",fontSize:13}}>
              <span style={{color:C.grisDark}}>{k as string}</span><strong style={{color:C.azul}}>{v as string}</strong>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
};

// ============================================================
// REPORTES
// ============================================================
const Reportes = ({ alumnas, pagos, inventario, caja }: any) => {
  const csv = (tipo: string) => {
    let rows: any[] = [], heads: string[] = [];
    if(tipo==="alumnas"){ heads=["Código","Nombres","Apellidos","DNI","Estado","Mensualidad","Apoderado","Celular"]; rows=alumnas.map((a: any)=>[a.codigo,a.nombres,a.apellidos,a.dni,a.estado,a.mensualidad,a.apoderado,a.celular]); }
    if(tipo==="pagos"){ heads=["ID","Alumna","Periodo","Monto","Método","Estado","Fecha"]; rows=pagos.map((p: any)=>{const a=alumnas.find((al: any)=>al.id===p.alumnaId);return[p.id,a?`${a.nombres} ${a.apellidos}`:"—",p.periodo,p.monto,p.metodo||"",p.estado,p.fecha||""];}); }
    if(tipo==="inventario"){ heads=["SKU","Nombre","Categoría","Talla","Stock","P.Compra","P.Venta"]; rows=inventario.map((i: any)=>[i.sku,i.nombre,i.categoria,i.talla,i.stock,i.precioCompra,i.precioVenta]); }
    if(tipo==="caja"){ heads=["Fecha","Tipo","Categoría","Descripción","Monto","Método"]; rows=caja.map((c: any)=>[c.fecha,c.tipo,c.categoria,c.descripcion,c.monto,c.metodo]); }
    const content=[heads,...rows].map(r=>r.join(",")).join("\n");
    const url=URL.createObjectURL(new Blob([content],{type:"text/csv;charset=utf-8;"}));
    const a=document.createElement("a");a.href=url;a.download=`ADECLUP_${tipo}_${new Date().toISOString().slice(0,10)}.csv`;a.click();URL.revokeObjectURL(url);
  };
  const reps = [
    {id:"alumnas",label:"📋 Alumnas",desc:`${alumnas.length} registros`},
    {id:"pagos",label:"💳 Pagos",desc:`${pagos.length} registros`},
    {id:"inventario",label:"📦 Inventario",desc:`${inventario.length} productos`},
    {id:"caja",label:"💰 Caja",desc:`${caja.length} movimientos`},
    {id:"morosidad",label:"⚠️ Morosidad",desc:`${pagos.filter((p: any)=>p.estado==="Pendiente").length} pendientes`},
  ];
  return (
    <div>
      <div style={{ background:`linear-gradient(135deg,${C.azul},${C.azulLight})`,borderRadius:14,padding:"22px 24px",color:C.blanco,marginBottom:18 }}>
        <h2 style={{ margin:"0 0 4px",fontWeight:900 }}>📊 Centro de Reportes</h2>
        <p style={{ margin:0,opacity:0.8,fontSize:13 }}>Exporta y analiza todos los datos de ADECLUP</p>
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:14 }}>
        {reps.map(r=>(
          <Card key={r.id}>
            <div style={{ fontWeight:800,fontSize:15,marginBottom:4 }}>{r.label}</div>
            <div style={{ fontSize:12,color:C.gris,marginBottom:14 }}>{r.desc}</div>
            <div style={{ display:"flex",gap:8 }}>
              <Btn onClick={()=>csv(r.id)} variant="success" size="sm">⬇ CSV</Btn>
              <Btn onClick={()=>alert("En producción con Supabase se exporta en PDF completo.")} variant="outline" size="sm">⬇ PDF</Btn>
            </div>
          </Card>
        ))}
      </div>
      <Card title="📊 Resumen Ejecutivo" style={{marginTop:18}}>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16 }}>
          <div><h4 style={{color:C.azul,marginTop:0}}>👧 Alumnas</h4>
            <div style={{fontSize:13}}><div>Total: <strong>{alumnas.length}</strong></div><div>Activas: <strong style={{color:C.verde}}>{alumnas.filter((a: any)=>a.estado==="Activa").length}</strong></div><div>Inactivas: <strong style={{color:C.gris}}>{alumnas.filter((a: any)=>a.estado==="Inactiva").length}</strong></div></div>
          </div>
          <div><h4 style={{color:C.azul,marginTop:0}}>💰 Finanzas</h4>
            <div style={{fontSize:13}}><div>Ingresos: <strong style={{color:C.verde}}>{fmt(caja.filter((c: any)=>c.tipo==="Ingreso"&&c.fecha.startsWith("2024-06")).reduce((s: number,c: any)=>s+c.monto,0))}</strong></div><div>Egresos: <strong style={{color:"#EF4444"}}>{fmt(caja.filter((c: any)=>c.tipo==="Egreso"&&c.fecha.startsWith("2024-06")).reduce((s: number,c: any)=>s+c.monto,0))}</strong></div></div>
          </div>
          <div><h4 style={{color:C.azul,marginTop:0}}>📦 Inventario</h4>
            <div style={{fontSize:13}}><div>Productos: <strong>{inventario.length}</strong></div><div>Stock bajo: <strong style={{color:inventario.filter((i: any)=>i.stock<=i.stockMin).length>0?"#EF4444":C.verde}}>{inventario.filter((i: any)=>i.stock<=i.stockMin).length}</strong></div></div>
          </div>
        </div>
      </Card>
    </div>
  );
};

// ============================================================
// INSTALL BANNER
// ============================================================
const InstallBanner = () => {
  const [show, setShow] = useState(false);
  const [prompt, setPrompt] = useState<any>(null);
  useEffect(() => {
    const handler = (e: any) => { e.preventDefault(); setPrompt(e); setShow(true); };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);
  if (!show) return null;
  return (
    <div style={{ position:"fixed",bottom:20,left:"50%",transform:"translateX(-50%)",background:C.azul,color:C.blanco,borderRadius:14,padding:"14px 20px",display:"flex",alignItems:"center",gap:14,boxShadow:"0 8px 32px rgba(0,0,0,0.3)",zIndex:999,maxWidth:400,width:"calc(100% - 32px)" }}>
      <Logo size={32} />
      <div style={{ flex:1 }}><div style={{ fontWeight:700,fontSize:14 }}>Instalar ADECLUP</div><div style={{ fontSize:12,opacity:0.8 }}>Instala la app en tu dispositivo</div></div>
      <div style={{ display:"flex",gap:8 }}>
        <Btn onClick={async()=>{ if(prompt){const r=await prompt.prompt();if(r.outcome==="accepted")setShow(false);} }} variant="amarillo" size="sm">Instalar</Btn>
        <button onClick={()=>setShow(false)} style={{ background:"rgba(255,255,255,0.2)",border:"none",borderRadius:6,width:28,height:28,cursor:"pointer",color:C.blanco,fontSize:16 }}>×</button>
      </div>
    </div>
  );
};

// ============================================================
// MAIN APP
// ============================================================
export default function AdeclupApp() {
  const [user, setUser] = useState<any>(null);
  const [mod, setMod] = useState("dashboard");
  const [col, setCol] = useState(false);
  const [alumnas, setAlumnas] = useState(initAlumnas);
  const [pagos, setPagos] = useState(initPagos);
  const [inventario, setInventario] = useState(initInventario);
  const [ventas, setVentas] = useState(initVentas);
  const [caja, setCaja] = useState(initCaja);
  const [asistencia, setAsistencia] = useState(initAsistencia);
  const [entrenadores, setEntrenadores] = useState(initEntrenadores);
  const [torneos, setTorneos] = useState(initTorneos);
  const sw = col ? 62 : 218;
  const title = NAV.find(n => n.id === mod);
  const renderMod = () => {
    switch(mod) {
      case "dashboard": return <Dashboard alumnas={alumnas} pagos={pagos} inventario={inventario} caja={caja} torneos={torneos} asistencia={asistencia} />;
      case "alumnas": return <Alumnas alumnas={alumnas} setAlumnas={setAlumnas} />;
      case "asistencia": return <Asistencia alumnas={alumnas} asistencia={asistencia} setAsistencia={setAsistencia} />;
      case "pagos": return <Pagos alumnas={alumnas} pagos={pagos} setPagos={setPagos} />;
      case "horarios": return <Horarios alumnas={alumnas} />;
      case "entrenadores": return <Entrenadores entrenadores={entrenadores} setEntrenadores={setEntrenadores} />;
      case "torneos": return <Torneos torneos={torneos} setTorneos={setTorneos} />;
      case "inventario": return <Inventario inventario={inventario} setInventario={setInventario} />;
      case "ventas": return <Ventas ventas={ventas} setVentas={setVentas} inventario={inventario} setInventario={setInventario} alumnas={alumnas} />;
      case "caja": return <Caja caja={caja} setCaja={setCaja} />;
      case "tesoreria": return <Tesoreria caja={caja} alumnas={alumnas} pagos={pagos} inventario={inventario} ventas={ventas} />;
      case "cumpleanos": return <Cumpleanos alumnas={alumnas} />;
      case "comunicaciones": return <Comunicaciones alumnas={alumnas} />;
      case "reportes": return <Reportes alumnas={alumnas} pagos={pagos} inventario={inventario} caja={caja} />;
      default: return null;
    }
  };
  if (!user) return <Login onLogin={setUser} />;
  return (
    <div style={{ fontFamily:"'Inter','Segoe UI',sans-serif",background:C.grisClaro,minHeight:"100vh" }}>
      <Sidebar active={mod} onNav={setMod} col={col} user={user} />
      <div style={{ marginLeft:sw,transition:"margin-left 0.2s",minHeight:"100vh" }}>
        <div style={{ height:56,background:C.blanco,borderBottom:"1px solid #E2E8F0",display:"flex",alignItems:"center",padding:"0 18px",gap:14,position:"sticky",top:0,zIndex:99 }}>
          <button onClick={()=>setCol(!col)} style={{ background:C.grisClaro,border:"none",borderRadius:8,width:34,height:34,cursor:"pointer",fontSize:14,color:C.grisDark }}>
            {col?"→":"←"}
          </button>
          <h1 style={{ flex:1,fontSize:17,fontWeight:800,color:C.azul,margin:0 }}>{title?.icon} {title?.label}</h1>
          <div style={{ fontSize:11,color:C.gris,display:"none" }} className="desktop-date">📍 Pichanaki · {new Date().toLocaleDateString("es-PE",{day:"numeric",month:"short",year:"numeric"})}</div>
          <Btn onClick={()=>setUser(null)} variant="outline" size="sm">🚪 Salir</Btn>
        </div>
        <div style={{ padding:18,maxWidth:1380 }}>{renderMod()}</div>
      </div>
      <InstallBanner />
    </div>
  );
}
