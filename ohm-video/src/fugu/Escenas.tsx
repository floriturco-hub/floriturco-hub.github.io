import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Flecha, Persona, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/fugu/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Fugu (pez globo): tetrodotoxina, sin antídoto, bloquea los canales de sodio de los nervios;
// en Japón exige licencia; la toxina viene de bacterias de la dieta: criado con dieta controlada no es tóxico.
export const T = {
  japon: 1.96, // Japón
  cianuro: 5.46, // cianuro
  final: 6.54, // final
  globo: 9.53, // globo
  tetrodotoxina: 12.00, // tetrodotoxina
  antidoto: 13.78, // antídoto
  bloquea: 14.62, // Bloquea
  labios: 16.95, // labios
  paraliza: 18.04, // paraliza
  respirar: 21.49, // respirar
  licencia: 25.09, // licencia
  yp: 27.78, // ¿Y
  bacterias: 31.67, // bacterias
  controlada: 33.82, // controlada
  inofensivo: 34.76, // inofensivo
  eso: 35.93, // eso
  fin: 37.96, // FIN
};

const MAR = "#0E3A5A";

// Pez globo; `infla` 0..1
const PezGlobo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly infla?: number; readonly t: number }> = ({ x, y, s = 1, infla = 0, t }) => {
  const r = 70 + 50 * infla;
  return (
    <g transform={`translate(${x} ${y + 6 * Math.sin(t * 2)}) scale(${s})`}>
      <path d={`M ${-r + 10} 0 L ${-r - 50} -36 L ${-r - 50} 36 Z`} fill="#C8A848" />
      <ellipse cx={0} cy={0} rx={r} ry={r * (0.7 + 0.3 * infla)} fill="#E8C868" />
      <ellipse cx={0} cy={r * 0.3} rx={r * 0.8} ry={r * 0.4} fill="#F8F0D8" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <line key={i} x1={Math.cos(a) * r} y1={Math.sin(a) * r * 0.9} x2={Math.cos(a) * (r + 18 * infla)} y2={Math.sin(a) * (r + 18 * infla) * 0.9} stroke="#8A6A2A" strokeWidth={5} />;
      })}
      <circle cx={r * 0.5} cy={-r * 0.3} r={14} fill="#FFFFFF" />
      <circle cx={r * 0.55} cy={-r * 0.3} r={7} fill="#1A1A1A" />
      <ellipse cx={r * 0.95} cy={r * 0.05} rx={8} ry={5} fill="#C86A4A" />
    </g>
  );
};

// Plato de sashimi en pétalos
const Plato: React.FC<{ readonly x: number; readonly y: number; readonly op?: number }> = ({ x, y, op = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={op}>
    <ellipse cx={0} cy={0} rx={260} ry={90} fill="#2A4A8A" />
    <ellipse cx={0} cy={-6} rx={230} ry={76} fill="#E8E8F0" />
    {Array.from({ length: 10 }, (_, i) => {
      const a = (i / 10) * Math.PI * 2;
      return <ellipse key={i} cx={Math.cos(a) * 140} cy={-6 + Math.sin(a) * 44} rx={50} ry={16} fill="#F8F4F0" stroke="#D8D0E0" strokeWidth={2} transform={`rotate(${(a * 180) / Math.PI} ${Math.cos(a) * 140} ${-6 + Math.sin(a) * 44})`} />;
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill="#1A1A2A" />
    <Plato x={540} y={1300} />
    <PezGlobo x={540} y={1000} s={1.2} infla={0.5 + 0.5 * Math.sin(t * 2)} t={t} />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿el plato que puede matarte?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.japon], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. En Japón se come un pez con un veneno mil veces más potente que el cianuro + bucle abierto (fugu sin veneno)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.japon, T.globo], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#1A1A2A" />
      <circle cx={540} cy={1000} r={170} fill={C.red} opacity={0.85 * aparece(t, T.japon)} />
      <Plato x={540} y={1320} />
      <Texto x={540} y={650} size={46} color={C.white} op={aparece(t, T.japon)}>
        Japón
      </Texto>
      <Cifra x={540} y={1010} texto="x1.000" sub="más que el cianuro" op={aparece(t, T.cianuro)} />
      <BucleAbierto t={t} d={T.final} hasta={T.globo} texto="cómo lo crían sin veneno: al final" />
    </Lienzo>
  );
};

// C. Pez globo: tetrodotoxina, sin antídoto; bloquea los nervios: labios dormidos, músculos paralizados, sin respirar
export const Veneno: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const corta = aparece(t, T.bloquea);
  const pulso = ((t * 1.2) % 1) * (corta > 0.5 ? 0.45 : 1);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.globo, T.licencia], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={MAR} />
        <PezGlobo x={540} y={880} s={1.1} infla={interpolate(t, [T.globo, T.globo + 0.8], [0, 1], clamp)} t={t} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.globo) * (1 - aparece(t, T.tetrodotoxina))}>
          pez globo
        </Texto>
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.tetrodotoxina)}>
          tetrodotoxina
        </Texto>
        <g opacity={aparece(t, T.bloquea)}>
          <line x1={120} y1={1160} x2={960} y2={1160} stroke="#8A88C8" strokeWidth={10} />
          <circle cx={120 + 840 * pulso} cy={1160} r={18} fill={C.cyan} />
          <rect x={500} y={1120} width={80} height={80} fill={C.red} />
          <Texto x={540} y={1250} size={36} color={C.white}>
            nervio bloqueado
          </Texto>
        </g>
        <Tarjeta x={190} y={1300} w={700} h={100} op={aparece(t, T.antidoto) * (1 - aparece(t, T.labios))}>
          <Texto x={540} y={1366} size={40} color={C.red}>
            sin antídoto
          </Texto>
        </Tarjeta>
        {[
          [T.labios, "labios dormidos"],
          [T.paraliza, "músculos paralizados"],
          [T.respirar, "sin poder respirar"],
        ].map(([d, txt], i) => (
          <Texto key={txt as string} x={540} y={1330 + i * 60} size={36} color={C.orange} op={aparece(t, d as number)}>
            {txt as string}
          </Texto>
        ))}
      </Lienzo>
      <Destello t={t} d={T.bloquea} x={540} y={1160} tam={90} color={C.red} />
    </>
  );
};

// D. En Japón solo cocineros con licencia especial, tras años de práctica
export const Licencia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.licencia, T.yp], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#2A2A3A" />
      <Persona x={320} y={1300} s={1.3} color="#E8E8F0" />
      <rect x={290} y={1000} width={60} height={30} rx={6} fill="#E8E8F0" />
      <path d="M 430 1180 L 600 1120 L 610 1140 L 440 1200 Z" fill="#C8C8D8" />
      <g opacity={aparece(t, T.licencia)} transform="translate(780 1040)">
        <rect x={-150} y={-100} width={300} height={200} rx={16} fill="#F8F0D8" stroke={C.yellow} strokeWidth={6} />
        <circle cx={-80} cy={-20} r={40} fill="#C8B8A8" />
        <rect x={-20} y={-50} width={140} height={14} rx={6} fill="#8A7A6A" />
        <rect x={-20} y={-20} width={110} height={14} rx={6} fill="#8A7A6A" />
        <circle cx={90} cy={50} r={30} fill={C.red} />
      </g>
      <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.licencia)}>
        licencia especial
      </Texto>
      <Texto x={780} y={1220} size={36} color={C.yellow} op={aparece(t, T.licencia + 0.8)}>
        años de práctica
      </Texto>
    </Lienzo>
  );
};

// E. ¿Y el fugu sin veneno? El veneno viene de las bacterias de lo que come; criado con comida controlada es inofensivo
export const Bacterias: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={MAR} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿y sin veneno?
        </Texto>
        <g opacity={aparece(t, T.bacterias) * (1 - aparece(t, T.controlada))}>
          {Array.from({ length: 6 }, (_, i) => (
            <ellipse key={i} cx={170 + (i % 3) * 50} cy={880 + Math.floor(i / 3) * 50} rx={20} ry={10} fill="#8ADA6A" transform={`rotate(${30 * i} ${170 + (i % 3) * 50} ${880 + Math.floor(i / 3) * 50})`} />
          ))}
          <Flecha x1={330} y1={900} x2={460} y2={900} color={C.white} grosor={6} />
          <circle cx={540} cy={900} r={40} fill="#C8A878" />
          <Flecha x1={610} y1={900} x2={720} y2={900} color={C.white} grosor={6} />
          <PezGlobo x={860} y={900} s={0.7} t={t} />
          <Cruz x={860} y={1080} s={50} />
          <Texto x={540} y={1060} size={34} color={C.white}>
            bacterias, comida, pez
          </Texto>
        </g>
        <g opacity={aparece(t, T.controlada)}>
          <rect x={160} y={1000} width={760} height={340} rx={20} fill="#1A5A7A" stroke="#7FD0FF" strokeWidth={6} />
          <PezGlobo x={420} y={1170} s={0.8} t={t} />
          <PezGlobo x={680} y={1150} s={0.7} t={t + 1} />
          <Visto x={540} y={850} s={80} op={aparece(t, T.inofensivo)} />
        </g>
        <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.inofensivo)}>
          <Texto x={540} y={1446} size={42} color={C.yellow}>
            sale inofensivo
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.inofensivo} x={540} y={1170} r={300} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso es el plato que puede matarte (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
