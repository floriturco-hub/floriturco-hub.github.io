import { interpolate } from "remotion";
import { Destello, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/vantablack/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Vantablack: Surrey NanoSystems (Reino Unido), 2014; licencia artística exclusiva a Anish Kapoor (2016).
export const T = {
  negro: 0.66, // negro
  figura: 2.25, // figura
  agujero: 3.85, // agujero
  relieve: 5.67, // relieve
  final: 6.69, // final
  vantablack: 9.38, // Vantablack
  inglesa: 11.20, // inglesa
  pintura: 13.09, // pintura
  bosque: 14.40, // bosque
  carbono: 15.35, // carbono
  cabello: 19.02, // cabello
  entra: 20.33, // entra
  rebota: 21.45, // rebota
  absorbe: 23.13, // absorbe
  noventa: 24.66, // noventa
  sombras: 27.78, // sombras
  plana: 29.82, // plana
  telescopios: 30.95, // telescopios
  artista2: 32.95, // artista
  anish: 33.82, // Anish
  exclusivo: 35.38, // exclusivo
  ese: 37.05, // Ese
  fin: 39.20, // FIN
};

// Esfera: negro = 0 (sombreada) .. 1 (Vantablack: disco plano)
const Esfera: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly negro: number; readonly op?: number }> = ({ x, y, r, negro, op = 1 }) => (
  <g opacity={op}>
    <circle cx={x} cy={y} r={r} fill="#3A3A48" />
    <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.75} fill="#5A5A6C" opacity={1 - negro} />
    <circle cx={x - r * 0.4} cy={y - r * 0.4} r={r * 0.25} fill="#9A9AAC" opacity={1 - negro} />
    <circle cx={x} cy={y} r={r} fill="#000000" opacity={negro} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={600} width={1200} height={900} fill="#C8C4D8" />
    <Esfera x={300} y={1050} r={170} negro={0} />
    <Esfera x={780} y={1050} r={170} negro={1} />
    <Texto x={880} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
    <g opacity={0.25 + 0.1 * Math.sin(t * 2)} />
  </>
);

// A. Gancho: ¿este es el negro más negro?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.figura], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#FFFFFF" />
    </>
  );
};

// B. Una figura pintada con él parece un agujero plano, sin relieve + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const n = interpolate(t, [T.figura + 0.3, T.agujero + 0.3], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.figura, T.vantablack], [1, 1.05])}>
      <rect x={-60} y={600} width={1200} height={900} fill="#C8C4D8" />
      <Esfera x={540} y={1030} r={250} negro={n} />
      <Texto x={540} y={1400} size={38} color="#1A1630" op={aparece(t, T.relieve)}>
        ¡parece un agujero plano!
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.vantablack} texto="el artista que se quedó con él: al final" />
    </Lienzo>
  );
};

// C. Vantablack: lo creó una empresa inglesa en 2014
export const Nombre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.vantablack, T.pintura], [1, 1.05])}>
        <Tarjeta x={190} y={700} w={700} h={130} op={aparece(t, T.vantablack - 0.1)}>
          <Texto x={540} y={785} size={60} color={C.white}>
            Vantablack
          </Texto>
        </Tarjeta>
        <Cifra x={540} y={1120} texto="2014" sub="empresa inglesa" op={aparece(t, T.inglesa - 0.2)} w={440} />
      </Lienzo>
      <Destello t={t} d={T.vantablack} x={540} y={760} tam={80} color="#FFFFFF" />
    </>
  );
};

// D. No es pintura común: un bosque de tubitos de carbono de pie, miles de veces más finos que un cabello
export const Bosque: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.pintura, T.entra], [1, 1.05])}>
      <Texto x={540} y={680} size={36} color={C.grey} op={aparece(t, T.pintura)}>
        no es pintura común
      </Texto>
      <rect x={140} y={1250} width={800} height={30} fill="#5A5A6C" opacity={aparece(t, T.bosque - 0.1)} />
      {new Array(26).fill(0).map((_, i) => (
        <rect key={i} x={150 + i * 30} y={1250 - 360 * aparece(t, T.bosque + i * 0.02)} width={14} height={360 * aparece(t, T.bosque + i * 0.02)} rx={7} fill="#2A2A34" stroke="#4A4A5A" strokeWidth={2} />
      ))}
      <Texto x={540} y={830} size={36} color={C.white} op={aparece(t, T.carbono)}>
        tubitos de carbono, de pie
      </Texto>
      <g opacity={aparece(t, T.cabello)}>
        <rect x={140} y={1330} width={800} height={60} rx={30} fill="#5A3A20" />
        <Texto x={540} y={1450} size={32} color={C.yellow}>
          miles de veces más finos que un cabello
        </Texto>
      </g>
    </Lienzo>
  );
};

// E. La luz entra entre los tubos y rebota de uno a otro hasta que se absorbe
export const Rebote: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.entra, T.absorbe + 0.4], [0, 1], clamp);
  const pts: [number, number][] = [[500, 600], [520, 900], [560, 960], [520, 1030], [560, 1100], [520, 1160], [550, 1220]];
  const n = Math.max(2, Math.ceil(k * pts.length));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.entra, T.noventa], [1, 1.05])}>
        {new Array(12).fill(0).map((_, i) => (
          <rect key={i} x={360 + i * 32} y={860} width={14} height={390} rx={7} fill="#2A2A34" stroke="#4A4A5A" strokeWidth={2} />
        ))}
        <polyline points={pts.slice(0, n).map((p) => p.join(",")).join(" ")} fill="none" stroke={C.yellow} strokeWidth={8} opacity={1 - 0.8 * aparece(t, T.absorbe)} />
        <Texto x={540} y={1340} size={36} color={C.white} op={aparece(t, T.rebota)}>
          rebota de tubo en tubo…
        </Texto>
        <Texto x={540} y={1410} size={36} color={C.yellow} op={aparece(t, T.absorbe)}>
          …hasta que se absorbe
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.absorbe} x={550} y={1220} tam={50} color={C.yellow} />
    </>
  );
};

// F. Atrapa más del 99 % de la luz: no hay sombras ni brillos; se usa en telescopios y sensores
export const Atrapa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.noventa, T.artista2], [1, 1.05])}>
      <Cifra x={540} y={760} texto="+99 %" sub="de la luz, atrapada" op={aparece(t, T.noventa - 0.2)} w={520} />
      <rect x={140} y={920} width={800} height={340} rx={20} fill="#C8C4D8" opacity={aparece(t, T.sombras)} />
      <Esfera x={540} y={1090} r={130} negro={aparece(t, T.plana)} op={aparece(t, T.sombras)} />
      <Texto x={540} y={1330} size={32} color={C.white} op={aparece(t, T.plana)}>
        sin sombras ni brillos: plana
      </Texto>
      <g opacity={aparece(t, T.telescopios)}>
        <rect x={380} y={1380} width={240} height={60} rx={20} fill="#9A96B0" transform="rotate(-20 500 1410)" />
        <Texto x={760} y={1430} size={30} color={C.cyan}>
          telescopios
        </Texto>
      </g>
    </Lienzo>
  );
};

// G. Anish Kapoor compró el derecho exclusivo de usarlo en arte
export const Artista: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.artista2, T.ese], [1, 1.06])}>
        <Persona x={330} y={1200} s={1.2} op={aparece(t, T.anish - 0.2)} />
        <Tarjeta x={190} y={640} w={700} h={110} op={aparece(t, T.anish - 0.1)}>
          <Texto x={540} y={710} size={46} color={C.yellow}>
            Anish Kapoor
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.exclusivo)} transform="translate(760 1050)">
          <rect x={-90} y={-20} width={180} height={150} rx={20} fill={C.yellow} />
          <path d="M -55 -20 L -55 -70 Q -55 -130 0 -130 Q 55 -130 55 -70 L 55 -20" stroke={C.yellow} strokeWidth={22} fill="none" />
          <circle cx={0} cy={50} r={18} fill="#1A1630" />
          <Texto x={0} y={230} size={32} color={C.yellow}>
            exclusivo en arte
          </Texto>
        </g>
      </Lienzo>
      <Particulas t={t} d={T.exclusivo} x={760} y={1050} n={18} semilla="vb" velocidad={260} gravedad={200} vida={0.8} duracion={0.3} colores={[C.yellow, "#FFFFFF"]} />
    </>
  );
};

// H. Cierre: ese es el negro más negro (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.ese, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
