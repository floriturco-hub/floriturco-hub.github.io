import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Medidor } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ranacristal/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Rana vista desde abajo, a través de su vientre transparente.
export const T = {
  rana: 1.40, // rana
  es: 2.20, // Es
  cristal: 3.00, // cristal
  piel: 3.98, // piel
  transparentes: 5.40, // transparentes
  y: 6.26, // y
  final: 6.68, // final
  sangre: 8.38, // sangre
  de: 9.10, // De
  duerme: 9.54, // duerme
  hoja: 10.94, // hoja
  abajo: 11.76, // abajo
  sombra: 13.82, // sombra
  pero: 14.98, // Pero
  roja: 15.84, // roja
  delatarla: 16.76, // delatarla
  en: 17.78, // En
  cientificos: 19.08, // científicos
  science: 20.80, // Science
  dormir: 21.96, // dormir
  circulacion: 23.52, // circulación
  globulos: 25.74, // glóbulos
  donde: 27.12, // dónde
  higado: 28.42, // hígado
  espejo: 30.54, // espejo
  empaca: 31.40, // empaca
  coagulos: 32.60, // coágulos
  al: 33.44, // Al
  despertar: 33.60, // despertar
  circular: 35.14, // circular
  transparente: 36.76, // transparente
  fin: 37.44, // FIN
};

const VERDE = "#9EE07A";

// Rana: piel = opacidad de la piel (0 transparente); sangre = cuánto rojo circula; espejo = brillo del hígado
const Rana: React.FC<{
  readonly x: number; readonly y: number; readonly s?: number; readonly t: number;
  readonly piel?: number; readonly sangre?: number; readonly espejo?: number;
}> = ({ x, y, s = 1, t, piel = 0.25, sangre = 1, espejo = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* patas */}
    {[
      "M -90 -40 Q -200 -120 -230 -40 Q -250 0 -200 -10",
      "M 90 -40 Q 200 -120 230 -40 Q 250 0 200 -10",
      "M -100 90 Q -240 140 -260 260 Q -250 290 -210 270",
      "M 100 90 Q 240 140 260 260 Q 250 290 210 270",
    ].map((d, i) => (
      <g key={i}>
        <path d={d} stroke={VERDE} strokeWidth={34} fill="none" strokeLinecap="round" opacity={0.55 + piel * 0.45} />
        <path d={d} stroke="#FFFFFF" strokeWidth={4} fill="none" opacity={0.5} />
      </g>
    ))}
    {/* cuerpo */}
    <ellipse cx={0} cy={30} rx={140} ry={170} fill={VERDE} opacity={0.22 + piel * 0.78} />
    <ellipse cx={0} cy={-150} rx={110} ry={80} fill={VERDE} opacity={0.3 + piel * 0.7} />
    {/* esqueleto */}
    <g opacity={0.8 * (1 - piel)}>
      <line x1={0} y1={-200} x2={0} y2={170} stroke="#F2F6FF" strokeWidth={10} strokeLinecap="round" />
      {[-110, -70, -30, 10, 50].map((yy) => (
        <line key={yy} x1={-40} y1={yy} x2={40} y2={yy} stroke="#F2F6FF" strokeWidth={6} strokeLinecap="round" />
      ))}
    </g>
    {/* vasos sanguíneos */}
    <g opacity={sangre * (1 - piel * 0.7)}>
      {["M 0 -60 C -80 -20 -90 80 -50 150", "M 0 -60 C 80 -20 90 80 50 150", "M 0 -60 C -40 -120 -90 -150 -150 -100", "M 0 -60 C 40 -120 90 -150 150 -100", "M -30 60 C -120 120 -180 180 -220 250", "M 30 60 C 120 120 180 180 220 250"].map((d, i) => (
        <path key={i} d={d} stroke="#E8263A" strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray="30 10" strokeDashoffset={-t * 60} />
      ))}
      <circle cx={0} cy={-60} r={30 + 4 * Math.sin(t * 8)} fill="#E8263A" />
    </g>
    {/* hígado */}
    <g transform="translate(0 20)">
      <ellipse cx={0} cy={0} rx={70} ry={48} fill={espejo > 0 ? "#C8D2E4" : "#8A3A3A"} opacity={0.9} />
      <ellipse cx={0} cy={0} rx={70} ry={48} fill="#E8263A" opacity={espejo * 0.4} />
      <path d="M -40 -20 Q 0 -40 40 -20" stroke="#FFFFFF" strokeWidth={8} fill="none" opacity={espejo} strokeLinecap="round" />
    </g>
    {/* ojos */}
    {[-70, 70].map((dx) => (
      <g key={dx}>
        <circle cx={dx} cy={-190} r={38} fill="#E9F2D0" />
        <circle cx={dx} cy={-190} r={20} fill="#1A1A1A" />
        <circle cx={dx - 8} cy={-198} r={7} fill="#FFFFFF" />
      </g>
    ))}
  </g>
);

const Hoja: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M 0 -480 C 380 -320 380 300 0 480 C -380 300 -380 -320 0 -480 Z" fill="#2E8A3A" />
    <path d="M 0 -480 L 0 480" stroke="#7ACC6A" strokeWidth={8} />
    {[-300, -150, 0, 150, 300].map((yy) => (
      <g key={yy}>
        <path d={`M 0 ${yy} Q 140 ${yy - 60} 240 ${yy - 140}`} stroke="#5AAE4A" strokeWidth={5} fill="none" />
        <path d={`M 0 ${yy} Q -140 ${yy - 60} -240 ${yy - 140}`} stroke="#5AAE4A" strokeWidth={5} fill="none" />
      </g>
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Hoja x={540} y={1000} />
    <g opacity={0.35 + 0.15 * Math.sin(t * 2)}>
      <Rana x={540} y={1020} s={0.8} t={t} piel={0} sangre={0.05} espejo={1} />
    </g>
    <Texto x={860} y={620} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo se vuelve invisible esta rana?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.es], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Es la rana de cristal: piel y músculos casi transparentes
export const Cristal: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const piel = interpolate(t, [T.piel, T.transparentes + 0.5], [1, 0.1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.es, T.y], [1, 1.05])}>
        <Rana x={540} y={1060} s={1.3} t={t} piel={piel} sangre={0.8} />
        <Tarjeta x={190} y={540} w={700} h={120} op={aparece(t, T.cristal - 0.2)}>
          <Texto x={540} y={618} size={56} color={C.cyan}>
            rana de cristal
          </Texto>
        </Tarjeta>
        <Texto x={540} y={1490} size={36} color={C.white} op={aparece(t, T.transparentes)}>
          piel y músculos casi transparentes
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.cristal} x={870} y={560} tam={90} color="#DFF4FF" />
    </>
  );
};

// C. Bucle abierto: dónde esconde su sangre
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.y, T.de], [1, 1.05])}>
        <Rana x={540} y={1060} s={1.3} t={t} piel={0.1} sangre={1} />
        <BucleAbierto t={t} d={T.final} hasta={T.de} texto="dónde esconde su sangre: al final" />
      </Lienzo>
    </>
  );
};

// D. De día duerme debajo de una hoja; desde abajo solo se ve una sombra verdosa
export const Hojita: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sombra = interpolate(t, [T.abajo, T.sombra + 0.4], [1, 0.35], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.de, T.pero], [1, 1.06])}>
        <Hoja x={540} y={1000} op={aparece(t, T.de)} />
        <g opacity={sombra}>
          <Rana x={540} y={1020} s={0.8} t={t} piel={0} sangre={interpolate(t, [T.duerme, T.abajo], [1, 0.1], clamp)} espejo={aparece(t, T.abajo)} />
        </g>
        <Texto x={540} y={540} size={40} color={C.white} op={aparece(t, T.duerme)}>
          duerme pegada bajo una hoja
        </Texto>
        <Texto x={540} y={1500} size={38} color={VERDE} op={aparece(t, T.sombra)}>
          solo una sombra verdosa
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Pero la sangre es roja y debería delatarla
export const Sangre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pero, T.en], [1, 1.06])}>
        <Rana x={540} y={1060} s={1.3} t={t} piel={0.05} sangre={aparece(t, T.roja - 0.3)} />
        <Texto x={540} y={560} size={48} color="#E8263A" op={aparece(t, T.roja)}>
          la sangre es roja
        </Texto>
        <Texto x={540} y={1490} size={38} color={C.white} op={aparece(t, T.delatarla)}>
          ...debería delatarla
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.roja} x={540} y={980} r={320} color="#E8263A" />
    </>
  );
};

// F. 2022, Science: al dormir saca de la circulación casi el 90 % de sus glóbulos rojos
export const Science: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.circulacion - 0.3, T.globulos + 0.4], [1, 0.1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.en, T.donde], [1, 1.05])}>
        <Cifra x={540} y={640} texto="2022" sub="revista Science" op={aparece(t, T.en)} color={C.yellow} w={460} />
        <Rana x={540} y={1080} s={0.95} t={t} piel={0.05} sangre={k} />
        <Medidor x={240} y={1420} w={600} valor={k} color="#E8263A" etiqueta="glóbulos rojos circulando" op={aparece(t, T.dormir)} />
        <Texto x={880} y={1060} size={60} color="#E8263A" op={aparece(t, T.globulos)}>
          −90 %
        </Texto>
      </Lienzo>
    </>
  );
};

// G. Los guarda en el hígado, cubierto como de espejo, empacados sin coágulos
export const Higado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const esp = aparece(t, T.espejo);
  const llena = interpolate(t, [T.empaca - 0.2, T.coagulos], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.donde, T.al], [1, 1.05])}>
        {/* hígado ampliado */}
        <g transform="translate(540 1020)" opacity={aparece(t, T.donde)}>
          <path d="M -300 -40 C -260 -200 160 -220 300 -100 C 360 -40 300 120 140 160 C -60 210 -320 140 -300 -40 Z" fill="#8A3A3A" />
          <defs>
            <clipPath id="hig">
              <path d="M -300 -40 C -260 -200 160 -220 300 -100 C 360 -40 300 120 140 160 C -60 210 -320 140 -300 -40 Z" />
            </clipPath>
          </defs>
          <g clipPath="url(#hig)">
            {new Array(70).fill(0).map((_, i) => {
              const vis = random(`g${i}`) < llena;
              return vis ? <ellipse key={i} cx={-280 + (i % 10) * 64} cy={-170 + Math.floor(i / 10) * 50} rx={26} ry={16} fill="#E8263A" stroke="#B01A2A" strokeWidth={3} /> : null;
            })}
          </g>
          {/* capa de espejo */}
          <path d="M -300 -40 C -260 -200 160 -220 300 -100 C 360 -40 300 120 140 160 C -60 210 -320 140 -300 -40 Z" fill="none" stroke="#E9F0FF" strokeWidth={22} opacity={esp} filter="url(#brillo)" />
          <path d="M -200 -120 Q -40 -190 120 -150" stroke="#FFFFFF" strokeWidth={14} fill="none" opacity={esp * 0.8} strokeLinecap="round" />
        </g>
        <Texto x={540} y={600} size={48} color={C.yellow} op={aparece(t, T.donde) * (1 - aparece(t, T.higado - 0.3))}>
          ¿dónde los guarda?
        </Texto>
        <Texto x={540} y={600} size={48} color={C.white} op={aparece(t, T.higado)}>
          en el hígado
        </Texto>
        <Texto x={540} y={670} size={36} color="#DFF4FF" op={aparece(t, T.espejo)}>
          cubierto como de espejo
        </Texto>
        <Texto x={540} y={1340} size={38} color={C.cyan} op={aparece(t, T.coagulos)}>
          empacados sin coágulos
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.espejo} x={820} y={900} tam={110} color="#FFFFFF" />
    </>
  );
};

// H. Al despertar la sangre vuelve a circular y deja de ser transparente
export const Despertar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.circular - 0.3, T.circular + 0.8], [0.1, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.al, T.fin + 0.5], [1, 1.1])}>
        <Rana x={540} y={1040} s={1.25} t={t} piel={0.05} sangre={k} espejo={1 - k} />
        <Particulas t={t} d={T.circular} x={540} y={1040} n={40} semilla="cir" velocidad={420} gravedad={0} vida={0.7} duracion={0.3} colores={["#E8263A", "#FF6A7A"]} />
        <Texto x={540} y={560} size={44} color={C.yellow} op={aparece(t, T.despertar)}>
          al despertar...
        </Texto>
        <Texto x={540} y={1490} size={38} color="#E8263A" op={aparece(t, T.transparente)}>
          deja de ser transparente
        </Texto>
      </Lienzo>
    </>
  );
};
