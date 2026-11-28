/**
 * Renderiza a foto de perfil do SeucCanal como still 1080x1080.
 * Gera uma variacao por pose (pra escolher a melhor) usando renderStill.
 *
 *   npm run perfil                 -> renderiza todas as poses padrao
 *   npm run perfil -- confiante    -> renderiza so uma pose
 *
 * Saida: public/perfil-instagram-<pose>.png
 */
import path from "node:path";
import fs from "node:fs";
import { bundle } from "@remotion/bundler";
import { selectComposition, renderStill } from "@remotion/renderer";
import { POSES, POSES_PADRAO } from "./src/kit/bonecos/poses";

// Chromium ja instalado no ambiente (evita download pelo proxy).
const CHROME =
  process.env.REMOTION_CHROME ?? "/opt/pw-browsers/chromium";

const RAIZ = __dirname;
const SAIDA = path.join(RAIZ, "public");

async function main() {
  const pedidas = process.argv.slice(2);
  const poses =
    pedidas.length > 0
      ? pedidas.filter((p) => {
          const ok = Boolean(POSES[p]);
          if (!ok) console.warn(`pose desconhecida ignorada: ${p}`);
          return ok;
        })
      : [...POSES_PADRAO];

  if (poses.length === 0) {
    console.error("nenhuma pose valida. disponiveis:", Object.keys(POSES).join(", "));
    process.exit(1);
  }

  fs.mkdirSync(SAIDA, { recursive: true });

  console.log("empacotando bundle...");
  const serveUrl = await bundle({
    entryPoint: path.join(RAIZ, "src", "index.ts"),
    onProgress: (p) => process.stdout.write(`\rbundle ${p}%   `),
  });
  process.stdout.write("\n");

  const existeChrome = fs.existsSync(CHROME);
  if (!existeChrome) {
    console.warn(`chromium nao encontrado em ${CHROME}; deixando o Remotion resolver.`);
  }

  for (const pose of poses) {
    const inputProps = { pose };
    const composition = await selectComposition({
      serveUrl,
      id: "FotoPerfil",
      inputProps,
    });

    const output = path.join(SAIDA, `perfil-instagram-${pose}.png`);
    console.log(`render: ${pose} -> ${path.relative(RAIZ, output)}`);

    await renderStill({
      composition,
      serveUrl,
      output,
      inputProps,
      imageFormat: "png",
      scale: 1,
      overwrite: true,
      browserExecutable: existeChrome ? CHROME : undefined,
      chromiumOptions: { gl: "swiftshader" },
    });
  }

  console.log(`\npronto. ${poses.length} variacao(oes) em ${path.relative(RAIZ, SAIDA)}/`);
  console.log("poses:", poses.map((p) => `${p} (${POSES[p].rotulo})`).join(" | "));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
