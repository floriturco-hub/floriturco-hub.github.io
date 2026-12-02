import { interpolate, random } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/monarca/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Danaus plexippus: brújula solar compensada por reloj circadiano en las antenas (Merlin et al., 2009).
export const T = {
  mapa: 1.24, // mapa
  otono: 2.40, // otoño
  millones: 3.13, // millones
  canada: 5.31, // Canadá
  bosques: 7.20, // bosques
  final: 9.38, // final
  cuatro: 13.38, // cuatro
  noviembre: 15.64, // noviembre
  muertos: 17.02, // Muertos
  oyamel: 18.47, // oyamel
  michoacan: 19.16, // Michoacán
  sol: 22.11, // sol
  mueve: 23.56, // mueve
  reloj: 26.04, // reloj
  antenas: 27.42, // antenas
  sur: 29.67, // sur
  antes2: 31.78, // antes
  generacion: 32.69, // generación
  nunca: 33.67, // nunca
  bisnietas: 35.49, // bisnietas
  asi: 37.16, // Así
  fin: 39.49, // FIN
};

const NAR = "#F08A20";

const Mariposa: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly op?: number; readonly antenas?: number }> = ({ x, y, s = 1, t, op = 1, antenas = 0 }) => {
  const a = 0.6 + 0.4 * Math.abs(Math.sin(t * 6));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      <g transform={`scale(${a} 1)`}>
        <path d="M 0 0 Q -120 -120 -150 -20 Q -120 30 0 10 Z" fill={NAR} stroke="#1A1A1A" strokeWidth={8} />
        <path d="M 0 10 Q -100 40 -90 110 Q -40 100 0 30 Z" fill={NAR} stroke="#1A1A1A" strokeWidth={8} />
        <path d="M 0 0 Q 120 -120 150 -20 Q 120 30 0 10 Z" fill={NAR} stroke="#1A1A1A" strokeWidth={8} />
        <path d="M 0 10 Q 100 40 90 110 Q 40 100 0 30 Z" fill={NAR} stroke="#1A1A1A" strokeWidth={8} />
      </g>
      <ellipse cx={0} cy={20} rx={10} ry={50} fill="#1A1A1A" />
      <path d="M 0 -26 Q -20 -70 -40 -80 M 0 -26 Q 20 -70 40 -80" stroke={antenas > 0.5 ? C.yellow : "#1A1A1A"} strokeWidth={5} fill="none" />
    </g>
  );
};

const Mapa: React.FC<{ readonly op?: number }> = ({ op = 1 }) => (
  <g opacity={op}>
    <path d="M 160 640 L 900 640 L 940 820 L 820 980 L 700 1060 L 640 1200 L 560 1300 L 500 1260 L 440 1120 L 300 1000 L 200 860 Z" fill="#3A6A4A" />
    <line x1={170} y1={820} x2={920} y2={820} stroke="#2A4A3A" strokeWidth={4} strokeDasharray="10 8" />
    <line x1={300} y1={1000} x2={760} y2={1000} stroke="#2A4A3A" strokeWidth={4} strokeDasharray="10 8" />
    <Texto x={560} y={740} size={28} color="#C8E8C8">
      Canadá
    </Texto>
    <Texto x={560} y={920} size={28} color="#C8E8C8">
      EE. UU.
    </Texto>
    <Texto x={560} y={1130} size={28} color="#C8E8C8">
      México
    </Texto>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Mapa op={0.4} />
    <Mariposa x={540 + 30 * Math.sin(t)} y={980} s={1.6} t={t} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo llegan a México sin mapa?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.otono], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={NAR} />
    </>
  );
};

// B. Cada otoño, millones viajan de Canadá y EE. UU. a los bosques del centro de México + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.canada, T.final], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.otono, T.cuatro], [1, 1.05])}>
      <Mapa />
      {new Array(14).fill(0).map((_, i) => {
        const u = (k + random(`u${i}`) * 0.3) % 1;
        return <Mariposa key={i} x={300 + random(`x${i}`) * 500 + (560 - 300 - random(`x${i}`) * 500) * u} y={700 + 520 * u} s={0.18} t={t + i} op={aparece(t, T.millones)} />;
      })}
      <circle cx={570} cy={1220} r={40} fill="none" stroke={C.yellow} strokeWidth={6} opacity={aparece(t, T.bosques)} />
      <BucleAbierto t={t} d={T.final} hasta={T.cuatro} texto="por qué ninguna ha hecho el viaje antes: al final" />
    </Lienzo>
  );
};

// C. Hasta 4.000 km; llegan a inicios de noviembre, cerca del Día de Muertos, a bosques de oyamel
export const Viaje: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cuatro, T.sol], [1, 1.05])}>
        <Cifra x={540} y={720} texto="4.000 km" op={aparece(t, T.cuatro - 0.2)} w={440} />
        <g opacity={aparece(t, T.noviembre)} transform="translate(300 960)">
          <rect x={-110} y={-90} width={220} height={180} rx={14} fill="#F4F0E8" />
          <rect x={-110} y={-90} width={220} height={50} rx={14} fill={C.red} />
          <Texto x={0} y={50} size={40} color="#1A1A1A">
            NOV
          </Texto>
        </g>
        <g opacity={aparece(t, T.muertos)} transform="translate(780 960)">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle key={i} cx={Math.cos((i / 6) * 6.28) * 40} cy={Math.sin((i / 6) * 6.28) * 40} r={34} fill={NAR} />
          ))}
          <circle cx={0} cy={0} r={30} fill="#F0B030" />
          <Texto x={0} y={120} size={26} color={NAR}>
            Día de Muertos
          </Texto>
        </g>
        <g opacity={aparece(t, T.oyamel)}>
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${240 + i * 200} 1300)`}>
              <path d="M 0 -140 L 60 0 L -60 0 Z" fill="#2A5A3A" />
              <rect x={-10} y={0} width={20} height={40} fill="#5A3A20" />
              {[0, 1, 2].map((k) => (
                <circle key={k} cx={-30 + k * 30} cy={-50 + (k % 2) * 30} r={10} fill={NAR} />
              ))}
            </g>
          ))}
        </g>
        <Texto x={540} y={1440} size={30} color={C.white} op={aparece(t, T.michoacan)}>
          Michoacán y Estado de México
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.oyamel} x={540} y={1240} tam={70} color={NAR} />
    </>
  );
};

// D. Se guían con el sol, que se mueve: lo combinan con un reloj en las antenas y mantienen el rumbo al sur
export const Sol: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const a = interpolate(t, [T.mueve, T.reloj + 0.5], [0.15, 0.85], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sol, T.antes2], [1, 1.05])}>
        <path d="M 160 980 A 380 300 0 0 1 920 980" stroke={C.yellow} strokeWidth={4} strokeDasharray="12 10" fill="none" opacity={aparece(t, T.mueve)} />
        <circle cx={540 - 380 * Math.cos(a * Math.PI)} cy={980 - 300 * Math.sin(a * Math.PI)} r={50} fill={C.yellow} opacity={aparece(t, T.sol - 0.1)} />
        <Mariposa x={540} y={1100} s={0.9} t={t} antenas={aparece(t, T.antenas)} />
        <Reloj x={830} y={1180} r={70} frac={(t * 0.3) % 1} op={aparece(t, T.reloj)} />
        <Texto x={830} y={1290} size={26} color={C.yellow} op={aparece(t, T.antenas)}>
          reloj en las antenas
        </Texto>
        <Flecha x1={300} y1={1200} x2={300} y2={1380} color={C.cyan} op={aparece(t, T.sur)} />
        <Texto x={300} y={1440} size={30} color={C.cyan} op={aparece(t, T.sur)}>
          rumbo al sur
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.antenas} x={540} y={1000} r={140} color={C.yellow} />
    </>
  );
};

// E. La generación que viaja nunca estuvo en México: son las bisnietas de las que se fueron
export const Generacion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const gens = ["se fue", "hija", "nieta", "bisnieta"];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.antes2, T.asi], [1, 1.06])}>
        <Texto x={540} y={680} size={34} color={C.white} op={aparece(t, T.nunca)}>
          nunca estuvo en México
        </Texto>
        {gens.map((g, i) => (
          <g key={g} opacity={aparece(t, T.generacion + i * 0.3)}>
            <Mariposa x={200 + i * 230} y={1000} s={0.4} t={t + i} />
            <Texto x={200 + i * 230} y={1110} size={28} color={i === 3 ? C.yellow : C.white}>
              {g}
            </Texto>
            {i < 3 ? <Flecha x1={260 + i * 230} y1={1000} x2={370 + i * 230} y2={1000} color={C.grey} grosor={5} brillo={false} /> : null}
          </g>
        ))}
        <Tarjeta x={190} y={1220} w={700} h={110} op={aparece(t, T.bisnietas)}>
          <Texto x={540} y={1290} size={38} color={C.yellow}>
            ¡vuelan las bisnietas!
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.bisnietas} x={890} y={1000} tam={70} color={C.yellow} />
    </>
  );
};

// F. Cierre: así llegan a México sin mapa (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
