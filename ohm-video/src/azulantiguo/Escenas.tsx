import { interpolate } from "remotion";
import { Destello, Particulas } from "../components/Efectos";
import { BucleAbierto, Cruz, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/azulantiguo/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Gladstone (1858) y Geiger: el azul aparece tarde en los léxicos; azul egipcio, primer pigmento sintético.
export const T = {
  azul: 1.31, // azul
  odisea: 2.33, // Odisea
  homero: 3.06, // Homero
  vino: 4.80, // vino
  palabra: 7.42, // palabra
  final: 8.87, // final
  idiomas: 12.87, // idiomas
  tarde: 15.64, // tarde
  negro: 16.66, // negro
  blanco: 17.27, // blanco
  rojo: 17.96, // rojo
  verde: 18.47, // verde
  ciegos: 19.64, // ciegos
  ojos: 21.67, // ojos
  raro: 25.31, // raro
  piedras: 26.47, // piedras
  flores: 27.05, // flores
  animales: 27.60, // animales
  nombre: 31.67, // nombre
  pueblo2: 32.87, // pueblo
  egipcios: 33.74, // egipcios
  pigmento: 36.80, // pigmento
  antiguos2: 38.66, // antiguos
  fin: 40.44, // FIN
};

const AZUL = "#2A6AE8";
const VINO = "#5A1A3A";
const BARRO = "#C8783A";

const Anfora: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly mar?: string; readonly op?: number }> = ({ x, y, s = 1, mar = AZUL, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -60 -260 L 60 -260 L 50 -200 Q 180 -120 170 40 Q 160 200 0 240 Q -160 200 -170 40 Q -180 -120 -50 -200 Z" fill={BARRO} />
    <path d="M -60 -230 Q -140 -230 -130 -150 M 60 -230 Q 140 -230 130 -150" stroke={BARRO} strokeWidth={20} fill="none" />
    <path d="M -165 20 Q -80 -20 0 20 Q 80 60 165 20 L 160 110 Q 80 150 0 110 Q -80 70 -160 110 Z" fill={mar} />
    <path d="M -120 -80 L 120 -80" stroke="#2A1A10" strokeWidth={10} strokeDasharray="20 10" />
  </g>
);

const Inicio: React.FC<{ readonly q: number }> = ({ q }) => (
  <>
    <Anfora x={540} y={1030} s={1.3} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿los antiguos veían el azul?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.odisea], [1.12, 1])}>
        <Inicio q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={AZUL} />
    </>
  );
};

// B. En la Odisea, Homero llama al mar oscuro como el vino; no usa palabra para azul + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const v = aparece(t, T.vino);
  return (
    <Lienzo zoom={interpolate(t, [T.odisea, T.idiomas], [1, 1.05])}>
      <g opacity={aparece(t, T.odisea)}>
        <rect x={180} y={640} width={720} height={150} rx={20} fill="#F0E2C0" />
        <Texto x={540} y={735} size={52} color="#5A3A20">
          ODISEA
        </Texto>
      </g>
      <path d="M 120 1060 Q 330 1000 540 1060 Q 750 1120 960 1060 L 960 1300 L 120 1300 Z" fill={v > 0.5 ? VINO : AZUL} opacity={aparece(t, T.homero)} />
      <Texto x={540} y={990} size={36} color="#E8A0C0" op={v}>
        «el mar oscuro como el vino»
      </Texto>
      <g opacity={aparece(t, T.palabra)}>
        <Texto x={540} y={1400} size={38} color={AZUL}>
          «azul»
        </Texto>
        <Cruz x={540} y={1386} s={50} />
      </g>
      <BucleAbierto t={t} d={T.final} hasta={T.idiomas} texto="el pueblo que sí lo nombraba: al final" />
    </Lienzo>
  );
};

// C. En muchos idiomas antiguos el azul aparece tarde: después de negro, blanco, rojo y verde
export const Orden: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const pasos: [string, string, number][] = [
    ["negro", "#1A1A1A", T.negro],
    ["blanco", "#F4F4F4", T.blanco],
    ["rojo", "#E8414F", T.rojo],
    ["verde", "#3DD68C", T.verde],
    ["azul", AZUL, T.verde + 0.8],
  ];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.idiomas, T.ciegos], [1, 1.05])}>
        <Texto x={540} y={660} size={36} color={C.white} op={aparece(t, T.idiomas)}>
          orden en que aparecen las palabras
        </Texto>
        <line x1={150} y1={1000} x2={930} y2={1000} stroke={C.grey} strokeWidth={6} opacity={aparece(t, T.tarde)} />
        {pasos.map(([txt, col, d], i) => (
          <g key={txt} opacity={aparece(t, d)}>
            <circle cx={180 + i * 180} cy={1000} r={60} fill={col} stroke="#5A5288" strokeWidth={4} />
            <Texto x={180 + i * 180} y={1120} size={30} color={i === 4 ? "#6A9AFF" : C.white}>
              {txt}
            </Texto>
          </g>
        ))}
        <Texto x={900} y={1220} size={34} color="#6A9AFF" op={aparece(t, T.verde + 0.8)}>
          ¡tarde!
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.verde + 0.8} x={900} y={1000} tam={70} color="#6A9AFF" />
    </>
  );
};

// D. ¿Eran ciegos al azul? No: sus ojos eran iguales a los tuyos
export const Ojos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.ciegos, T.raro], [1, 1.05])}>
      <Texto x={540} y={720} size={40} color={C.white} op={aparece(t, T.ciegos)}>
        ¿ciegos al azul?
      </Texto>
      <g opacity={aparece(t, T.ojos - 0.2)} transform="translate(540 1030)">
        <path d="M -260 0 Q 0 -190 260 0 Q 0 190 -260 0 Z" fill="#F4F0F0" />
        <circle cx={0} cy={0} r={100} fill={AZUL} />
        <circle cx={0} cy={0} r={40} fill="#0A0A14" />
      </g>
      <Visto x={540} y={1330} s={50} op={aparece(t, T.ojos)} />
      <Texto x={540} y={1440} size={36} color="#3DFFA6" op={aparece(t, T.ojos)}>
        ojos iguales a los tuyos
      </Texto>
    </Lienzo>
  );
};

// E. En la naturaleza el azul es raro: casi no hay piedras, flores ni animales azules; sin nombre propio
export const Raro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.raro, T.pueblo2], [1, 1.05])}>
      <Texto x={540} y={680} size={38} color={C.white} op={aparece(t, T.raro)}>
        en la naturaleza, el azul es raro
      </Texto>
      <g opacity={aparece(t, T.piedras)}>
        {[0, 1, 2].map((i) => (
          <ellipse key={i} cx={200 + i * 70} cy={920} rx={50} ry={34} fill={["#8A7A6A", "#6A5A4A", "#9A8A7A"][i]} />
        ))}
      </g>
      <g opacity={aparece(t, T.flores)}>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${600 + i * 120} 900)`}>
            <line x1={0} y1={0} x2={0} y2={80} stroke="#3A8A3A" strokeWidth={8} />
            <circle cx={0} cy={0} r={34} fill={["#E8414F", C.yellow, "#FF8AD8"][i]} />
          </g>
        ))}
      </g>
      <g opacity={aparece(t, T.animales)}>
        {[0, 1, 2].map((i) => (
          <ellipse key={i} cx={260 + i * 280} cy={1120} rx={90} ry={50} fill={["#B88A5A", "#5A5A5A", "#D8B080"][i]} />
        ))}
        <circle cx={900} cy={1120} r={18} fill={AZUL} />
      </g>
      <Texto x={540} y={1330} size={34} color={C.grey} op={aparece(t, T.nombre)}>
        muchos pueblos no le dieron nombre
      </Texto>
    </Lienzo>
  );
};

// F. Los egipcios tenían palabra para el azul y fabricaron el primer pigmento azul artificial
export const Egipto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pueblo2, T.antiguos2], [1, 1.06])}>
        <path d="M 160 1150 L 380 820 L 600 1150 Z" fill="#D8B060" opacity={aparece(t, T.egipcios - 0.2)} />
        <Tarjeta x={290} y={600} w={500} h={110} op={aparece(t, T.egipcios - 0.1)}>
          <Texto x={540} y={670} size={48} color={C.yellow}>
            egipcios
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.pigmento - 0.2)} transform="translate(780 1080)">
          <path d="M -120 -40 L 120 -40 L 100 100 Q 0 130 -100 100 Z" fill={BARRO} />
          <ellipse cx={0} cy={-40} rx={120} ry={30} fill={AZUL} />
          <Texto x={0} y={200} size={30} color="#6A9AFF">
            azul egipcio
          </Texto>
        </g>
        <Texto x={540} y={1380} size={34} color="#6A9AFF" op={aparece(t, T.pigmento)}>
          primer pigmento azul artificial
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.pigmento} x={780} y={1040} n={18} semilla="az" velocidad={240} gravedad={150} vida={0.9} duracion={0.3} colores={[AZUL, "#6A9AFF"]} />
    </>
  );
};

// G. Cierre: los antiguos sí veían el azul (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.antiguos2, T.fin + 0.5], [1, 1.12])}>
      <Inicio q={0} />
    </Lienzo>
  );
};
