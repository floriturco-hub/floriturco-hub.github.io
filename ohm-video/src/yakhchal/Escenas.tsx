import { interpolate, random } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/yakhchal/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Yakhchal persa (~400 a. C.): enfriamiento radiativo nocturno y domos de sarooj aislante.
export const T = {
  hielo: 0.29, // hielo
  persas: 3.42, // persas
  helado: 6.25, // helado
  verano: 6.62, // verano
  final: 7.64, // final
  noches: 10.84, // noches
  canales: 12.73, // canales
  sombra: 14.69, // sombra
  muro: 15.24, // muro
  cero: 18.25, // cero
  calor: 20.07, // calor
  cielo: 20.58, // cielo
  congelaba: 22.55, // congelaba
  guardaban2: 24.11, // guardaban
  yakhchal: 25.16, // yakhchal
  domo: 26.29, // domo
  metros: 28.58, // metros
  arena: 30.62, // arena
  cabra: 32.80, // cabra
  aislaba: 33.27, // aislaba
  pozo: 35.27, // pozo
  derretida: 36.29, // derretida
  asi: 37.16, // Así
  fin: 39.13, // FIN
};

const BARRO = "#C8925A";
const HIELO = "#D8F0FF";

const Domo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly corte?: number; readonly op?: number }> = ({ x, y, s = 1, corte = 0, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -300 0 Q -300 -420 0 -520 Q 300 -420 300 0 Z" fill={BARRO} />
    <g opacity={corte}>
      <path d="M -220 0 Q -220 -330 0 -410 Q 220 -330 220 0 Z" fill="#2A1A10" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={-150 + i * 100} y={-80} width={90} height={70} fill={HIELO} stroke="#9AC8E8" strokeWidth={3} />
      ))}
      <path d="M -120 0 L -60 140 L 60 140 L 120 0 Z" fill="#1A1008" />
    </g>
    <rect x={-60} y={-80} width={120} height={80} rx={10} fill="#5A3A20" opacity={1 - corte} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={1200} width={1200} height={320} fill="#E8B868" />
    <Domo x={540} y={1240} s={1.1} />
    <rect x={720} y={1150} width={100} height={80} fill={HIELO} stroke="#9AC8E8" strokeWidth={4} opacity={0.8 + 0.2 * Math.sin(t * 2)} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿hacer hielo en el desierto?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.persas], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={HIELO} />
    </>
  );
};

// B. Hace más de 2.000 años los persas fabricaban hielo y comían helado en verano + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.persas, T.noches], [1, 1.05])}>
      <rect x={-60} y={1200} width={1200} height={320} fill="#E8B868" />
      <circle cx={820} cy={760} r={80} fill={C.yellow} opacity={aparece(t, T.verano)} />
      <Cifra x={320} y={760} texto="+2.000" sub="años, Persia" op={aparece(t, T.persas - 0.2)} w={380} />
      <g opacity={aparece(t, T.helado)} transform="translate(540 1060)">
        <path d="M -140 0 L 140 0 L 100 120 L -100 120 Z" fill="#5A7AC8" />
        <circle cx={-50} cy={-30} r={60} fill="#F8E8F0" />
        <circle cx={40} cy={-40} r={64} fill="#F8D8A0" />
      </g>
      <BucleAbierto t={t} d={T.final} hasta={T.noches} texto="cómo lo guardaban sin derretirse: al final" />
    </Lienzo>
  );
};

// C. En noches despejadas de invierno, canales poco profundos con agua, a la sombra de un muro alto
export const Canales: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.noches, T.cero], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={700} fill="#0A0A24" />
      {new Array(30).fill(0).map((_, i) => (
        <circle key={i} cx={random(`e${i}`) * 1080} cy={580 + random(`ey${i}`) * 400} r={2 + random(`er${i}`) * 3} fill="#FFFFFF" opacity={aparece(t, T.noches) * (0.5 + 0.5 * Math.sin(t * 2 + i))} />
      ))}
      <rect x={-60} y={1260} width={1200} height={260} fill="#8A6A4A" />
      <rect x={760} y={760} width={120} height={500} fill={BARRO} opacity={aparece(t, T.muro - 0.2)} />
      <Texto x={820} y={730} size={28} color={C.white} op={aparece(t, T.muro)}>
        muro alto
      </Texto>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={100 + i * 210} y={1240} width={180} height={30} rx={8} fill="#3A8AE8" opacity={aparece(t, T.canales + i * 0.1)} />
      ))}
      <Texto x={380} y={1360} size={30} color="#BFE8FF" op={aparece(t, T.canales)}>
        canales poco profundos
      </Texto>
      <path d="M 760 1260 L 60 1260 L 60 1200 L 760 1000 Z" fill="#000000" opacity={0.35 * aparece(t, T.sombra)} />
    </Lienzo>
  );
};

// D. Con el aire apenas sobre 0 °C, el agua suelta su calor al cielo nocturno helado y se congela
export const Radia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const hielo = aparece(t, T.congelaba);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cero, T.guardaban2], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={700} fill="#0A0A24" />
        <rect x={-60} y={1260} width={1200} height={260} fill="#8A6A4A" />
        <Cifra x={820} y={760} texto="+2 °C" sub="el aire" op={aparece(t, T.cero - 0.2)} w={300} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={100 + i * 210} y={1240} width={180} height={30} rx={8} fill={hielo > 0.5 ? HIELO : "#3A8AE8"} />
            <Flecha x1={190 + i * 210} y1={1220} x2={190 + i * 210} y2={880} color={C.orange} grosor={6} op={aparece(t, T.calor) * (1 - 0.6 * hielo)} />
          </g>
        ))}
        <Texto x={380} y={820} size={30} color={C.orange} op={aparece(t, T.calor)}>
          calor hacia el cielo
        </Texto>
        <Texto x={380} y={760} size={28} color="#BFE8FF" op={aparece(t, T.cielo)}>
          el cielo nocturno está helado
        </Texto>
        <Texto x={540} y={1400} size={38} color={HIELO} op={hielo}>
          ¡se congela!
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.congelaba} x={400} y={1250} tam={80} color={HIELO} />
    </>
  );
};

// E. El yakhchal: domo de barro con paredes de hasta 2 m, de arena, arcilla, cal y pelo de cabra, que aislaba
export const Yakhchal: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.guardaban2, T.pozo], [1, 1.05])}>
        <rect x={-60} y={1240} width={1200} height={280} fill="#E8B868" />
        <Domo x={540} y={1240} s={1} corte={aparece(t, T.domo)} />
        <Tarjeta x={290} y={600} w={500} h={100} op={aparece(t, T.yakhchal - 0.1)}>
          <Texto x={540} y={665} size={48} color={BARRO}>
            yakhchal
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.metros)}>
          <line x1={240} y1={1100} x2={320} y2={1100} stroke={C.yellow} strokeWidth={6} />
          <Texto x={180} y={1060} size={30} color={C.yellow}>
            2 m
          </Texto>
        </g>
        <Texto x={540} y={1370} size={28} color="#3A2A10" op={aparece(t, T.arena)}>
          arena + arcilla + cal + pelo de cabra
        </Texto>
        <Texto x={540} y={1430} size={30} color="#3A2A10" op={aparece(t, T.aislaba)}>
          aislaba del calor
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.aislaba} x={540} y={1000} r={320} color={BARRO} />
    </>
  );
};

// F. Abajo, un pozo recogía el agua derretida
export const Pozo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.pozo, T.asi], [1, 1.06])}>
      <rect x={-60} y={1240} width={1200} height={280} fill="#E8B868" />
      <Domo x={540} y={1240} s={1} corte={1} />
      {[0, 1, 2].map((i) => {
        const u = (t * 0.9 + i / 3) % 1;
        return <circle key={i} cx={520 + i * 20} cy={1180 + u * 180} r={10} fill="#6AC8FF" opacity={aparece(t, T.derretida) * (1 - u * 0.5)} />;
      })}
      <rect x={480} y={1340} width={120} height={30} fill="#3A8AE8" opacity={aparece(t, T.derretida)} />
      <Texto x={540} y={700} size={34} color={C.white} op={aparece(t, T.pozo)}>
        un pozo abajo
      </Texto>
      <Texto x={540} y={1460} size={30} color="#1A3A6A" op={aparece(t, T.derretida)}>
        recogía el agua derretida
      </Texto>
    </Lienzo>
  );
};

// G. Cierre: así hacían hielo en el desierto (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
