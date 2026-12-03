import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/piramidesarena/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Arena mojada delante del trineo: puentes capilares, la mitad de fuerza (Fall et al., 2014);
// pintura de la tumba de Djehutihotep.
export const T = {
  egipcios: 2.40, // egipcios
  toneladas: 4.44, // toneladas
  ruedas: 6.25, // ruedas
  final: 7.34, // final
  trineos: 10.76, // trineos
  hunde: 13.93, // hunde
  fisicos: 16.51, // físicos
  mojas: 17.96, // mojas
  puentes: 20.95, // puentes
  mitad: 26.04, // mitad
  demasiada: 27.78, // demasiada
  yp: 30.25, // ¿Y
  tumba: 31.64, // tumba
  echando: 35.16, // echando
  asi: 36.51, // Así
  fin: 38.40, // FIN
};

const CIELO = "#F0C88A";
const ARENA = "#E0B870";
const MOJADA = "#A8844A";
const PIEDRA = "#C8B898";

// Trineo con bloque, arrastrado desde la derecha; `hund` lo hunde y amontona arena
const Trineo: React.FC<{ readonly x: number; readonly y: number; readonly hund?: number; readonly estatua?: boolean }> = ({ x, y, hund = 0, estatua = false }) => (
  <g transform={`translate(${x} ${y + 20 * hund})`}>
    {estatua ? (
      <g>
        <rect x={-60} y={-320} width={120} height={300} rx={20} fill={PIEDRA} />
        <circle cx={0} cy={-350} r={50} fill={PIEDRA} />
      </g>
    ) : (
      <rect x={-130} y={-200} width={260} height={180} fill={PIEDRA} stroke="#A89878" strokeWidth={4} />
    )}
    <path d="M -170 -20 L 170 -20 Q 210 -20 220 -50" fill="none" stroke="#7A5428" strokeWidth={18} />
    <path d={`M 160 ${-10 - 30 * hund} q 50 ${-30 * hund} 90 0 Z`} fill={ARENA} opacity={hund} />
    <line x1={220} y1={-40} x2={520} y2={-80} stroke="#A07A40" strokeWidth={5} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    <path d="M 640 1000 L 900 700 L 1140 1000 Z" fill="#D8A860" />
    <rect x={-60} y={1000} width={1200} height={520} fill={ARENA} />
    <Trineo x={380 + 4 * Math.sin(t * 2)} y={1220} />
    <Texto x={380} y={860} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo movían piedras por la arena?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.egipcios], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={ARENA} />
    </>
  );
};

// B. Bloques de varias toneladas por el desierto, sin ruedas + bucle abierto (la pintura con el secreto)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.egipcios, T.trineos], [1, 1.05])}>
      <Inicio t={t} q={0} />
      <g opacity={aparece(t, T.toneladas)}>
        <Cifra x={540} y={700} texto="toneladas" color={C.white} />
      </g>
      <g opacity={aparece(t, T.ruedas)}>
        <circle cx={860} cy={1360} r={60} fill="none" stroke="#7A5428" strokeWidth={12} />
        <Cruz x={860} y={1360} s={70} />
      </g>
      <BucleAbierto t={t} d={T.final} hasta={T.trineos} texto="la pintura que guardaba el secreto: al final" />
    </Lienzo>
  );
};

// C. Sobre trineos; en arena seca el trineo se hunde y empuja un montón de arena
export const Seca: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.trineos, T.fisicos], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <rect x={-60} y={1000} width={1200} height={520} fill={ARENA} />
        <Trineo x={interpolate(t, [T.trineos, T.hunde], [300, 420], clamp)} y={1220} hund={interpolate(t, [T.hunde, T.hunde + 1], [0, 1], clamp)} />
        <Texto x={540} y={680} size={42} color={C.white} op={aparece(t, T.trineos)}>
          arena seca
        </Texto>
        <Texto x={540} y={1440} size={40} color="#7A3A1A" op={aparece(t, T.hunde)}>
          se hunde y empuja arena
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.hunde} x={640} y={1200} n={18} color={ARENA} semilla="seca" />
    </>
  );
};

// D. Si mojas la arena delante: el agua forma puentes entre granos y la arena se vuelve firme; la mitad de fuerza
export const Mojada: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.fisicos, T.demasiada], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1A1410" />
        <Texto x={540} y={650} size={40} color={C.white} op={aparece(t, T.fisicos)}>
          en el laboratorio
        </Texto>
        <g opacity={aparece(t, T.puentes)}>
          {Array.from({ length: 12 }, (_, i) => {
            const cx = 300 + (i % 4) * 160;
            const cy = 860 + Math.floor(i / 4) * 150;
            return (
              <g key={i}>
                <circle cx={cx} cy={cy} r={64} fill="#D8B070" />
                {i % 4 !== 3 && <rect x={cx + 50} y={cy - 14} width={60} height={28} rx={14} fill="#5AA0E0" opacity={0.85} />}
              </g>
            );
          })}
          <Texto x={540} y={1300} size={36} color="#7AC0FF">
            puentes de agua
          </Texto>
        </g>
        <g opacity={aparece(t, T.mojas) * (1 - aparece(t, T.puentes))}>
          <rect x={200} y={900} width={680} height={260} fill={MOJADA} />
          <Texto x={540} y={1050} size={40} color={C.white}>
            arena mojada
          </Texto>
        </g>
        <Tarjeta x={190} y={1360} w={700} h={110} op={aparece(t, T.mitad)}>
          <Texto x={540} y={1430} size={44} color={C.yellow}>
            ½ de la fuerza
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.mitad} x={540} y={1400} tam={80} color={C.yellow} />
    </>
  );
};

// E. Con demasiada agua se vuelve barro y no sirve
export const Barro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.demasiada, T.yp], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
      <rect x={-60} y={1000} width={1200} height={520} fill="#6A4A2A" />
      <Trineo x={420} y={1240} hund={1} />
      <g opacity={aparece(t, T.demasiada)}>
        <Texto x={540} y={680} size={42} color={C.white}>
          demasiada agua: barro
        </Texto>
        <Cruz x={880} y={1380} s={60} />
      </g>
    </Lienzo>
  );
};

// F. ¿Y la pintura? En una tumba egipcia: estatua enorme en un trineo y un hombre echando agua delante
export const Pintura: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.asi], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#E8D4A8" />
        <rect x={100} y={760} width={880} height={620} fill="#E0C890" stroke="#A8844A" strokeWidth={10} />
        <Texto x={540} y={650} size={44} color="#7A3A1A" op={aparece(t, T.yp)}>
          ¿y la pintura?
        </Texto>
        <g opacity={aparece(t, T.tumba)}>
          <Trineo x={400} y={1300} estatua />
        </g>
        <g opacity={aparece(t, T.echando)} transform="translate(700 1300)">
          <circle cx={0} cy={-230} r={26} fill="#8A4A2A" />
          <rect x={-14} y={-200} width={28} height={140} fill="#8A4A2A" />
          <path d="M -30 -160 L -80 -140 L -70 -110 Z" fill="#B8743A" />
          <path d="M -80 -125 Q -110 -60 -100 0" fill="none" stroke="#5AA0E0" strokeWidth={8} />
        </g>
      </Lienzo>
      <Onda t={t} d={T.echando} x={600} y={1290} r={160} color="#5AA0E0" />
    </>
  );
};

// G. Cierre: así movían piedras por la arena (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
