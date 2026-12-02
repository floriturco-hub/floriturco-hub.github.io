import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cruz, Flecha, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/mosquitos/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). World Mosquito Program en Medellín y Bello (Colombia).
export const T = {
  mosquitos: 0.92, // mosquitos
  enfermedades: 2.08, // enfermedades
  animal: 5.38, // animal
  final: 6.22, // final
  medellin: 7.42, // Medellín
  eliminar: 8.28, // Eliminar
  peces: 10.62, // peces
  murcielagos: 11.78, // murciélagos
  plantas: 13.54, // plantas
  pocas: 15.60, // pocas
  pican: 16.44, // pican
  medellin2: 17.92, // Medellín
  bello: 18.56, // Bello
  matarlos: 20.24, // matarlos
  soltaron: 20.90, // soltaron
  bacteria: 22.78, // bacteria
  wolbachia: 23.64, // Wolbachia
  impide: 25.14, // impide
  dengue: 26.46, // dengue
  crias: 30.04, // crías
  entonces: 30.88, // entonces
  bajaron: 32.86, // bajaron
  acabar: 34.44, // Acabar
  mejor: 35.92, // Mejor
  fin: 37.34, // FIN
};

const VERDE = "#3DDC84";

const Mosquito: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly brillo?: number; readonly color?: string }> = ({ x, y, s = 1, t, brillo = 0, color = "#3A3440" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {brillo > 0 ? <circle r={70} fill={VERDE} opacity={0.25 * brillo} filter="url(#brillo)" /> : null}
    <ellipse cx={-20} cy={-30} rx={44} ry={16} fill="#DFF4FF" opacity={0.6 + 0.3 * Math.sin(t * 40)} transform="rotate(-30 -20 -30)" />
    <ellipse cx={20} cy={-30} rx={44} ry={16} fill="#DFF4FF" opacity={0.6 + 0.3 * Math.cos(t * 40)} transform="rotate(30 20 -30)" />
    {[-1, 0, 1].map((k) => (
      <g key={k}>
        <path d={`M ${k * 10} 0 l ${-50 + k * 10} 50 l -10 40`} stroke={color} strokeWidth={4} fill="none" />
        <path d={`M ${k * 10} 0 l ${50 + k * 10} 50 l 10 40`} stroke={color} strokeWidth={4} fill="none" />
      </g>
    ))}
    <ellipse cx={0} cy={0} rx={60} ry={14} fill={brillo > 0.5 ? "#2A6A4A" : color} />
    <circle cx={-66} cy={-4} r={16} fill={color} />
    <line x1={-80} y1={0} x2={-130} y2={20} stroke={color} strokeWidth={4} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Mosquito x={540 + 30 * Math.sin(t * 2)} y={1000 + 20 * Math.cos(t * 3)} s={2.4} t={t} />
    <Texto x={860} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿y si acabamos con los mosquitos?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.enfermedades], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Matan a más personas que cualquier otro animal + bucle abierto (lo que hicieron en Medellín)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.enfermedades, T.eliminar], [1, 1.05])}>
        <Mosquito x={540} y={980} s={1.8} t={t} />
        <Tarjeta x={190} y={1180} w={700} h={130} op={aparece(t, T.animal - 0.3)}>
          <Texto x={540} y={1262} size={48} color={C.red}>
            el animal más mortal
          </Texto>
        </Tarjeta>
        <Texto x={540} y={1400} size={34} color={C.white} op={aparece(t, T.enfermedades)}>
          por las enfermedades que transmite
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.eliminar} texto="lo que hicieron en Medellín: al final" />
      </Lienzo>
    </>
  );
};

// C. Eliminar todas las especies afectaría a peces, aves y murciélagos, y a plantas que polinizan
export const Ecosistema: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const nodos: [number, number, string, number][] = [[260, 820, "peces", T.peces], [540, 760, "aves", T.peces + 0.4], [820, 820, "murciélagos", T.murcielagos], [540, 1340, "plantas", T.plantas]];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.eliminar, T.pocas], [1, 1.05])}>
        <Mosquito x={540} y={1060} s={1.2} t={t} />
        {nodos.map(([x, y, n, d]) => (
          <g key={n} opacity={aparece(t, d)}>
            <line x1={540} y1={1060} x2={x} y2={y} stroke={C.cyan} strokeWidth={4} strokeDasharray="10 8" />
            <circle cx={x} cy={y} r={70} fill={C.card} stroke={C.cyan} strokeWidth={4} />
            <Texto x={x} y={y + 12} size={30} color={C.white}>
              {n}
            </Texto>
          </g>
        ))}
        <Texto x={540} y={620} size={40} color={C.white} op={aparece(t, T.eliminar)}>
          ¿eliminarlos a todos?
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Solo unas pocas especies pican a las personas
export const Pocas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pocas, T.medellin2], [1, 1.05])}>
        {new Array(15).fill(0).map((_, i) => {
          const pica = i === 3 || i === 11;
          return (
            <g key={i} opacity={pica || t < T.pican ? 1 : 0.3}>
              <Mosquito x={190 + (i % 5) * 175} y={820 + Math.floor(i / 5) * 200} s={0.55} t={t + i} color={pica && t > T.pican ? C.red : "#5A5468"} />
            </g>
          );
        })}
        <Texto x={540} y={620} size={40} color={C.white} op={aparece(t, T.pocas)}>
          hay miles de especies...
        </Texto>
        <Texto x={540} y={1460} size={40} color={C.red} op={aparece(t, T.pican)}>
          ...y muy pocas pican a personas
        </Texto>
      </Lienzo>
    </>
  );
};

// E. En Medellín y Bello soltaron millones de mosquitos con la bacteria Wolbachia
export const Medellin: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.medellin2, T.impide], [1, 1.05])}>
        <path d="M 360 760 Q 420 700 520 720 Q 620 700 680 780 Q 760 860 720 980 Q 760 1080 680 1180 Q 600 1260 520 1230 Q 420 1260 380 1160 Q 300 1060 340 940 Q 300 840 360 760 Z" fill="#2A5A3A" opacity={0.8} />
        <g opacity={aparece(t, T.medellin2)}>
          <circle cx={470} cy={920} r={16} fill={C.yellow} />
          <Texto x={470} y={890} size={34} color={C.yellow}>
            Medellín
          </Texto>
        </g>
        <g opacity={aparece(t, T.bello)}>
          <circle cx={520} cy={870} r={12} fill={C.yellow} />
          <Texto x={630} y={860} size={30} color={C.yellow}>
            Bello
          </Texto>
        </g>
        <Cruz x={830} y={700} s={50} op={aparece(t, T.matarlos)} />
        <Texto x={830} y={790} size={30} color={C.white} op={aparece(t, T.matarlos)}>
          matarlos
        </Texto>
        <Particulas t={t} d={T.soltaron} x={490} y={900} n={70} semilla="wol" velocidad={380} gravedad={-20} vida={2} duracion={2} tam={6} colores={[VERDE, "#BFF8D8"]} />
        <Tarjeta x={190} y={1300} w={700} h={110} op={aparece(t, T.wolbachia - 0.2)}>
          <Texto x={540} y={1372} size={48} color={VERDE}>
            Wolbachia
          </Texto>
        </Tarjeta>
      </Lienzo>
    </>
  );
};

// F. La bacteria impide que el dengue se multiplique; los mosquitos la pasan a sus crías
export const Wolbachia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.impide, T.entonces], [1, 1.05])}>
        <Mosquito x={540} y={900} s={2.2} t={t} brillo={1} />
        <g opacity={aparece(t, T.dengue - 0.3)}>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${440 + i * 100} ${900 + 10 * Math.sin(t * 3 + i)})`}>
              <circle r={22} fill={C.red} />
              {new Array(8).fill(0).map((_, k) => (
                <line key={k} x1={Math.cos(k * 0.785) * 22} y1={Math.sin(k * 0.785) * 22} x2={Math.cos(k * 0.785) * 32} y2={Math.sin(k * 0.785) * 32} stroke={C.red} strokeWidth={4} />
              ))}
            </g>
          ))}
          <Cruz x={540} y={900} s={100} op={aparece(t, T.dengue + 0.3)} />
          <Texto x={540} y={640} size={40} color={C.white}>
            el dengue no se multiplica
          </Texto>
        </g>
        <g opacity={aparece(t, T.crias)}>
          {[0, 1, 2, 3].map((i) => (
            <Mosquito key={i} x={240 + i * 200} y={1300} s={0.6} t={t + i} brillo={1} />
          ))}
          <Texto x={540} y={1440} size={36} color={VERDE}>
            y se la pasan a sus crías
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// G. Desde entonces, los casos de dengue en la zona bajaron muchísimo
export const Resultado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.bajaron - 0.3, T.bajaron + 1], [0, 1], clamp);
  const barras = [0.9, 1, 0.85, 0.95, 0.3, 0.12, 0.08];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.entonces, T.acabar], [1, 1.05])}>
        <Texto x={540} y={620} size={40} color={C.white} op={aparece(t, T.entonces)}>
          casos de dengue
        </Texto>
        {barras.map((b, i) => {
          const h = (i < 4 ? b : b + (1 - b) * (1 - k)) * 520;
          return <rect key={i} x={150 + i * 115} y={1340 - h} width={80} height={h} rx={12} fill={i < 4 ? C.red : VERDE} opacity={aparece(t, T.entonces + i * 0.08)} />;
        })}
        <line x1={130} y1={1340} x2={950} y2={1340} stroke={C.grey} strokeWidth={4} />
        <Flecha x1={620} y1={760} x2={880} y2={1180} color={VERDE} op={aparece(t, T.bajaron)} />
        <Texto x={540} y={1420} size={40} color={VERDE} op={aparece(t, T.bajaron)}>
          bajaron muchísimo
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.bajaron + 0.6} x={880} y={1180} tam={90} color={VERDE} />
    </>
  );
};

// H. Cierre: ¿acabar con los mosquitos? Mejor volverlos inofensivos (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.acabar, T.fin + 0.5], [1, 1.12])}>
        <Inicio t={t} q={0} />
        <Texto x={540} y={1340} size={44} color={VERDE} op={aparece(t, T.mejor)}>
          mejor: volverlos inofensivos
        </Texto>
        <Visto x={540} y={1440} s={40} op={aparece(t, T.mejor + 0.4)} />
      </Lienzo>
      <Onda t={t} d={T.mejor} x={540} y={1000} r={300} color={VERDE} />
    </>
  );
};

