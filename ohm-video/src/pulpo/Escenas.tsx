import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz, Flecha, Medidor } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pulpo/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Dos corazones branquiales y uno sistémico; hemocianina (cobre); el sistémico se detiene al nadar.
export const T = {
  corazones: 0.66, // corazones
  pulpo: 1.78, // pulpo
  azul: 3.93, // azul
  final: 4.73, // final
  branquias: 9.49, // branquias
  oxigeno: 12.54, // oxígeno
  tercero: 13.89, // tercero
  cuerpo: 15.49, // cuerpo
  azul2: 16.44, // azul
  hemoglobina: 18.11, // hemoglobina
  hierro: 19.24, // hierro
  cobre: 22.47, // cobre
  fria: 25.67, // fría
  menos: 28.00, // menos
  extra: 30.58, // extra
  caminar2: 31.56, // caminar
  nada: 32.73, // nada
  detiene: 34.76, // detiene
  agota: 36.07, // agota
  arrastrarse: 37.38, // arrastrarse
  eso: 38.66, // eso
  fin: 40.22, // FIN
};

const PULPO = "#E8706A";
const AZUL = "#3A6AE8";

const Corazon: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly late?: number; readonly color?: string; readonly op?: number }> = ({ x, y, s = 1, late = 1, color = C.red, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + 0.08 * late)})`} opacity={op}>
    <path d="M 0 20 C 0 0 -36 -36 -60 -18 C -90 4 -72 40 0 72 C 72 40 90 4 60 -18 C 36 -36 0 0 0 20 Z" fill={color} />
  </g>
);

const Pulpo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly corazones?: number; readonly op?: number; readonly nadando?: number }> = ({ x, y, s = 1, t, corazones = 0, op = 1, nadando = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    {new Array(8).fill(0).map((_, i) => {
      const a = -0.3 + (i / 7) * (Math.PI + 0.6) * (1 - nadando * 0.6) + nadando * 1.3;
      const ox = Math.cos(a) * 60;
      return <path key={i} d={`M ${ox} 60 Q ${ox * 2.4 + 20 * Math.sin(t * 3 + i)} ${150 + nadando * 60} ${ox * 3 + 30 * Math.sin(t * 2 + i)} ${240 + nadando * 120}`} stroke={PULPO} strokeWidth={26} fill="none" strokeLinecap="round" />;
    })}
    <ellipse cx={0} cy={-40} rx={130} ry={150} fill={PULPO} />
    <circle cx={-45} cy={20} r={18} fill="#FFFFFF" />
    <circle cx={45} cy={20} r={18} fill="#FFFFFF" />
    <circle cx={-45} cy={24} r={9} fill="#1A1A1A" />
    <circle cx={45} cy={24} r={9} fill="#1A1A1A" />
    <g opacity={corazones}>
      <Corazon x={-55} y={-90} s={0.4} late={Math.max(0, Math.sin(t * 6))} color={AZUL} />
      <Corazon x={55} y={-90} s={0.4} late={Math.max(0, Math.sin(t * 6))} color={AZUL} />
      <Corazon x={0} y={-40} s={0.5} late={Math.max(0, Math.sin(t * 6 + 1))} color={AZUL} />
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill="#0A2A4A" />
    <Pulpo x={540} y={950} s={1.4} t={t} corazones={1} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿para qué tres corazones?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.pulpo], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={AZUL} />
    </>
  );
};

// B. El pulpo tiene tres corazones y la sangre azul + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.pulpo, T.branquias], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#0A2A4A" />
      <Pulpo x={540} y={950} s={1.2} t={t} corazones={aparece(t, T.pulpo + 0.3)} />
      <Texto x={540} y={1440} size={36} color="#6A9AFF" op={aparece(t, T.azul)}>
        3 corazones y sangre azul
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.branquias} texto="por qué prefiere caminar: al final" />
    </Lienzo>
  );
};

// C. Dos corazones junto a las branquias para tomar oxígeno; el tercero bombea al resto del cuerpo
export const Corazones: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const late = Math.max(0, Math.sin(t * 6));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.branquias, T.azul2], [1, 1.05])}>
        <g opacity={aparece(t, T.branquias)}>
          {[260, 820].map((x) => (
            <g key={x}>
              {[0, 1, 2, 3].map((i) => (
                <path key={i} d={`M ${x - 60} ${740 + i * 30} q 60 -20 120 0`} stroke="#E89AA0" strokeWidth={10} fill="none" />
              ))}
              <Corazon x={x} y={960} s={0.8} late={late} color={AZUL} />
            </g>
          ))}
          <Texto x={540} y={760} size={30} color="#E89AA0">
            branquias
          </Texto>
        </g>
        <Texto x={540} y={880} size={30} color={C.cyan} op={aparece(t, T.oxigeno)}>
          toman oxígeno del agua
        </Texto>
        <Corazon x={540} y={1180} s={1.1} late={late} color={AZUL} op={aparece(t, T.tercero)} />
        <Flecha x1={600} y1={1230} x2={860} y2={1360} color={AZUL} op={aparece(t, T.cuerpo)} />
        <Flecha x1={480} y1={1230} x2={220} y2={1360} color={AZUL} op={aparece(t, T.cuerpo)} />
        <Texto x={540} y={1440} size={32} color={C.white} op={aparece(t, T.cuerpo)}>
          el tercero: al resto del cuerpo
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Nuestra sangre: hemoglobina con hierro (roja); la del pulpo: una molécula con cobre (azul)
export const Sangre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.azul2, T.fria], [1, 1.05])}>
        <Tarjeta x={100} y={680} w={400} h={460} op={aparece(t, T.hemoglobina - 0.1)}>
          <circle cx={300} cy={850} r={90} fill={C.red} />
          <Texto x={300} y={866} size={48} color="#FFFFFF" op={aparece(t, T.hierro)}>
            Fe
          </Texto>
          <Texto x={300} y={1010} size={30} color={C.white}>
            tú: hemoglobina
          </Texto>
          <Texto x={300} y={1070} size={28} color={C.red} op={aparece(t, T.hierro)}>
            hierro: roja
          </Texto>
        </Tarjeta>
        <Tarjeta x={580} y={680} w={400} h={460} op={aparece(t, T.cobre - 0.1)}>
          <circle cx={780} cy={850} r={90} fill={AZUL} />
          <Texto x={780} y={866} size={48} color="#FFFFFF">
            Cu
          </Texto>
          <Texto x={780} y={1010} size={30} color={C.white}>
            pulpo
          </Texto>
          <Texto x={780} y={1070} size={28} color="#6A9AFF">
            cobre: azul
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.cobre} x={780} y={850} tam={80} color={AZUL} />
    </>
  );
};

// E. Funciona en agua fría y con poco oxígeno, pero transporta menos: necesita corazones extra
export const Frio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.fria, T.caminar2], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={500} fill="#0A2A5A" opacity={aparece(t, T.fria)} />
      <Texto x={540} y={780} size={36} color="#BFE8FF" op={aparece(t, T.fria)}>
        agua fría, poco oxígeno: bien
      </Texto>
      <Medidor x={230} y={1000} w={620} valor={0.9 * aparece(t, T.menos)} color={C.red} etiqueta="tu sangre: oxígeno" />
      <Medidor x={230} y={1140} w={620} valor={0.5 * aparece(t, T.menos)} color={AZUL} etiqueta="pulpo: oxígeno" />
      <g opacity={aparece(t, T.extra)}>
        {[0, 1, 2].map((i) => (
          <Corazon key={i} x={380 + i * 160} y={1320} s={0.6} late={Math.max(0, Math.sin(t * 6 + i))} color={AZUL} />
        ))}
      </g>
    </Lienzo>
  );
};

// F. Al nadar, el corazón del cuerpo se detiene: nadar lo agota y prefiere arrastrarse
export const Nadar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const nad = aparece(t, T.nada) * (1 - aparece(t, T.arrastrarse));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.caminar2, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#0A2A4A" />
        <rect x={-60} y={1400} width={1200} height={120} fill="#C8A878" />
        <Pulpo x={540 + 200 * nad} y={1000 - 140 * nad + 140 * aparece(t, T.arrastrarse)} s={0.8} t={t} nadando={nad} />
        <g opacity={aparece(t, T.detiene)}>
          <Corazon x={860} y={760} s={0.8} late={0} color="#5A5A6A" />
          <Cruz x={860} y={790} s={50} />
        </g>
        <Texto x={540} y={680} size={34} color={C.white} op={aparece(t, T.agota)}>
          nadar lo agota
        </Texto>
        <Texto x={540} y={1360} size={34} color={C.yellow} op={aparece(t, T.arrastrarse)}>
          prefiere arrastrarse
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.detiene} x={860} y={790} r={120} color={C.red} />
    </>
  );
};

// G. Cierre: para eso tiene tres corazones (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
