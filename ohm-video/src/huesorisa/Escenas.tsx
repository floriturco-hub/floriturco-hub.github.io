import { interpolate } from "remotion";
import { Destello, Onda, Particulas, Rayo, sacudida } from "../components/Efectos";
import { BucleAbierto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/huesorisa/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Nervio cubital (ulnar) en el surco del codo.
export const T = {
  calambre: 0.86, // calambre
  golpeas: 1.86, // golpeas
  corrientazo: 3.98, // corrientazo
  menique: 5.16, // meñique
  final: 6.00, // final
  gracioso: 8.68, // gracioso
  nervio: 10.24, // nervio
  cubital: 10.52, // cubital
  anular: 13.58, // anular
  protegido: 15.36, // protegido
  codo2: 17.12, // codo
  canal: 18.00, // canal
  piel: 19.86, // piel
  golpearlo: 21.60, // golpearlo
  aplastas: 22.12, // aplastas
  senal: 25.32, // señal
  cerebro: 26.14, // cerebro
  mano: 27.34, // mano
  hormigueo: 28.42, // hormigueo
  nombre: 29.98, // nombre
  funny: 31.06, // funny
  humero: 33.82, // húmero
  humor: 35.22, // humor
  eso: 36.10, // eso
  fin: 37.48, // FIN
};

const PIEL = "#E8B48E";
const NERVIO = "#F8D848";

// Brazo doblado: hombro (200,760), codo (420,1180), mano (860,1000). nervio = 0..1 visible
const Brazo: React.FC<{ readonly nervio?: number; readonly pulso?: number; readonly t?: number }> = ({ nervio = 0, pulso = -1, t = 0 }) => (
  <g>
    <path d="M 200 760 L 420 1180 L 820 1010" stroke={PIEL} strokeWidth={110} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <g transform="translate(880 990) rotate(-20)">
      <ellipse rx={70} ry={55} fill={PIEL} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={40} y={-46 + i * 26} width={80 - (i === 3 ? 20 : 0)} height={22} rx={11} fill={PIEL} />
      ))}
    </g>
    <path d="M 210 780 L 400 1150 Q 420 1200 450 1170 L 830 1030 L 980 1040" stroke={NERVIO} strokeWidth={10} fill="none" opacity={nervio} strokeLinecap="round" filter={nervio > 0.5 ? "url(#brillo)" : undefined} />
    {pulso >= 0 && pulso <= 1 ? (
      <circle cx={420 + (960 - 420) * pulso} cy={1170 - 140 * pulso + 10 * Math.sin(t * 20)} r={22} fill="#FFFFFF" filter="url(#brillo)" />
    ) : null}
  </g>
);

const Mesa: React.FC = () => <rect x={300} y={1240} width={500} height={40} rx={10} fill="#8A6A4A" />;

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Brazo nervio={0.5 + 0.5 * Math.sin(t * 4)} />
    <Texto x={760} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué el codo da calambre?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.golpeas], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={NERVIO} />
    </>
  );
};

// B. Te golpeas el codo: corrientazo hasta el meñique + bucle abierto (hueso gracioso)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const s = sacudida(t, T.golpeas + 0.3, 14, 0.4);
  const p = interpolate(t, [T.corrientazo, T.menique + 0.3], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.golpeas, T.nervio], [1, 1.05])} dx={s.dx} dy={s.dy}>
        <Mesa />
        <Brazo nervio={aparece(t, T.corrientazo)} pulso={t > T.corrientazo ? p : -1} t={t} />
        <Texto x={540} y={1400} size={44} color={NERVIO} op={aparece(t, T.corrientazo)}>
          ¡corrientazo!
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.nervio} texto="por qué lo llaman hueso gracioso: al final" />
      </Lienzo>
      <Destello t={t} d={T.golpeas + 0.3} x={420} y={1200} tam={120} color={NERVIO} />
      <Rayo t={t} d={T.corrientazo} x1={430} y1={1170} x2={960} y2={1030} color={NERVIO} semilla="hr" />
    </>
  );
};

// C. Ahí pasa el nervio cubital: sensaciones del meñique y parte del anular
export const Nervio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.nervio, T.protegido], [1, 1.05])}>
        <Brazo nervio={aparece(t, T.nervio)} />
        <Tarjeta x={240} y={620} w={600} h={110} op={aparece(t, T.cubital - 0.3)}>
          <Texto x={540} y={690} size={46} color={NERVIO}>
            nervio cubital
          </Texto>
        </Tarjeta>
        <Texto x={880} y={1160} size={30} color={C.white} op={aparece(t, T.anular)}>
          meñique y anular
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Casi todo el brazo lo protege con músculos; en el codo va por un canal del hueso, bajo la piel
export const Canal: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.protegido, T.golpearlo], [1, 1.05])}>
        <g opacity={aparece(t, T.protegido) * (1 - aparece(t, T.codo2))}>
          <circle cx={540} cy={1040} r={260} fill={PIEL} />
          <circle cx={540} cy={1040} r={220} fill="#C8605A" />
          <circle cx={600} cy={1080} r={60} fill="#F2EEE0" />
          <circle cx={460} cy={980} r={22} fill={NERVIO} />
          <Texto x={540} y={1360} size={34} color={C.white}>
            brazo: músculos alrededor
          </Texto>
        </g>
        <g opacity={aparece(t, T.codo2)}>
          <circle cx={540} cy={1040} r={260} fill={PIEL} />
          <path d="M 340 1100 Q 540 860 740 1100 Q 740 1240 540 1260 Q 340 1240 340 1100 Z" fill="#F2EEE0" />
          <path d="M 500 900 Q 540 940 580 900" stroke="#C8B8A0" strokeWidth={10} fill="none" />
          <circle cx={540} cy={890} r={26} fill={NERVIO} filter="url(#brillo)" />
          <Texto x={540} y={1360} size={34} color={NERVIO} op={aparece(t, T.canal)}>
            codo: solo piel encima
          </Texto>
        </g>
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.protegido)}>
          ¿dónde está protegido?
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Al golpearlo, aplastas el nervio contra el hueso: dispara una señal que el cerebro cree que viene de la mano
export const Golpe: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sube = interpolate(t, [T.senal, T.cerebro + 0.3], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.golpearlo, T.nombre], [1, 1.05])}>
        <Brazo nervio={1} />
        <g opacity={aparece(t, T.cerebro - 0.3)} transform="translate(250 640)">
          <ellipse rx={110} ry={80} fill="#F2A0B8" />
          <path d="M -80 -10 Q -40 -50 0 -10 Q 40 -50 80 -10 M -70 30 Q -20 0 30 30" stroke="#C86A8A" strokeWidth={6} fill="none" />
        </g>
        <circle cx={420 - 170 * sube} cy={1170 - 480 * sube} r={20} fill="#FFFFFF" opacity={aparece(t, T.senal) * (1 - aparece(t, T.mano))} filter="url(#brillo)" />
        <g opacity={aparece(t, T.mano)}>
          <Texto x={620} y={680} size={36} color={C.white}>
            «¡viene de la mano!»
          </Texto>
        </g>
        <Texto x={540} y={1400} size={40} color={NERVIO} op={aparece(t, T.hormigueo)}>
          hormigueo en los dedos
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.aplastas} x={420} y={1180} r={200} color={NERVIO} />
      <Particulas t={t} d={T.hormigueo} x={960} y={1000} n={24} semilla="hg" velocidad={200} gravedad={0} vida={0.8} duracion={0.4} colores={[NERVIO, "#FFFFFF"]} />
    </>
  );
};

// F. En inglés le dicen funny bone: el hueso del brazo es el húmero, que suena a humor
export const Nombre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.nombre, T.eso], [1, 1.06])}>
        <Tarjeta x={190} y={700} w={700} h={130} op={aparece(t, T.funny - 0.3)}>
          <Texto x={540} y={760} size={50} color={C.yellow}>
            «funny bone»
          </Texto>
          <Texto x={540} y={805} size={28} color={C.white}>
            hueso gracioso
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.humero - 0.2)}>
          <path d="M 300 1000 Q 280 960 320 950 Q 360 960 350 1000 L 730 1140 Q 760 1130 770 1160 Q 760 1200 720 1180 L 340 1040 Z" fill="#F2EEE0" />
          <Texto x={540} y={1280} size={44} color="#F2EEE0">
            húmero
          </Texto>
        </g>
        <Texto x={540} y={1370} size={40} color={C.yellow} op={aparece(t, T.humor)}>
          ≈ humorous (gracioso)
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.humor} x={820} y={1340} tam={80} color={C.yellow} />
    </>
  );
};

// G. Cierre: por eso el codo da calambre (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
