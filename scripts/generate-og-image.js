// Gera public/og-image.jpg (1200x630), a imagem de compartilhamento usada
// nas meta tags og:image / twitter:image.
// Rode manualmente com `pnpm og:image` quando o avatar ou o texto mudar.
// O texto usa as fontes Inter e JetBrains Mono instaladas no sistema.
import sharp from "sharp";

const WIDTH = 1200;
const HEIGHT = 630;
const PHOTO_WIDTH = 460;

const source = "src/assets/images/avatar.jpg";
const output = "public/og-image.jpg";

const photo = await sharp(source)
  .resize(PHOTO_WIDTH, HEIGHT, { fit: "cover", position: "attention" })
  .toBuffer();

const textX = 72;
const overlay = `
<svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="fade" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#09090b" stop-opacity="1"/>
      <stop offset="1" stop-color="#09090b" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect x="${WIDTH - PHOTO_WIDTH}" y="0" width="120" height="${HEIGHT}" fill="url(#fade)"/>
  <rect x="${textX}" y="96" width="56" height="4" fill="#f43f5e"/>
  <text x="${textX}" y="168" font-family="JetBrains Mono" font-weight="500" font-size="30" fill="#f43f5e">juats.dev</text>
  <text x="${textX}" y="290" font-family="Inter" font-weight="800" font-size="84" letter-spacing="-2.5" fill="#fafafa">Juathan C.</text>
  <text x="${textX}" y="382" font-family="Inter" font-weight="800" font-size="84" letter-spacing="-2.5" fill="#fafafa">Duarte</text>
  <text x="${textX}" y="452" font-family="Inter" font-weight="600" font-size="36" fill="#d4d4d8">Engenheiro de Software</text>
  <text x="${textX}" y="534" font-family="JetBrains Mono" font-weight="400" font-size="24" fill="#a1a1aa">React · TypeScript · Node.js</text>
</svg>`;

await sharp({
  create: {
    width: WIDTH,
    height: HEIGHT,
    channels: 3,
    background: "#09090b",
  },
})
  .composite([
    { input: photo, left: WIDTH - PHOTO_WIDTH, top: 0 },
    { input: Buffer.from(overlay), left: 0, top: 0 },
  ])
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(output);

console.log(`✓ ${output} (${WIDTH}x${HEIGHT})`);
