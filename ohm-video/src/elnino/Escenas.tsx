import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/elnino/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). El Niño: nombre de pescadores peruanos (Navidad); alisios débiles, agua caliente vuelve a Sudamérica.
export const T = {
  uno: 2.04, // uno
  planeta: 4.33, // planeta
  final: 5.31, // final
  siglos: 7.56, // siglos
  pescadores: 8.29, // pescadores
  peru: 8.87, // Perú
  mar: 10.76, // mar
  peces: 12.00, // peces
  navidad: 14.33, // Navidad
  jesus: 16.73, // Jesús
  normalmente: 17.53, // Normalmente
  vientos: 18.40, // vientos
  asia: 21.05, // Asia
  fria: 23.13, // fría
  nutrientes: 23.93, // nutrientes
  debilitan: 25.75, // debilitan
  regresa: 27.20, // regresa
  cambia: 29.02, // cambia
  yc: 30.18, // ¿Y
  lluvias: 31.34, // lluvias
  sequias: 33.82, // sequías
  colombia: 35.13, // Colombia
  eso: 36.15, // eso
  fin: 37.60, // FIN
};

const MAR = "#1E5A9A";

// Pacífico de lado a lado: Asia a la izquierda, Sudamérica a la derecha; `caliente` 0 = oeste, 1 = este
const Pacifico: React.FC<{ readonly t: number; readonly caliente: number; readonly fria?: number }> = ({ t, caliente, fria = 0 }) => {
  const cx = 160 + 760 * caliente;
  return (
    <g>
      <rect x={-60} y={560} width={1200} height={960} fill={MAR} />
      <ellipse cx={cx} cy={1040} rx={340} ry={280} fill="#E2502A" opacity={0.75} />
      <ellipse cx={cx} cy={1040} rx={200} ry={160} fill="#FF8A3D" opacity={0.6 + 0.1 * Math.sin(t * 2)} />
      <ellipse cx={940} cy={1040} rx={180} ry={260} fill="#3AA0E8" opacity={fria} />
      <path d="M -60 700 L 60 760 L 40 1300 L -60 1360 Z" fill="#4A8A4A" />
      <path d="M 1140 680 L 1010 760 L 1050 1000 L 990 1300 L 1140 1400 Z" fill="#4A8A4A" />
      <Texto x={70} y={660} size={34} color={C.white}>
        Asia
      </Texto>
      <Texto x={960} y={640} size={34} color={C.white}>
        Sudamérica
      </Texto>
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Pacifico t={t} caliente={1} />
    <Texto x={540} y={1090} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué se llama El Niño?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.uno], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.5, 0.8], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.5} color="#FF8A3D" />
    </>
  );
};

// B. Uno de los fenómenos que más cambian el clima del planeta + bucle abierto (tu clima)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.uno, T.siglos], [1, 1.05])}>
      <g transform="translate(540 1000)">
        <circle cx={0} cy={0} r={300} fill={MAR} />
        <path d="M -200 -150 q 80 -40 140 20 q 40 80 -40 140 q -80 20 -100 -60 Z M 60 40 q 100 -30 150 40 q 0 120 -100 140 q -60 -60 -50 -180 Z" fill="#4A8A4A" />
        <ellipse cx={0} cy={60} rx={220} ry={60} fill="#FF8A3D" opacity={0.5 + 0.2 * Math.sin(t * 3)} />
      </g>
      <Texto x={540} y={1430} size={40} color={C.white} op={aparece(t, T.planeta)}>
        cambia el clima del planeta
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.siglos} texto="lo que le hace a tu clima: al final" />
    </Lienzo>
  );
};

// C. Pescadores de Perú: el mar se calentaba y los peces desaparecían; cerca de Navidad: el niño Jesús
export const Pescadores: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const calor = aparece(t, T.mar);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.siglos, T.normalmente], [1, 1.05])}>
        <rect x={-60} y={1000} width={1200} height={520} fill={MAR} />
        <rect x={-60} y={1000} width={1200} height={160} fill="#E2502A" opacity={calor * 0.75} />
        <Texto x={880} y={1110} size={32} color={C.white} op={calor}>
          mar caliente
        </Texto>
        <g transform={`translate(540 ${990 + 8 * Math.sin(t * 2)})`} opacity={aparece(t, T.pescadores)}>
          <path d="M -160 0 L 160 0 L 120 60 L -120 60 Z" fill="#8A5A3A" />
          <line x1={0} y1={0} x2={0} y2={-160} stroke="#5A3A2A" strokeWidth={8} />
          <path d="M 6 -150 L 120 -40 L 6 -40 Z" fill={C.white} />
        </g>
        {Array.from({ length: 6 }, (_, i) => (
          <path key={i} d="M 0 0 q 30 -20 60 0 q -30 20 -60 0 Z M 60 0 l 20 -14 l 0 28 Z" fill="#C8D8E8" opacity={1 - aparece(t, T.peces)} transform={`translate(${100 + i * 160 + 20 * Math.sin(t + i)} ${1200 + (i % 2) * 120})`} />
        ))}
        <Tarjeta x={340} y={600} w={400} h={100} op={aparece(t, T.peru)}>
          <Texto x={540} y={666} size={44} color={C.yellow}>
            Perú
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.navidad)}>
          <path d="M 860 640 L 880 690 L 935 690 L 890 720 L 905 770 L 860 740 L 815 770 L 830 720 L 785 690 L 840 690 Z" fill={C.yellow} filter="url(#brillo)" />
          <Texto x={540} y={790} size={40} color={C.white}>
            {t > T.jesus ? "El Niño = el niño Jesús" : "cerca de Navidad"}
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.navidad} x={860} y={705} tam={70} color={C.yellow} />
    </>
  );
};

// D. Normalmente los vientos del Pacífico empujan el agua caliente hacia Asia; frente a Sudamérica sube agua fría con nutrientes
export const Vientos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.normalmente, T.debilitan], [1, 1.05])}>
      <Pacifico t={t} caliente={interpolate(t, [T.vientos, T.asia + 0.5], [0.5, 0], clamp)} fria={aparece(t, T.fria)} />
      <g opacity={aparece(t, T.vientos)}>
        {[0, 1, 2].map((i) => (
          <Flecha key={i} x1={860} y1={780 + i * 60} x2={420} y2={780 + i * 60} color={C.white} op={0.8} />
        ))}
      </g>
      <g opacity={aparece(t, T.nutrientes)}>
        {Array.from({ length: 8 }, (_, i) => (
          <circle key={i} cx={880 + (i % 4) * 30} cy={1300 - ((t * 80 + i * 40) % 300)} r={8} fill="#3DFFA6" />
        ))}
      </g>
      <Texto x={940} y={1440} size={32} color={C.cyan} op={aparece(t, T.fria)}>
        agua fría
      </Texto>
    </Lienzo>
  );
};

// E. Cuando los vientos se debilitan, el agua caliente regresa hacia nuestras costas y lo cambia todo
export const Regresa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.debilitan, T.yc], [1, 1.05])}>
        <Pacifico t={t} caliente={interpolate(t, [T.regresa, T.cambia], [0, 1], clamp)} />
        <g opacity={1 - aparece(t, T.regresa)}>
          <Flecha x1={760} y1={780} x2={600} y2={780} color={C.white} op={0.4} />
        </g>
        <g opacity={aparece(t, T.regresa)}>
          <Flecha x1={300} y1={1340} x2={820} y2={1340} color="#FF8A3D" grosor={14} />
        </g>
        <Tarjeta x={190} y={600} w={700} h={100} op={aparece(t, T.cambia)}>
          <Texto x={540} y={666} size={42} color="#FF8A3D">
            ¡llega El Niño!
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.cambia} x={900} y={1040} r={340} color="#FF8A3D" />
    </>
  );
};

// F. ¿Y tu clima? Lluvias e inundaciones en Perú y Ecuador; sequías y más calor en Colombia
export const Clima: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yc, T.eso], [1, 1.06])}>
        <g opacity={aparece(t, T.lluvias)}>
          <ellipse cx={300} cy={820} rx={200} ry={70} fill="#7A8A9A" />
          {Array.from({ length: 14 }, (_, i) => {
            const y = 880 + ((t * 500 + i * 70) % 300);
            return <line key={i} x1={150 + i * 22} y1={y} x2={140 + i * 22} y2={y + 34} stroke="#4A9AE0" strokeWidth={5} />;
          })}
          <Texto x={300} y={1260} size={36} color={C.cyan}>
            Perú y Ecuador
          </Texto>
          <Texto x={300} y={1310} size={30} color={C.white}>
            lluvias e inundaciones
          </Texto>
        </g>
        <g opacity={aparece(t, T.sequias)}>
          <circle cx={780} cy={840} r={90} fill={C.yellow} filter="url(#brillo)" />
          <path d="M 640 1140 L 920 1140 M 680 1100 l 30 40 l -20 30 M 800 1110 l -20 30 l 30 20" stroke="#8A6A3A" strokeWidth={8} fill="none" />
          <Texto x={780} y={1260} size={36} color={C.yellow} op={aparece(t, T.colombia)}>
            Colombia
          </Texto>
          <Texto x={780} y={1310} size={30} color={C.white}>
            sequías y más calor
          </Texto>
        </g>
        <Texto x={540} y={650} size={46} color={C.yellow} op={aparece(t, T.yc)}>
          ¿y tu clima?
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.colombia} x={780} y={1000} n={20} color={C.yellow} semilla="nino" />
    </>
  );
};

// G. Cierre: por eso se llama El Niño (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
