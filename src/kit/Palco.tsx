import React from "react";
import { AbsoluteFill } from "remotion";
import { MARCA } from "../config";

// Estrelinhas fixas (deterministicas, pra render estavel).
const ESTRELAS = Array.from({ length: 70 }).map((_, i) => {
  const r = (n: number) => {
    const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453;
    return x - Math.floor(x);
  };
  return {
    x: r(1) * 100,
    y: r(2) * 100,
    s: 0.6 + r(3) * 2.2,
    o: 0.25 + r(4) * 0.7,
  };
});

export const Palco: React.FC<{
  children?: React.ReactNode;
  halo?: boolean;
}> = ({ children, halo = true }) => {
  const E = MARCA.estilo;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(130% 110% at 50% 18%, ${E.fundoTopo} 0%, ${E.fundoMeio} 45%, ${E.fundoBase} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* estrelas */}
      <svg
        style={{ position: "absolute", inset: 0 }}
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {ESTRELAS.map((e, i) => (
          <circle
            key={i}
            cx={e.x}
            cy={e.y}
            r={(e.s / 100) * 100 * 0.004}
            fill="#ffffff"
            opacity={e.o}
          />
        ))}
      </svg>

      {/* brilho de acento no topo */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(40% 30% at 76% 16%, ${MARCA.destaque}22 0%, transparent 70%)`,
        }}
      />

      {/* arco de planeta no rodape (eco da logo) */}
      <div
        style={{
          position: "absolute",
          left: "-20%",
          right: "-20%",
          bottom: "-62%",
          height: "90%",
          borderRadius: "50%",
          background: `radial-gradient(60% 100% at 50% 0%, ${E.brilho} 0%, ${E.fundoBase} 60%)`,
          border: `3px solid ${MARCA.destaqueQuente}55`,
          boxShadow: `0 -8px 60px ${MARCA.destaqueQuente}22`,
        }}
      />

      {/* halo atras do personagem */}
      {halo ? (
        <AbsoluteFill
          style={{
            background: `radial-gradient(28% 34% at 50% 54%, ${MARCA.destaque}2e 0%, transparent 65%)`,
          }}
        />
      ) : null}

      {/* conteudo centralizado */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export default Palco;
