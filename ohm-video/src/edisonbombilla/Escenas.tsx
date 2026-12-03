import { interpolate } from "remotion";
import { Destello, Onda, Particulas, Rayo } from "../components/Efectos";
import { BucleAbierto, Emoji, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/edisonbombilla/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Joseph Swan mostró su lámpara de filamento de carbono en Newcastle (feb 1879); Edison patentó
// la suya en 1880 y usó bambú carbonizado (>1200 h). Pearl Street (1882). En 1883 se fusionaron en Inglaterra: «Ediswan».
export const T = {
  ensenaron: 2.00, // enseñaron
  final: 5.53, // final
  otros: 8.14, // Otros
  quemaba: 11.02, // quemaba
  swan: 13.53, // Swan
  meses: 15.56, // meses
  practica: 19.05, // práctica
  bambu: 21.16, // bambú
  horas: 23.34, // horas
  sistema: 25.45, // sistema
  casas: 29.16, // casas
  yp: 29.96, // ¿Y
  demandaron: 32.00, // demandaron
  uniendo: 33.09, // uniendo
  eso: 35.05, // eso
  fin: 37.24, // FIN
};

const FONDO = "#1E1E2A";

// Bombilla; `luz` 0..1 encendida; `roto` filamento quemado
const Bombilla: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly luz?: number; readonly roto?: boolean; readonly t?: number }> = ({ x, y, s = 1, luz = 0, roto = false, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {luz > 0 && <circle cx={0} cy={-40} r={180} fill="#FFE070" opacity={0.25 * luz * (0.9 + 0.1 * Math.sin(t * 9))} />}
    <path d="M -90 -60 A 100 100 0 1 1 90 -60 Q 60 0 50 50 L -50 50 Q -60 0 -90 -60 Z" fill={luz > 0 ? `rgba(255,236,150,${0.4 + 0.5 * luz})` : "rgba(200,220,240,0.35)"} stroke="#D8E0E8" strokeWidth={5} />
    <path d={roto ? "M -30 30 L -25 -40 Q -10 -70 -5 -55 M 10 -60 Q 25 -70 25 -40 L 30 30" : "M -30 30 L -25 -40 Q 0 -90 25 -40 L 30 30"} stroke={luz > 0 ? "#FFF8D0" : "#5A4A3A"} strokeWidth={6} fill="none" />
    <rect x={-50} y={50} width={100} height={60} fill="#A0A0A8" />
    {[0, 1, 2].map((i) => (
      <line key={i} x1={-50} y1={62 + i * 18} x2={50} y2={62 + i * 18} stroke="#6A6A70" strokeWidth={4} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Bombilla x={460} y={1080} s={1.6} luz={1} t={t} />
    <Texto x={860} y={780} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿Edison inventó la bombilla?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.ensenaron], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Te enseñaron que Edison inventó la bombilla + bucle abierto (cómo terminó la pelea con su rival)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.ensenaron, T.otros], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Persona x={360} y={1180} s={1.4} color="#3A3A5A" op={aparece(t, T.ensenaron)} />
      <Texto x={360} y={1380} size={40} color={C.white} op={aparece(t, T.ensenaron + 0.6)}>
        Edison
      </Texto>
      <Bombilla x={720} y={1040} s={1.1} luz={aparece(t, T.ensenaron + 2)} t={t} />
      <BucleAbierto t={t} d={T.final} hasta={T.otros} texto="cómo acabó su pelea con su rival: al final" />
    </Lienzo>
  );
};

// C. Otros ya tenían bombillas, pero el hilo se quemaba en minutos; en Inglaterra, Joseph Swan mostró una meses antes
export const Rivales: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.otros, T.practica], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.swan - 1 ? (
          [0, 1, 2].map((i) => {
            const roto = t >= T.quemaba + i * 0.3;
            return <Bombilla key={i} x={240 + i * 300} y={1080} s={0.9} luz={roto ? 0 : aparece(t, T.otros + i * 0.3)} roto={roto} t={t} />;
          })
        ) : (
          <g>
            <Persona x={320} y={1180} s={1.3} color="#5A3A3A" />
            <Texto x={320} y={1380} size={40} color={C.orange}>
              Joseph Swan
            </Texto>
            <Bombilla x={720} y={1040} s={1.1} luz={aparece(t, T.swan)} t={t} />
            <Emoji x={880} y={820} s={80}>
              🇬🇧
            </Emoji>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.otros)}>
          {t < T.quemaba ? "otros ya tenían bombillas" : t < T.swan - 1 ? "pero se quemaban en minutos" : t < T.meses ? "en Inglaterra, Joseph Swan" : "meses antes que Edison"}
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.quemaba} x={240} y={1040} color={C.orange} />
      <Destello t={t} d={T.swan} x={720} y={1000} tam={130} color={C.yellow} />
    </>
  );
};

// D. Edison logró una bombilla práctica y barata (bambú carbonizado, >1000 h) y, sobre todo, el sistema: centrales, cables y medidores
export const Sistema: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const horas = Math.round(interpolate(t, [T.bambu + 0.6, T.horas + 0.6], [0, 1000], clamp));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.practica, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.sistema ? (
          <g>
            <Bombilla x={420} y={1080} s={1.2} luz={1} t={t} />
            <Emoji x={800} y={900} s={110} op={aparece(t, T.bambu)}>
              🎋
            </Emoji>
            <Texto x={800} y={1180} size={60} color={C.yellow} op={aparece(t, T.bambu + 0.6)}>
              {`${horas} h`}
            </Texto>
          </g>
        ) : (
          <g>
            <Emoji x={150} y={1080} s={130}>
              🏭
            </Emoji>
            {[0, 1, 2].map((i) => (
              <g key={i} opacity={aparece(t, T.sistema + 0.8 + i * 0.4)}>
                <line x1={220} y1={1060} x2={520 + i * 180} y2={960 + i * 110} stroke={C.grey} strokeWidth={5} />
                <Emoji x={560 + i * 180} y={940 + i * 110} s={100}>
                  🏠
                </Emoji>
                <circle cx={600 + i * 180} cy={900 + i * 110} r={14} fill={C.yellow} opacity={aparece(t, T.casas - 0.6 + i * 0.2)} />
              </g>
            ))}
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.practica)}>
          {t < T.bambu ? "una bombilla práctica y barata" : t < T.sistema ? "bambú carbonizado: +1000 horas" : t < T.casas ? "y todo el sistema eléctrico" : "luz en las casas"}
        </Texto>
      </Lienzo>
      {t >= T.sistema + 0.8 && <Rayo t={t} d={T.sistema + 0.8} x1={220} y1={1060} x2={560} y2={940} semilla="red" color={C.yellow} />}
      <Onda t={t} d={T.casas} x={740} y={1060} r={260} color={C.yellow} />
    </>
  );
};

// E. ¿Y la pelea? Swan y Edison se demandaron y acabaron uniendo sus empresas en Inglaterra
export const Pelea: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const junta = interpolate(t, [T.uniendo, T.uniendo + 1], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Persona x={interpolate(junta, [0, 1], [240, 420])} y={1160} s={1.2} color="#3A3A5A" />
        <Persona x={interpolate(junta, [0, 1], [840, 660])} y={1160} s={1.2} color="#5A3A3A" />
        {t >= T.demandaron && t < T.uniendo && (
          <Emoji x={540} y={1000} s={120}>
            ⚖️
          </Emoji>
        )}
        {t >= T.uniendo + 0.8 && (
          <Emoji x={540} y={940} s={110}>
            🤝
          </Emoji>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.demandaron ? "¿y la pelea?" : t < T.uniendo ? "se demandaron" : "y unieron sus empresas"}
        </Texto>
        <Tarjeta x={290} y={1390} w={500} h={100} op={aparece(t, T.uniendo + 0.8)}>
          <Texto x={540} y={1456} size={46} color={C.yellow}>
            «Ediswan» 💡
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.uniendo + 0.8} x={540} y={940} tam={130} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso Edison no inventó la bombilla (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
