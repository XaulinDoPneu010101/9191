import { Config } from "@remotion/cli/config";

// Stills em PNG com fundo (o Palco ja preenche tudo, mas mantemos transparencia desligada).
Config.setVideoImageFormat("png");
Config.setOverwriteOutput(true);
Config.setChromiumDisableWebSecurity(false);
