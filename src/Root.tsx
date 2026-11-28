import React from "react";
import { Composition } from "remotion";
import { FotoPerfil } from "./composicoes/FotoPerfil";
import { POSES } from "./kit/bonecos/poses";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Foto de perfil quadrada (still). Troque a pose por defaultProps ou
          por inputProps no render (ver render.ts). */}
      <Composition
        id="FotoPerfil"
        component={FotoPerfil}
        width={1080}
        height={1080}
        durationInFrames={1}
        fps={30}
        defaultProps={{ pose: "confiante" }}
        calculateMetadata={({ props }) => {
          // garante que a pose exista
          if (!POSES[props.pose]) {
            return { props: { ...props, pose: "confiante" } };
          }
          return {};
        }}
      />
    </>
  );
};
