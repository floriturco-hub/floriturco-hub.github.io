import { interpolate } from "remotion";
import { Destello, Onda, sacudida } from "../components/Efectos";
import { BucleAbierto, Cruz, Flecha, Persona, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/sonambulo/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Sonambulismo: parasomnia del sueño profundo (N3), más frecuente en la infancia.
export const T = {
  sonambulo: 0.72, // sonámbulo
  dicen: 2.30, // Dicen
  infarto: 4.26, // infarto
  final: 5.30, // final
  sonambulismo: 7.70, // sonambulismo
  profundo: 9.66, // profundo
  medio: 11.28, // medio
  caminar: 13.68, // caminar
  consciente: 15.52, // consciente
  ninos: 17.22, // niños
  anos: 18.88, // años
  despertarlo: 19.70, // Despertarlo
  grave: 21.84, // grave
  cuesta: 24.92, // cuesta
  confundido: 26.98, // confundido
  asustarse: 28.16, // asustarse
  golpe: 29.54, // golpe
  hacer: 30.46, // hacer
  guiarlo: 31.18, // Guiarlo
  cama: 32.68, // cama
  sacudirlo: 33.32, // sacudirlo
  despertar: 34.94, // Despertar
  fin: 37.02, // FIN
};

const PIJAMA = "#5A7AC8";

const Sonambulo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly op?: number }> = ({ x, y, s = 1, t, op = 1 }) => (
  <g transform={`translate(${x} ${y + 6 * Math.sin(t * 3)}) scale(${s})`} opacity={op}>
    <path d="M -70 60 Q -78 -60 -40 -90 Q 0 -104 40 -90 Q 78 -60 70 60 Z" fill={PIJAMA} />
    <path d="M -40 -70 L 160 -80 M 40 -70 L 170 -50" stroke={PIJAMA} strokeWidth={30} strokeLinecap="round" />
    <circle cx={0} cy={-150} r={46} fill="#E8B48E" />
    <path d="M -22 -150 q 8 6 16 0 M 10 -150 q 8 6 16 0" stroke="#3A2A20" strokeWidth={4} fill="none" />
    <path d="M -50 60 L -55 200 M 50 60 L 60 200" stroke={PIJAMA} strokeWidth={34} strokeLinecap="round" />
  </g>
);

const Luna: React.FC<{ readonly x: number; readonly y: number; readonly op?: number }> = ({ x, y, op = 1 }) => (
  <path d={`M ${x} ${y - 60} A 60 60 0 1 0 ${x + 60} ${y + 30} A 48 48 0 1 1 ${x} ${y - 60} Z`} fill={C.yellow} opacity={op} />
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Luna x={820} y={700} />
    <Sonambulo x={480} y={1150} s={1.5} t={t} />
    <Texto x={860} y={900} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿despertar a un sonámbulo es peligroso?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.dicen], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={PIJAMA} />
    </>
  );
};

// B. Dicen que si lo despiertas le da un infarto + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.dicen, T.sonambulismo], [1, 1.05])}>
      <Sonambulo x={330} y={1180} s={1} t={t} />
      <g opacity={aparece(t, T.infarto - 0.2)} transform="translate(740 1000)">
        <path d="M 0 40 C 0 0 -70 -80 -120 -40 C -180 10 -140 80 0 150 C 140 80 180 10 120 -40 C 70 -80 0 0 0 40 Z" fill={C.red} />
        <path d="M -20 -10 L 20 40 L -10 50 L 30 110" stroke={C.yellow} strokeWidth={12} fill="none" strokeLinecap="round" />
        <Texto x={0} y={240} size={40} color={C.white}>
          ¿infarto?
        </Texto>
      </g>
      <BucleAbierto t={t} d={T.final} hasta={T.sonambulismo} texto="qué hacer si te encuentras uno: al final" />
    </Lienzo>
  );
};

// C. Ocurre en el sueño más profundo: medio dormido y medio despierto; camina y habla sin estar consciente
export const Profundo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const niveles = [0.2, 0.5, 0.9, 0.5, 0.2, 0.6, 0.95, 0.4];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sonambulismo, T.ninos], [1, 1.05])}>
        <Texto x={540} y={640} size={36} color={C.white} op={aparece(t, T.sonambulismo)}>
          profundidad del sueño
        </Texto>
        <polyline
          points={niveles.map((v, i) => `${180 + i * 103},${700 + v * 260}`).join(" ")}
          fill="none"
          stroke={C.cyan}
          strokeWidth={8}
          opacity={aparece(t, T.sonambulismo)}
        />
        <circle cx={180 + 2 * 103} cy={700 + 0.9 * 260} r={30} fill={C.yellow} opacity={aparece(t, T.profundo)} filter="url(#brillo)" />
        <circle cx={180 + 6 * 103} cy={700 + 0.95 * 260} r={30} fill={C.yellow} opacity={aparece(t, T.profundo)} filter="url(#brillo)" />
        <g opacity={aparece(t, T.medio)} transform="translate(300 1220)">
          <circle cx={0} cy={0} r={110} fill="#2A2448" />
          <path d="M 0 -110 A 110 110 0 0 1 0 110 Z" fill={C.yellow} opacity={0.7} />
          <Texto x={0} y={170} size={28} color={C.white}>
            medio dormido
          </Texto>
          <Texto x={0} y={210} size={28} color={C.yellow}>
            medio despierto
          </Texto>
        </g>
        <Sonambulo x={720} y={1230} s={0.85} t={t} op={aparece(t, T.caminar)} />
        <Texto x={760} y={1440} size={30} color={C.grey} op={aparece(t, T.consciente)}>
          no está consciente
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.profundo} x={798} y={947} tam={60} color={C.yellow} />
    </>
  );
};

// D. Más común en niños; muchos lo dejan con los años
export const Ninos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const crece = interpolate(t, [T.anos - 0.3, T.anos + 0.6], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.ninos, T.despertarlo], [1, 1.05])}>
      <Sonambulo x={330} y={1150} s={0.7} t={t} op={aparece(t, T.ninos - 0.1)} />
      <Texto x={330} y={1420} size={34} color={C.yellow} op={aparece(t, T.ninos)}>
        más común en niños
      </Texto>
      <Flecha x1={480} y1={1100} x2={620} y2={1100} color={C.white} op={crece} />
      <Persona x={780} y={1220} s={1.1} op={crece} />
      <Texto x={780} y={1420} size={34} color="#3DFFA6" op={crece}>
        con los años se va
      </Texto>
    </Lienzo>
  );
};

// E. Despertarlo no provoca infarto; pero cuesta y despierta confundido; puede asustarse de golpe
export const Despertar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const s = sacudida(t, T.golpe, 16);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.despertarlo, T.hacer], [1, 1.05])} dx={s.dx} dy={s.dy}>
        <g opacity={aparece(t, T.despertarlo)} transform="translate(300 780)">
          <path d="M 0 30 C 0 0 -55 -60 -95 -30 C -140 8 -110 60 0 115 C 110 60 140 8 95 -30 C 55 -60 0 0 0 30 Z" fill={C.red} />
          <Visto x={190} y={30} s={50} op={aparece(t, T.grave)} />
        </g>
        <Texto x={540} y={980} size={34} color={C.white} op={aparece(t, T.grave)}>
          sin infarto ni nada grave
        </Texto>
        <Sonambulo x={540} y={1280} s={0.9} t={t} op={aparece(t, T.cuesta - 0.1)} />
        <g opacity={aparece(t, T.confundido)}>
          {[0, 1, 2].map((i) => (
            <Texto key={i} x={540 + 90 * Math.cos(t * 3 + i * 2.1)} y={1080 + 30 * Math.sin(t * 3 + i * 2.1)} size={56} color={C.yellow}>
              ?
            </Texto>
          ))}
        </g>
        <Texto x={540} y={1470} size={34} color={C.orange} op={aparece(t, T.asustarse)}>
          puede asustarse de golpe
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.golpe} x={540} y={1150} r={240} color={C.orange} />
    </>
  );
};

// F. Qué hacer: guiarlo con calma a la cama, sin sacudirlo ni gritarle
export const Guiar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const avance = interpolate(t, [T.guiarlo, T.cama + 0.8], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.hacer, T.despertar], [1, 1.05])}>
      <g opacity={aparece(t, T.cama - 0.3)}>
        <rect x={700} y={1180} width={320} height={90} rx={20} fill="#8A6A4A" />
        <rect x={720} y={1130} width={110} height={60} rx={20} fill="#F0ECE0" />
        <rect x={830} y={1140} width={180} height={50} rx={14} fill={PIJAMA} opacity={0.6} />
      </g>
      <Sonambulo x={220 + 330 * avance} y={1130} s={0.8} t={t} />
      <Persona x={120 + 330 * avance} y={1180} s={0.8} color="#3A6A4A" op={aparece(t, T.guiarlo - 0.1)} />
      <Texto x={540} y={720} size={40} color="#3DFFA6" op={aparece(t, T.guiarlo)}>
        guíalo con calma a la cama
      </Texto>
      <g opacity={aparece(t, T.sacudirlo)}>
        <Texto x={540} y={1440} size={34} color={C.white}>
          sin sacudirlo ni gritarle
        </Texto>
        <Cruz x={540} y={850} s={40} />
      </g>
    </Lienzo>
  );
};

// G. Cierre: despertar a un sonámbulo no es peligroso (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.despertar, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
