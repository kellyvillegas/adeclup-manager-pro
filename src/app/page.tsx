"use client";
import dynamic from "next/dynamic";

// Carga dinámica para evitar errores de SSR con localStorage
const AdeclupApp = dynamic(() => import("../components/AdeclupApp"), {
  ssr: false,
  loading: () => (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #072970 0%, #0B3D8F 50%, #1A56C4 100%)",
      color: "white",
      gap: 20,
    }}>
      <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
        <circle cx="40" cy="40" r="38" fill="#0B3D8F" stroke="#F5C518" strokeWidth="3" />
        <circle cx="40" cy="40" r="26" fill="none" stroke="white" strokeWidth="2" strokeDasharray="4 2" />
        <circle cx="40" cy="40" r="12" fill="#1A8C3E" />
        <text x="40" y="45" textAnchor="middle" fill="white" fontSize="11" fontWeight="800" fontFamily="Arial">ADC</text>
      </svg>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: "-0.5px" }}>ADECLUP MANAGER</div>
        <div style={{ fontSize: 11, color: "#F5C518", letterSpacing: "3px", marginTop: 4 }}>PRO ENTERPRISE</div>
        <div style={{ fontSize: 13, opacity: 0.7, marginTop: 12 }}>Cargando sistema...</div>
      </div>
      <div style={{ width: 200, height: 4, background: "rgba(255,255,255,0.2)", borderRadius: 2, overflow: "hidden" }}>
        <div style={{
          height: "100%",
          background: "#F5C518",
          borderRadius: 2,
          animation: "loading 1.5s ease-in-out infinite",
          width: "60%",
        }} />
      </div>
      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
      `}</style>
    </div>
  ),
});

export default function Home() {
  return <AdeclupApp />;
}
