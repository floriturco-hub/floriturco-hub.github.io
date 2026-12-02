import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/bisiesto/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Año trópico ~365,2422 días; calendario juliano (46 a. C.); reforma gregoriana (octubre de 1582).
export const T = {
  bisiestos: 0.87, // bisiestos
  cuatro: 2.11, // cuatro
  febrero: 2.98, // febrero
  final: 5.02, // final
  tierra: 8.51, // Tierra
  trescientos: 9.46, // trescientos
  seis: 13.74, // seis
  corrigieramos: 15.31, // corrigiéramos
  adelantaria: 16.91, // adelantaría
  siglos: 19.60, // siglos
  navidad: 20.14, // Navidad
  julio: 22.25, // Julio
  cesar: 22.55, // César
  real: 27.64, // real
  once: 28.80, // once
  diez2: 30.40, // diez
  y1582: 31.42, // 1582
  gregorio: 35.64, // Gregorio
  jueves: 37.60, // jueves
  viernes: 39.42, // viernes
  eso: 40.80, // eso
  fin: 42.26, // FIN
};

const Hoja: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly mes: string; readonly dia: string; readonly op?: number; readonly brillo?: number }> = ({ x, y, s = 1, mes, dia, op = 1, brillo = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <rect x={-160} y={-180} width={320} height={360} rx={24} fill="#F4F0E8" />
    <rect x={-160} y={-180} width={320} height={90} rx={24} fill={C.red} />
    <Texto x={0} y={-118} size={40} color="#FFFFFF">
      {mes}
    </Texto>
    <Texto x={0} y={80} size={150} color="#1A1A1A">
      {dia}
    </Texto>
    <rect x={-170} y={-190} width={340} height={380} rx={28} fill="none" stroke={C.yellow} strokeWidth={10} opacity={brillo} />
  </g>
);

const Inicio: React.FC<{ readonly q: number; readonly t: number }> = ({ q, t }) => (
  <>
    <Hoja x={540} y={1020} s={1.3} mes="FEBRERO" dia="29" brillo={0.5 + 0.5 * Math.sin(t * 3)} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué hay años bisiestos?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.cuatro], [1.12, 1])}>
        <Inicio q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} t={t} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.red} />
    </>
  );
};

// B. Cada cuatro años, febrero tiene un día más + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.cuatro, T.tierra], [1, 1.05])}>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} opacity={aparece(t, T.cuatro + i * 0.15)}>
          <Hoja x={200 + i * 230} y={1000} s={0.55} mes="FEB" dia={i === 3 ? "29" : "28"} brillo={i === 3 ? aparece(t, T.febrero) : 0} />
        </g>
      ))}
      <Texto x={540} y={1260} size={34} color={C.yellow} op={aparece(t, T.febrero)}>
        cada 4 años: un día más
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.tierra} texto="los 10 días que desaparecieron: al final" />
    </Lienzo>
  );
};

// C. La Tierra no tarda 365 días exactos: casi seis horas más
export const Orbita: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const a = t * 0.9;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tierra, T.corrigieramos], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#05050F" />
        <circle cx={540} cy={1000} r={80} fill={C.yellow} />
        <ellipse cx={540} cy={1000} rx={380} ry={220} fill="none" stroke={C.grey} strokeWidth={3} strokeDasharray="10 10" />
        <circle cx={540 + 380 * Math.cos(a)} cy={1000 + 220 * Math.sin(a)} r={40} fill="#3A8AE8" />
        <Cifra x={540} y={1380} texto="365 días" sub={t > T.seis ? "+ casi 6 horas" : ""} op={aparece(t, T.trescientos - 0.2)} w={480} />
      </Lienzo>
      <Destello t={t} d={T.seis} x={540} y={1400} tam={70} color={C.yellow} />
    </>
  );
};

// D. Sin corregirlo, el calendario se adelanta un día cada 4 años; en siglos la Navidad caería en otra estación
export const Desfase: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const d = interpolate(t, [T.adelantaria, T.navidad + 0.6], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.corrigieramos, T.julio], [1, 1.05])}>
      <Texto x={540} y={680} size={34} color={C.white} op={aparece(t, T.adelantaria)}>
        el calendario se adelantaría
      </Texto>
      <rect x={140} y={820} width={800} height={60} rx={30} fill="#2A2440" />
      {["inv", "prim", "ver", "oto"].map((s, i) => (
        <rect key={s} x={140 + i * 200 + 200 * d} y={820} width={200} height={60} fill={["#6AC8FF", "#3DD68C", C.yellow, C.orange][i]} opacity={0.8} />
      ))}
      <g opacity={aparece(t, T.navidad)} transform="translate(540 1150)">
        <path d="M 0 -140 L 90 40 L -90 40 Z" fill="#2A7A3A" />
        <rect x={-14} y={40} width={28} height={40} fill="#6A4A2A" />
        <circle cx={160} cy={-100} r={50} fill={C.yellow} />
        <Texto x={0} y={170} size={30} color={C.yellow}>
          ¿Navidad en verano?
        </Texto>
      </g>
      <Texto x={540} y={1440} size={30} color={C.grey} op={aparece(t, T.siglos)}>
        en unos siglos
      </Texto>
    </Lienzo>
  );
};

// E. Julio César agregó un día cada cuatro años, pero sobraban once minutos al año
export const Cesar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.julio, T.diez2], [1, 1.05])}>
        <Persona x={300} y={1150} s={1.2} color="#C8A060" op={aparece(t, T.julio - 0.2)} />
        <path d="M 250 990 Q 300 950 350 990" stroke="#3A8A3A" strokeWidth={10} fill="none" opacity={aparece(t, T.cesar)} />
        <Tarjeta x={460} y={760} w={480} h={110} op={aparece(t, T.julio - 0.1)}>
          <Texto x={700} y={830} size={44} color={C.yellow}>
            Julio César
          </Texto>
        </Tarjeta>
        <Texto x={700} y={960} size={30} color={C.white} op={aparece(t, T.cesar)}>
          +1 día cada 4 años
        </Texto>
        <Cifra x={700} y={1220} texto="+11 min" sub="de más cada año" op={aparece(t, T.once - 0.2)} color={C.orange} w={380} />
      </Lienzo>
      <Onda t={t} d={T.once} x={700} y={1200} r={180} color={C.orange} />
    </>
  );
};

// F. En 1582 el desfase era de diez días: el papa Gregorio los eliminó; del jueves 4 de octubre al viernes 15
export const Gregorio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const dias = [1, 2, 3, 4, 15, 16, 17, 18, 19, 20, 21];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.diez2, T.eso], [1, 1.06])}>
        <Cifra x={300} y={720} texto="1582" op={aparece(t, T.y1582 - 0.2)} w={340} />
        <Tarjeta x={520} y={640} w={420} h={110} op={aparece(t, T.gregorio - 0.1)}>
          <Texto x={730} y={710} size={36} color={C.white}>
            papa Gregorio
          </Texto>
        </Tarjeta>
        <rect x={140} y={880} width={800} height={460} rx={24} fill="#F4F0E8" opacity={aparece(t, T.jueves - 0.4)} />
        <rect x={140} y={880} width={800} height={70} rx={24} fill={C.red} opacity={aparece(t, T.jueves - 0.4)} />
        <Texto x={540} y={930} size={34} color="#FFFFFF" op={aparece(t, T.jueves - 0.4)}>
          OCTUBRE 1582
        </Texto>
        {dias.map((d, i) => (
          <g key={d} opacity={aparece(t, T.jueves - 0.3)}>
            <Texto x={210 + (i % 7) * 110} y={1050 + Math.floor(i / 7) * 120} size={44} color={d === 4 || d === 15 ? C.red : "#1A1A1A"}>
              {String(d)}
            </Texto>
          </g>
        ))}
        <g opacity={aparece(t, T.viernes)}>
          <Texto x={540} y={1450} size={32} color={C.yellow}>
            jueves 4 → viernes 15
          </Texto>
          <Cruz x={760} y={1300} s={30} />
        </g>
      </Lienzo>
      <Destello t={t} d={T.viernes} x={650} y={1040} tam={70} color={C.red} />
    </>
  );
};

// G. Cierre: por eso hay años bisiestos (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio q={0} t={t} />
    </Lienzo>
  );
};
