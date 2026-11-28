import React from "react";
import { MARCA } from "../../config";
import { POSES, type Pose } from "./poses";

const P = MARCA.paleta;

// Comprimentos dos segmentos (no espaco do viewBox 0 0 400 520).
const UP_BRACO = 74;
const ANTE_BRACO = 62;
const COXA = 94;
const CANELA = 88;

// Pivos.
const OMBRO_ESQ = { x: 163, y: 170 };
const OMBRO_DIR = { x: 237, y: 170 };
const QUADRIL_ESQ = { x: 183, y: 268 };
const QUADRIL_DIR = { x: 217, y: 268 };

type MembroProps = {
  pivo: { x: number; y: number };
  anguloCima: number;
  anguloBaixo: number;
  lenCima: number;
  lenBaixo: number;
  largura: number;
  cor: string;
  corBaixo?: string;
  ponta: "mao" | "pe";
};

// Desenha um membro de dois segmentos (ex: braco = up + antebraco).
const Membro: React.FC<MembroProps> = ({
  pivo,
  anguloCima,
  anguloBaixo,
  lenCima,
  lenBaixo,
  largura,
  cor,
  corBaixo,
  ponta,
}) => {
  const corB = corBaixo ?? cor;
  return (
    <g transform={`translate(${pivo.x} ${pivo.y}) rotate(${anguloCima})`}>
      {/* segmento de cima */}
      <line
        x1={0}
        y1={0}
        x2={0}
        y2={lenCima}
        stroke={cor}
        strokeWidth={largura}
        strokeLinecap="round"
      />
      <g transform={`translate(0 ${lenCima}) rotate(${anguloBaixo})`}>
        {/* segmento de baixo */}
        <line
          x1={0}
          y1={0}
          x2={0}
          y2={lenBaixo}
          stroke={corB}
          strokeWidth={ponta === "pe" ? largura : largura - 2}
          strokeLinecap="round"
        />
        {ponta === "mao" ? (
          <circle cx={0} cy={lenBaixo} r={largura / 2 - 1} fill={P.pele} />
        ) : (
          <g transform={`translate(0 ${lenBaixo})`}>
            {/* pe (centralizado pra nao enviesar o lado) */}
            <rect
              x={-(largura + 12) / 2}
              y={-6}
              width={largura + 12}
              height={18}
              rx={9}
              fill={P.sapato}
            />
          </g>
        )}
      </g>
    </g>
  );
};

export const Boneco: React.FC<{
  pose?: Pose | string;
  largura?: number;
  altura?: number;
}> = ({ pose = "confiante", largura, altura }) => {
  const p: Pose = typeof pose === "string" ? POSES[pose] ?? POSES.confiante : pose;

  return (
    <svg
      viewBox="0 0 400 520"
      width={largura}
      height={altura}
      preserveAspectRatio="xMidYMid meet"
      style={{ display: "block", overflow: "visible" }}
    >
      <defs>
        <radialGradient id="pele-luz" cx="40%" cy="35%" r="75%">
          <stop offset="0%" stopColor={P.pele} />
          <stop offset="100%" stopColor={P.peleSombra} />
        </radialGradient>
      </defs>

      {/* =============== PERNAS (atras do tronco) =============== */}
      <Membro
        pivo={QUADRIL_DIR}
        anguloCima={p.pernaDir[0]}
        anguloBaixo={p.pernaDir[1]}
        lenCima={COXA}
        lenBaixo={CANELA}
        largura={36}
        cor={P.calcaSombra}
        corBaixo={P.calcaSombra}
        ponta="pe"
      />
      <Membro
        pivo={QUADRIL_ESQ}
        anguloCima={p.pernaEsq[0]}
        anguloBaixo={p.pernaEsq[1]}
        lenCima={COXA}
        lenBaixo={CANELA}
        largura={36}
        cor={P.calca}
        corBaixo={P.calca}
        ponta="pe"
      />

      {/* =============== TRONCO =============== */}
      <g transform={`rotate(${p.torso} 200 220)`}>
        {/* camisa */}
        <path
          d="M158 168
             Q200 150 242 168
             L252 238
             Q252 262 230 270
             L170 270
             Q148 262 148 238
             Z"
          fill={P.camisa}
          stroke={P.camisaSombra}
          strokeWidth={2}
        />
        {/* faceta de luz (low-poly) */}
        <path
          d="M200 156 L242 168 L236 250 L200 262 Z"
          fill={P.camisaLuz}
          opacity={0.55}
        />
        {/* sombra lateral */}
        <path d="M158 168 L200 262 L170 270 Q148 262 148 238 Z" fill={P.camisaSombra} opacity={0.45} />
        {/* mangas (nubs no ombro) */}
        <circle cx={OMBRO_ESQ.x} cy={OMBRO_ESQ.y} r={20} fill={P.camisa} />
        <circle cx={OMBRO_DIR.x} cy={OMBRO_DIR.y} r={20} fill={P.camisaSombra} />
        {/* pescoco */}
        <rect x={188} y={138} width={24} height={26} rx={8} fill={P.peleSombra} />
      </g>

      {/* =============== BRACOS (na frente do tronco) =============== */}
      <Membro
        pivo={OMBRO_DIR}
        anguloCima={p.bracoDir[0]}
        anguloBaixo={p.bracoDir[1]}
        lenCima={UP_BRACO}
        lenBaixo={ANTE_BRACO}
        largura={25}
        cor={P.pele}
        corBaixo={P.peleSombra}
        ponta="mao"
      />
      <Membro
        pivo={OMBRO_ESQ}
        anguloCima={p.bracoEsq[0]}
        anguloBaixo={p.bracoEsq[1]}
        lenCima={UP_BRACO}
        lenBaixo={ANTE_BRACO}
        largura={25}
        cor={P.pele}
        corBaixo={P.peleSombra}
        ponta="mao"
      />

      {/* =============== CABECA =============== */}
      <g transform={`rotate(${p.cabeca} 200 96)`}>
        {/* rosto */}
        <rect x={152} y={44} width={96} height={100} rx={30} fill="url(#pele-luz)" />
        {/* orelhas */}
        <circle cx={150} cy={98} r={9} fill={P.peleSombra} />
        <circle cx={250} cy={98} r={9} fill={P.peleSombra} />
        {/* cabelo */}
        <path
          d="M150 92
             Q150 36 200 36
             Q250 36 250 92
             L250 70
             Q238 58 200 58
             Q168 60 162 78
             Z"
          fill={P.cabelo}
        />
        <path d="M150 92 Q150 44 200 38 L200 58 Q168 60 162 80 Z" fill={P.cabeloBrilho} opacity={0.6} />
        {/* sobrancelhas (confianca) */}
        <rect x={168} y={92} width={24} height={6} rx={3} fill={P.traco} transform="rotate(6 180 95)" />
        <rect x={208} y={92} width={24} height={6} rx={3} fill={P.traco} transform="rotate(-6 220 95)" />
        {/* olhos */}
        <rect x={172} y={100} width={16} height={18} rx={7} fill={P.traco} />
        <rect x={212} y={100} width={16} height={18} rx={7} fill={P.traco} />
        <circle cx={178} cy={106} r={3} fill="#fff" opacity={0.85} />
        <circle cx={218} cy={106} r={3} fill="#fff" opacity={0.85} />
        {/* sorriso */}
        <path d="M184 126 Q200 140 216 126" stroke={P.traco} strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
};

export default Boneco;
