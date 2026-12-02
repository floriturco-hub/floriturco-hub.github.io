import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cerillo/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Fósforo de seguridad (Gustaf Erik Pasch, Suecia, 1844).
export const T = {
  cerillo: 0.74, // cerillo
  raspas: 1.70, // raspas
  fuego: 4.02, // fuego
  final: 4.88, // final
  cabeza: 7.68, // cabeza
  clorato: 8.78, // clorato
  azufre: 11.30, // azufre
  mezcla: 13.68, // mezcla
  tira: 16.78, // tira
  rojo: 18.34, // rojo
  vidrio: 18.92, // vidrio
  raspar: 20.10, // raspar
  blanco: 24.50, // blanco
  chispa: 26.94, // chispa
  madera: 29.30, // madera
  solo2: 30.64, // solo
  separados: 34.70, // separados
  suecia: 36.96, // Suecia
  asi: 39.36, // Así
  fin: 40.74, // FIN
};

const ROJO = "#C83A2A";

const Fosforo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly r?: number; readonly llama?: number; readonly t?: number }> = ({ x, y, s = 1, r = 0, llama = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-10} y={-20} width={20} height={300} rx={6} fill="#E8C890" />
    <ellipse cx={0} cy={-30} rx={22} ry={30} fill={ROJO} />
    {llama > 0 ? (
      <g opacity={llama}>
        <path d={`M 0 ${-150 - 10 * Math.sin(t * 12)} Q 40 -80 22 -40 Q 0 -10 -22 -40 Q -40 -80 0 ${-150 - 10 * Math.sin(t * 12)} Z`} fill={C.orange} filter="url(#brillo)" />
        <path d={`M 0 ${-110 - 6 * Math.sin(t * 14)} Q 20 -70 10 -45 Q 0 -30 -10 -45 Q -20 -70 0 ${-110 - 6 * Math.sin(t * 14)} Z`} fill={C.yellow} />
      </g>
    ) : null}
  </g>
);

const Caja: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-200} y={-120} width={400} height={240} rx={12} fill="#3A6AA8" />
    <rect x={-200} y={-120} width={400} height={50} fill="#5A3020" />
    <rect x={-200} y={70} width={400} height={50} fill="#5A3020" />
    <text x={0} y={18} textAnchor="middle" fontSize={40} fontWeight={800} fill="#FFFFFF" fontFamily="sans-serif">
      cerillos
    </text>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Caja x={420} y={1220} s={1} />
    <Fosforo x={720} y={1000} s={1.2} r={20} llama={1} t={t} />
    <Texto x={300} y={820} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo enciende un cerillo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.raspas], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.orange} />
    </>
  );
};

// B. Lo raspas contra la caja y tienes fuego + bucle abierto (por qué solo en su caja)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const raspa = interpolate(t, [T.raspas, T.fuego - 0.2], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.raspas, T.cabeza], [1, 1.05])}>
        <Caja x={540} y={1160} s={1.1} />
        <Fosforo x={360 + 340 * raspa} y={960 - 60 * aparece(t, T.fuego)} s={1.1} r={60 - 40 * aparece(t, T.fuego)} llama={aparece(t, T.fuego)} t={t} />
        <BucleAbierto t={t} d={T.final} hasta={T.cabeza} texto="por qué solo prende en su caja: al final" />
      </Lienzo>
      <Particulas t={t} d={T.fuego - 0.1} x={700} y={1040} n={24} semilla="ce" velocidad={300} gravedad={200} vida={0.6} duracion={0.2} colores={[C.yellow, C.orange]} />
    </>
  );
};

// C. La cabeza: clorato de potasio (suelta oxígeno) y azufre (arde fácil)
export const Cabeza: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cabeza, T.mezcla], [1, 1.05])}>
        <ellipse cx={540} cy={1020} rx={180} ry={240} fill={ROJO} />
        <rect x={480} y={1240} width={120} height={300} fill="#E8C890" />
        <g opacity={aparece(t, T.clorato)}>
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={470 + i * 30} cy={940 + i * 20} r={18} fill="#FFFFFF" />
          ))}
          <Texto x={250} y={900} size={30} color={C.white}>
            clorato de potasio
          </Texto>
          <Texto x={250} y={940} size={28} color={C.cyan}>
            suelta oxígeno
          </Texto>
        </g>
        <g opacity={aparece(t, T.azufre)}>
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={560 + i * 30} cy={1080 + i * 20} r={18} fill={C.yellow} />
          ))}
          <Texto x={840} y={1100} size={30} color={C.yellow}>
            azufre
          </Texto>
          <Texto x={840} y={1140} size={28} color={C.orange}>
            arde fácil
          </Texto>
        </g>
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.cabeza)}>
          la cabeza del cerillo
        </Texto>
      </Lienzo>
    </>
  );
};

// D. La mezcla necesita algo que la encienda: está en la tira de la caja (fósforo rojo y vidrio molido)
export const Tira: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mezcla, T.raspar], [1, 1.05])}>
        <rect x={120} y={900} width={840} height={240} rx={16} fill="#5A3020" />
        {new Array(40).fill(0).map((_, i) => (
          <circle key={i} cx={150 + random(`tx${i}`) * 780} cy={920 + random(`ty${i}`) * 200} r={8 + random(`tr${i}`) * 6} fill={ROJO} opacity={aparece(t, T.rojo)} />
        ))}
        {new Array(20).fill(0).map((_, i) => (
          <path key={`v${i}`} d={`M ${150 + random(`vx${i}`) * 780} ${920 + random(`vy${i}`) * 200} l 14 -6 l -4 16 z`} fill="#E9F4FF" opacity={aparece(t, T.vidrio)} />
        ))}
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.tira)}>
          la tira de la caja
        </Texto>
        <Texto x={330} y={1240} size={32} color="#F28A7A" op={aparece(t, T.rojo)}>
          fósforo rojo
        </Texto>
        <Texto x={760} y={1240} size={32} color="#E9F4FF" op={aparece(t, T.vidrio)}>
          vidrio molido
        </Texto>
      </Lienzo>
    </>
  );
};

// E. La fricción convierte un poco de fósforo rojo en blanco, que arde al instante: enciende la cabeza y la madera
export const Chispa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.raspar, T.solo2], [1, 1.05])}>
        <g opacity={aparece(t, T.raspar)}>
          <circle cx={260} cy={1020} r={50} fill={ROJO} />
          <Texto x={260} y={1120} size={30} color="#F28A7A">
            rojo
          </Texto>
        </g>
        <Flecha x1={330} y1={1020} x2={460} y2={1020} color={C.orange} op={aparece(t, T.blanco - 0.3)} />
        <g opacity={aparece(t, T.blanco)}>
          <circle cx={540} cy={1020} r={50} fill="#F8F8F0" filter="url(#brillo)" />
          <Texto x={540} y={1120} size={30} color={C.white}>
            blanco
          </Texto>
        </g>
        <Flecha x1={610} y1={1020} x2={720} y2={1020} color={C.orange} op={aparece(t, T.chispa)} />
        <Fosforo x={820} y={1040} s={0.9} llama={aparece(t, T.chispa)} t={t} />
        <Texto x={540} y={680} size={40} color={C.orange} op={aparece(t, T.raspar)}>
          la fricción lo calienta
        </Texto>
        <Texto x={540} y={1440} size={34} color={C.yellow} op={aparece(t, T.madera)}>
          chispa → cabeza → madera
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.blanco} x={540} y={1020} tam={100} color="#FFFFFF" />
      <Particulas t={t} d={T.chispa} x={820} y={960} n={20} semilla="ch" velocidad={260} gravedad={0} vida={0.6} duracion={0.3} colores={[C.orange, C.yellow]} />
    </>
  );
};

// F. El fósforo está en la caja y no en el cerillo: separados, son seguros. Suecia, 1844
export const Seguros: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.solo2, T.asi], [1, 1.06])}>
        <Caja x={300} y={1150} s={0.7} />
        <Fosforo x={780} y={1080} s={1} />
        <Visto x={540} y={1100} s={50} op={aparece(t, T.separados)} />
        <Texto x={540} y={1360} size={40} color="#3DDC84" op={aparece(t, T.separados)}>
          separados: seguros
        </Texto>
        <Cifra x={540} y={740} texto="1844" sub="Suecia" op={aparece(t, T.suecia - 0.3)} color={C.yellow} w={360} />
      </Lienzo>
      <Onda t={t} d={T.separados} x={540} y={1100} r={240} color="#3DDC84" />
    </>
  );
};

// G. Cierre: así enciende un cerillo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
