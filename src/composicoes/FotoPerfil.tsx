import React from "react";
import { AbsoluteFill } from "remotion";
import { Palco } from "../kit/Palco";
import { Boneco } from "../kit/bonecos/Boneco";
import { POSES } from "../kit/bonecos/poses";

export type FotoPerfilProps = {
  pose: string;
};

// Foto de perfil 1080x1080: so o Boneco, centralizado, sem texto.
// Margem segura: o personagem cabe folgado dentro do circulo que o
// Instagram recorta (raio ~ 0.46 do lado).
export const FotoPerfil: React.FC<FotoPerfilProps> = ({ pose }) => {
  const p = POSES[pose] ?? POSES.confiante;
  const ALTURA = 820; // px de altura do boneco no quadro de 1080
  const LARGURA = Math.round((ALTURA * 400) / 520);

  return (
    <AbsoluteFill>
      <Palco>
        <div
          style={{
            width: LARGURA,
            height: ALTURA,
            transform: "translateY(-12px)",
            filter: "drop-shadow(0 24px 40px rgba(0,0,0,0.45))",
          }}
        >
          <Boneco pose={p} largura={LARGURA} altura={ALTURA} />
        </div>
      </Palco>
    </AbsoluteFill>
  );
};

export default FotoPerfil;
