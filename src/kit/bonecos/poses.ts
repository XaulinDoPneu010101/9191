// Poses do Boneco.
// Todos os angulos em GRAUS. Convencao: 0 = membro apontando para baixo.
// Rotacao positiva = sentido horario (padrao SVG).
// "Esq"/"Dir" sao lados da TELA (esquerda/direita de quem olha).
export type Pose = {
  nome: string;
  rotulo: string; // descricao curta pra escolher
  cabeca: number; // inclinacao da cabeca
  torso: number; // inclinacao do tronco
  // [ombro, cotovelo] -> angulo do braco e flexao do antebraco (relativa)
  bracoEsq: [number, number];
  bracoDir: [number, number];
  // [quadril, joelho] -> abertura da perna e flexao da canela (relativa)
  pernaEsq: [number, number];
  pernaDir: [number, number];
};

export const POSES: Record<string, Pose> = {
  // Maos na cintura, peito aberto, queixo erguido. A mais "logo de canal".
  confiante: {
    nome: "confiante",
    rotulo: "Maos na cintura, peito aberto",
    cabeca: -2,
    torso: 0,
    bracoEsq: [48, -128],
    bracoDir: [-48, 128],
    pernaEsq: [9, -4],
    pernaDir: [-9, 4],
  },

  // Punho pro alto (vitoria), outra mao na cintura. Dinamica, heroica.
  heroico: {
    nome: "heroico",
    rotulo: "Punho erguido em vitoria",
    cabeca: 4,
    torso: -3,
    bracoEsq: [40, -118],
    bracoDir: [-168, -8],
    pernaEsq: [11, -5],
    pernaDir: [-10, 4],
  },

  // Um braco aberto apresentando/boas-vindas, o outro na cintura.
  apresentando: {
    nome: "apresentando",
    rotulo: "Braco aberto, apresentando",
    cabeca: 3,
    torso: 2,
    bracoEsq: [44, -120],
    bracoDir: [-104, -22],
    pernaEsq: [9, -4],
    pernaDir: [-10, 4],
  },
};

export const POSES_PADRAO = ["confiante", "heroico", "apresentando"] as const;
