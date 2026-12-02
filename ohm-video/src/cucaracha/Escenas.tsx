import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Cruz, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cucaracha/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Pruebas de radiación con cucarachas, escarabajos de la harina y avispas bracónidas.
export const T = {
  nuclear: 1.12, // nuclear
  guerra: 3.38, // guerra
  cucarachas: 5.10, // cucarachas
  final: 6.22, // final
  explosion: 9.96, // explosión
  onda: 11.44, // onda
  destruyen: 12.02, // destruyen
  lejos: 14.90, // lejos
  radiacion: 16.16, // radiación
  ventaja: 17.90, // ventaja
  celulas: 20.38, // células
  dividiendo: 21.20, // dividiendo
  pocas: 23.32, // pocas
  aguantan: 24.36, // Aguantan
  diez: 25.10, // 10
  persona: 26.74, // persona
  insecto2: 29.08, // insecto
  prueba: 30.84, // prueba
  escarabajos: 31.84, // escarabajos
  avispas: 34.26, // avispas
  cientos: 35.40, // cientos
  solo: 37.12, // Solo
  fin: 39.26, // FIN
};

const MARRON = "#7A3A1A";

const Cucaracha: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t?: number; readonly r?: number }> = ({ x, y, s = 1, t = 0, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {[-1, 1].map((lado) =>
      [0, 1, 2].map((i) => (
        <path key={`${lado}${i}`} d={`M ${lado * 30} ${-30 + i * 40} L ${lado * 90} ${-50 + i * 50 + 8 * Math.sin(t * 12 + i)} L ${lado * 110} ${-20 + i * 60}`} stroke="#4A2410" strokeWidth={7} fill="none" />
      )),
    )}
    <ellipse cx={0} cy={20} rx={46} ry={80} fill={MARRON} />
    <path d="M 0 -50 L 0 100" stroke="#5A2810" strokeWidth={4} />
    <ellipse cx={0} cy={-70} rx={30} ry={22} fill="#5A2810" />
    <path d={`M -10 -86 Q -60 -160 -90 ${-150 + 10 * Math.sin(t * 5)} M 10 -86 Q 60 -160 90 ${-150 - 10 * Math.sin(t * 5)}`} stroke="#4A2410" strokeWidth={4} fill="none" />
  </g>
);

const Hongo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <rect x={-50} y={-100} width={100} height={320} rx={40} fill="#C87A4A" />
    <ellipse cx={0} cy={-150} rx={220} ry={130} fill="#E8A060" />
    <ellipse cx={0} cy={-170} rx={160} ry={90} fill="#F8C878" />
    <ellipse cx={0} cy={210} rx={260} ry={50} fill="#C87A4A" />
  </g>
);

const Radiacion: React.FC<{ readonly x: number; readonly y: number; readonly r?: number; readonly op?: number }> = ({ x, y, r = 80, op = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={op}>
    <circle r={r} fill={C.yellow} />
    {[0, 120, 240].map((a) => (
      <path key={a} d={`M 0 0 L ${r * 0.85 * Math.cos(((a - 30) * Math.PI) / 180)} ${r * 0.85 * Math.sin(((a - 30) * Math.PI) / 180)} A ${r * 0.85} ${r * 0.85} 0 0 1 ${r * 0.85 * Math.cos(((a + 30) * Math.PI) / 180)} ${r * 0.85 * Math.sin(((a + 30) * Math.PI) / 180)} Z`} fill="#1A1A1A" />
    ))}
    <circle r={r * 0.2} fill={C.yellow} />
    <circle r={r * 0.13} fill="#1A1A1A" />
  </g>
);

const Barra: React.FC<{ readonly x: number; readonly v: number; readonly color: string; readonly texto: string; readonly cifra: string }> = ({ x, v, color, texto, cifra }) => (
  <g>
    <rect x={x - 70} y={1340 - v} width={140} height={v} rx={12} fill={color} />
    <Texto x={x} y={1320 - v} size={38} color={color}>
      {cifra}
    </Texto>
    <Texto x={x} y={1400} size={28} color={C.white}>
      {texto}
    </Texto>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Hongo x={540} y={1000} s={1.1} op={0.6} />
    <Cucaracha x={540} y={1300} s={1.2} t={t} />
    <Texto x={860} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿sobrevive a una bomba nuclear?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.guerra], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.orange} />
    </>
  );
};

// B. «Tras una guerra nuclear solo quedarían las cucarachas» + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.guerra, T.explosion], [1, 1.05])}>
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M ${140 + i * 180} 1300 L ${140 + i * 180} ${1000 + random(`ed${i}`) * 120} L ${190 + i * 180} ${960 + random(`ef${i}`) * 140} L ${240 + i * 180} ${1040 + random(`eg${i}`) * 100} L ${240 + i * 180} 1300 Z`} fill="#3A3448" />
        ))}
        <rect x={-60} y={1300} width={1200} height={220} fill="#2A2438" />
        {[0, 1, 2].map((i) => (
          <Cucaracha key={i} x={300 + i * 240} y={1380} s={0.5} t={t + i} r={90} />
        ))}
        <Texto x={540} y={760} size={40} color={C.white} op={aparece(t, T.cucarachas)}>
          «solo quedarían las cucarachas»
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.explosion} texto="el insecto que resiste más: al final" />
      </Lienzo>
    </>
  );
};

// C. Cerca de la explosión, el calor y la onda de choque destruyen todo
export const Cerca: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const s = sacudida(t, T.onda, 18, 0.5);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.explosion, T.lejos], [1, 1.05])} dx={s.dx} dy={s.dy}>
        <circle cx={540} cy={1040} r={120 + 200 * aparece(t, T.explosion)} fill="#F8E080" opacity={0.8} filter="url(#brillo)" />
        <circle cx={540} cy={1040} r={60 + 100 * aparece(t, T.explosion)} fill="#FFFFFF" />
        <Cucaracha x={820} y={1330} s={0.6} t={t} />
        <Cruz x={820} y={1330} s={70} op={aparece(t, T.destruyen)} />
        <Texto x={540} y={680} size={40} color={C.orange} op={aparece(t, T.onda)}>
          calor y onda de choque
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.onda} x={540} y={1040} r={500} color={C.orange} dur={1} />
      <Particulas t={t} d={T.onda} x={540} y={1040} n={40} semilla="ex" velocidad={600} gravedad={0} vida={0.9} duracion={0.2} colores={[C.orange, C.yellow, "#FFFFFF"]} />
    </>
  );
};

// D. Más lejos, el peligro es la radiación: ahí sí tienen ventaja
export const Lejos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.lejos, T.celulas], [1, 1.05])}>
        <Hongo x={220} y={1030} s={0.55} />
        <line x1={380} y1={1250} x2={760} y2={1250} stroke={C.white} strokeWidth={4} strokeDasharray="16 12" />
        <Radiacion x={570} y={900} r={90} op={aparece(t, T.radiacion)} />
        <Cucaracha x={850} y={1220} s={0.8} t={t} />
        <Visto x={850} y={1040} s={50} op={aparece(t, T.ventaja)} />
        <Texto x={540} y={680} size={40} color={C.yellow} op={aparece(t, T.radiacion)}>
          más lejos: la radiación
        </Texto>
        <Texto x={540} y={1440} size={40} color="#3DDC84" op={aparece(t, T.ventaja)}>
          ahí sí tienen ventaja
        </Texto>
      </Lienzo>
    </>
  );
};

// E. La radiación daña sobre todo a las células que se dividen; las de la cucaracha se dividen poco
export const Celulas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const div = 0.5 + 0.5 * Math.sin(t * 2);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.celulas, T.aguantan], [1, 1.05])}>
        <g opacity={aparece(t, T.celulas)}>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${260 + i * 100} 1000)`}>
              <circle cx={-30 * div} cy={0} r={46} fill={C.red} opacity={0.8} />
              <circle cx={30 * div} cy={0} r={46} fill={C.red} opacity={0.8} />
            </g>
          ))}
          <Texto x={360} y={1120} size={30} color={C.red} op={aparece(t, T.dividiendo)}>
            dividiéndose: dañadas
          </Texto>
        </g>
        <g opacity={aparece(t, T.pocas - 0.3)}>
          <Cucaracha x={800} y={880} s={0.6} t={t} />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={710 + i * 90} cy={1050} r={44} fill="#3DDC84" opacity={0.85} />
          ))}
          <Texto x={800} y={1150} size={30} color="#3DDC84">
            se dividen poco
          </Texto>
        </g>
        {new Array(6).fill(0).map((_, i) => {
          const u = (t * 0.7 + i / 6) % 1;
          return <line key={i} x1={100 + i * 160} y1={600 + u * 900} x2={130 + i * 160} y2={650 + u * 900} stroke={C.yellow} strokeWidth={6} opacity={0.5 * aparece(t, T.celulas)} />;
        })}
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.celulas)}>
          la radiación daña células
        </Texto>
      </Lienzo>
    </>
  );
};

// F. Aguantan unas diez veces la dosis que mata a una persona, pero no mucho más
export const Dosis: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.diez - 0.3, T.diez + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.aguantan, T.insecto2], [1, 1.05])}>
        <g opacity={aparece(t, T.persona - 0.3)}>
          <Barra x={340} v={60} color={C.cyan} texto="persona" cifra="1×" />
        </g>
        <Barra x={740} v={60 + 540 * k} color={C.orange} texto="cucaracha" cifra="10×" />
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.aguantan)}>
          dosis de radiación que aguantan
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.diez + 0.4} x={740} y={760} tam={80} color={C.orange} />
    </>
  );
};

// G. Los escarabajos de la harina aguantaron más; algunas avispas, cientos de veces más que tú
export const Insectos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sube = interpolate(t, [T.avispas, T.cientos + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.insecto2, T.solo], [1, 1.06])}>
        <Barra x={220} v={60} color={C.cyan} texto="persona" cifra="1×" />
        <Barra x={430} v={300} color={C.orange} texto="cucaracha" cifra="10×" />
        <g opacity={aparece(t, T.escarabajos - 0.2)}>
          <Barra x={640} v={420} color={C.purpleLight} texto="escarabajo" cifra="más" />
        </g>
        <g opacity={aparece(t, T.avispas - 0.2)}>
          <rect x={790} y={1340 - 760 * sube} width={140} height={760 * sube} rx={12} fill="#3DDC84" />
          <Texto x={860} y={1400} size={28} color={C.white}>
            avispa
          </Texto>
        </g>
        <Texto x={540} y={660} size={44} color="#3DDC84" op={aparece(t, T.cientos)}>
          ¡cientos de veces más!
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.cientos + 0.6} x={860} y={620} n={24} semilla="av" velocidad={280} gravedad={300} vida={0.8} duracion={0.2} colores={["#3DDC84", C.yellow]} />
    </>
  );
};

// H. Cierre: solo de lejos sobrevive a una bomba nuclear (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.solo, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
