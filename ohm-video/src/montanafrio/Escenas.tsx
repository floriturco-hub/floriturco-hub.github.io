import { interpolate } from "remotion";
import { Destello, Onda, Particulas, Rayos } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/montanafrio/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Gradiente térmico: el sol calienta el suelo; enfriamiento adiabático; ~6,5 °C por km.
export const T = {
  montana: 2.47, // montaña
  sol: 3.71, // sol
  nieve: 7.27, // nieve
  final: 8.84, // final
  primero: 11.64, // Primero
  aire: 13.71, // aire
  suelo: 16.66, // suelo
  segundo: 19.78, // Segundo
  sube: 21.02, // sube
  presion: 22.14, // presión
  expande: 23.20, // expande
  enfria: 24.95, // enfría
  aerosol: 26.69, // aerosol
  abajo: 30.25, // abajo
  yc: 31.05, // ¿Y
  seis: 34.40, // seis
  kilometro: 35.93, // kilómetro
  asi: 37.27, // Así
  fin: 39.42, // FIN
};

const CIELO = "#5A9AD8";

const Montana: React.FC<{ readonly nieve?: number }> = ({ nieve = 1 }) => (
  <g>
    <path d="M -60 1520 L 540 700 L 1140 1520 Z" fill="#6A5A5A" />
    <path d="M 380 920 L 540 700 L 700 920 L 640 880 L 580 940 L 520 880 L 460 950 Z" fill={C.white} opacity={nieve} />
    <path d="M -60 1520 L 200 1300 L 400 1520 Z" fill="#4A7A3A" />
    <path d="M 700 1520 L 950 1250 L 1140 1450 L 1140 1520 Z" fill="#4A7A3A" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    <circle cx={900} cy={680} r={70} fill={C.yellow} filter="url(#brillo)" />
    <Montana />
    <Texto x={540} y={1200} size={140} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué arriba hace más frío?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.montana], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.5, 0.8], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.5} color={C.cyan} />
    </>
  );
};

// B. Al subir te acercas al sol, pero hace más frío; cimas con nieve todo el año + bucle abierto (grados por km)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sube = interpolate(t, [T.montana, T.nieve], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.montana, T.primero], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
      <circle cx={900} cy={680} r={70} fill={C.yellow} filter="url(#brillo)" />
      <Montana nieve={aparece(t, T.nieve)} />
      <g transform={`translate(${200 + 300 * sube} ${1330 - 560 * sube})`}>
        <circle cx={0} cy={-50} r={18} fill="#F0C8A0" />
        <rect x={-14} y={-32} width={28} height={50} rx={10} fill="#E25A3A" />
      </g>
      <Texto x={820} y={800} size={34} color={C.yellow} op={aparece(t, T.sol)}>
        más cerca del sol...
      </Texto>
      <Texto x={820} y={850} size={34} color={C.cyan} op={aparece(t, T.sol + 0.6)}>
        ¡y más frío!
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.primero} texto="cuántos grados se pierden por kilómetro: al final" />
    </Lienzo>
  );
};

// C. Primero: el sol casi no calienta el aire; la luz lo atraviesa, calienta el suelo y el suelo al aire de encima
export const Suelo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.primero, T.segundo], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <rect x={-60} y={1330} width={1200} height={190} fill="#7A5A3A" />
        <rect x={-60} y={1330} width={1200} height={190} fill="#FF6A3A" opacity={aparece(t, T.suelo) * 0.45} />
        <Rayos x={200} y={700} t={t} n={10} largo={60} color={C.yellow} id="solmont" />
        <circle cx={200} cy={700} r={60} fill={C.yellow} filter="url(#brillo)" />
        <g opacity={aparece(t, T.aire)}>
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1={260 + i * 40} y1={740 + i * 20} x2={560 + i * 150} y2={1320} stroke={C.yellow} strokeWidth={6} strokeDasharray="20 14" strokeDashoffset={-t * 80} />
          ))}
        </g>
        <g opacity={aparece(t, T.suelo + 0.8)}>
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M ${200 + i * 170} 1320 q 15 -40 0 -80 q -15 -40 0 -80`} stroke="#FF8A5A" strokeWidth={8} fill="none" opacity={0.5 + 0.4 * Math.sin(t * 3 + i)} />
          ))}
        </g>
        <Tarjeta x={190} y={600} w={700} h={100} op={aparece(t, T.primero)}>
          <Texto x={540} y={666} size={40} color={C.yellow}>
            el sol calienta el suelo, no el aire
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.suelo} x={700} y={1330} tam={90} color="#FF8A5A" />
    </>
  );
};

// D. Segundo: el aire que sube tiene menos presión, se expande y se enfría, como el gas de un aerosol
export const Expande: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.sube, T.enfria + 0.5], [0, 1], clamp);
  const r = 70 + 90 * interpolate(t, [T.expande - 0.3, T.expande + 0.8], [0, 1], clamp);
  const aero = aparece(t, T.aerosol);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.segundo, T.yc], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <g opacity={1 - aero}>
          <circle cx={540} cy={1350 - 520 * k} r={r} fill={k > 0.7 ? "#6AC8F0" : "#FF8A5A"} opacity={0.75} />
          <g opacity={aparece(t, T.presion)}>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const a = (i / 6) * Math.PI * 2;
              const cy = 1350 - 520 * k;
              return <Flecha key={i} x1={540 + (r + 90) * Math.cos(a)} y1={cy + (r + 90) * Math.sin(a)} x2={540 + (r + 20) * Math.cos(a)} y2={cy + (r + 20) * Math.sin(a)} color={C.white} op={0.6 * (1 - k * 0.6)} />;
            })}
          </g>
          <Texto x={540} y={650} size={40} color={C.white} op={aparece(t, T.sube)}>
            el aire sube y se expande
          </Texto>
          <Texto x={850} y={900} size={40} color={C.cyan} op={aparece(t, T.enfria)}>
            ¡se enfría!
          </Texto>
        </g>
        <g opacity={aero} transform="translate(400 1100)">
          <rect x={-60} y={-40} width={120} height={300} rx={20} fill="#D84A4A" />
          <rect x={-20} y={-80} width={40} height={40} fill="#8A8A9A" />
          {Array.from({ length: 10 }, (_, i) => (
            <circle key={i} cx={40 + ((t * 300 + i * 40) % 400)} cy={-60 - 30 * Math.sin(i)} r={8 + i} fill="#C8F0FF" opacity={0.6} />
          ))}
          <Texto x={300} y={140} size={36} color={C.cyan}>
            frío al salir
          </Texto>
        </g>
        <Texto x={540} y={1460} size={36} color={C.white} op={aparece(t, T.abajo)}>
          arriba, siempre más frío que abajo
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.enfria} x={540} y={830} r={240} color="#6AC8F0" />
    </>
  );
};

// E. ¿Y cuántos grados? En promedio, ~6,5 °C menos por cada kilómetro que subes
export const Grados: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const km = interpolate(t, [T.seis, T.asi], [0, 3], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yc, T.asi], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <Montana />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} opacity={km >= i ? 1 : 0.25}>
            <line x1={60} y1={1480 - i * 230} x2={1020} y2={1480 - i * 230} stroke={C.white} strokeWidth={3} strokeDasharray="12 12" />
            <Tarjeta x={760} y={1440 - i * 230} w={260} h={70}>
              <Texto x={890} y={1488 - i * 230} size={34} color={i ? C.cyan : "#FF8A5A"}>
                {`${i} km: ${(20 - 6.5 * i).toFixed(1)} °C`}
              </Texto>
            </Tarjeta>
          </g>
        ))}
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.yc)}>
          ¿cuántos grados?
        </Texto>
        <g opacity={aparece(t, T.kilometro)}>
          <Cifra x={300} y={800} texto="−6,5 °C" sub="por kilómetro" color={C.yellow} />
        </g>
      </Lienzo>
      <Particulas t={t} d={T.kilometro} x={300} y={780} n={18} color={C.cyan} semilla="km" />
    </>
  );
};

// F. Cierre: así que arriba hace más frío (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
