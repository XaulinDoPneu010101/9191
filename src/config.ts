// Identidade visual do canal.
// MARCA.estilo  -> cores de fundo/ambiente (o Palco usa isso)
// MARCA.destaque -> cor de acento (dourado dos thumbs)
export const MARCA = {
  nome: "SeucCanal",

  // Ambiente espacial / ciencia, igual ao print do perfil.
  estilo: {
    fundoTopo: "#1A2550",
    fundoMeio: "#0E1636",
    fundoBase: "#070B1E",
    brilho: "#24345F", // halo atras do personagem
    linha: "#0A0F24",
  },

  // Acento principal (dourado) + acento quente (laranja do foguete/logo).
  destaque: "#FFC93C",
  destaqueQuente: "#FF8A3D",

  // Cores do Boneco (personagem blocao de camisa azul).
  paleta: {
    pele: "#EBB98A",
    peleSombra: "#CF9E70",
    cabelo: "#241F1C",
    cabeloBrilho: "#38302A",
    camisa: "#2F6FEB",
    camisaSombra: "#2256C2",
    camisaLuz: "#4C87F5",
    calca: "#2E3340",
    calcaSombra: "#222632",
    sapato: "#14161C",
    traco: "#101523",
  },
} as const;

export type Marca = typeof MARCA;
