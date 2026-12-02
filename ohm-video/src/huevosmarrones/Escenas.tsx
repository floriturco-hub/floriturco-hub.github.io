import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/huevosmarrones/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11).
export const T = {
  mejores: 1.16, // mejores
  pagan: 2.36, // pagan
  naturales: 4.30, // naturales
  final: 5.52, // final
  color: 8.28, // color
  raza: 10.20, // raza
  pigmento: 13.92, // pigmento
  dentro: 16.80, // dentro
  nutrientes: 18.84, // nutrientes
  iguales: 22.20, // iguales
  come: 24.24, // come
  cuestan: 25.76, // cuestan
  grandes: 28.16, // grandes
  oreja2: 30.12, // oreja
  razas: 31.16, // razas
  blanca: 32.34, // blanca
  roja: 34.72, // roja
  huevos3: 36.32, // huevos
  fin: 37.98, // FIN
};

const BLANCO = "#F4F1EA";
const MARRON = "#C8875A";

const Huevo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly color?: string; readonly abierto?: number }> = ({ x, y, s = 1, color = BLANCO, abierto = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {abierto > 0 ? (
      <g opacity={abierto}>
        <ellipse cx={0} cy={20} rx={120} ry={80} fill="#FFFFFF" />
        <circle cx={0} cy={10} r={45} fill="#F8B020" />
      </g>
    ) : null}
    <g opacity={1 - abierto}>
      <path d="M 0 -110 C 70 -110 90 0 90 30 C 90 90 50 120 0 120 C -50 120 -90 90 -90 30 C -90 0 -70 -110 0 -110 Z" fill={color} />
      <ellipse cx={-30} cy={-40} rx={18} ry={30} fill="#FFFFFF" opacity={0.4} />
    </g>
  </g>
);

const Gallina: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly cuerpo: string; readonly oreja: string; readonly t?: number }> = ({ x, y, s = 1, cuerpo, oreja, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={150} ry={110} fill={cuerpo} />
    <path d="M -140 -20 L -220 -90 L -190 10 Z" fill={cuerpo} />
    <g transform={`translate(110 ${-110 + 6 * Math.sin(t * 4)})`}>
      <circle r={62} fill={cuerpo} />
      <path d="M -30 -60 Q -20 -100 0 -66 Q 10 -104 30 -64 Q 46 -90 50 -50 Z" fill="#E03A3A" />
      <path d="M 56 -6 L 96 6 L 56 18 Z" fill="#F8B020" />
      <circle cx={24} cy={-14} r={8} fill="#1A1A1A" />
      <ellipse cx={-12} cy={22} rx={14} ry={18} fill={oreja} stroke="#00000033" strokeWidth={2} />
      <path d="M 48 24 Q 56 54 40 60 Q 30 40 40 24 Z" fill="#E03A3A" />
    </g>
    <path d="M -30 100 L -40 160 M 30 100 L 40 160" stroke="#F8B020" strokeWidth={10} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={200} y={1080} width={680} height={160} rx={24} fill="#B8A88A" />
    <Huevo x={390} y={1010 + 6 * Math.sin(t * 2)} s={1.3} color={BLANCO} />
    <Huevo x={690} y={1010 - 6 * Math.sin(t * 2)} s={1.3} color={MARRON} />
    <Texto x={540} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿los huevos marrones son mejores?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.pagan], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={MARRON} />
    </>
  );
};

// B. Muchos pagan más porque parecen más naturales + bucle abierto (la oreja de la gallina)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pagan, T.color], [1, 1.05])}>
        <Huevo x={360} y={1060} s={1.1} color={BLANCO} />
        <Huevo x={720} y={1060} s={1.1} color={MARRON} />
        <g opacity={aparece(t, T.pagan)}>
          <rect x={290} y={1240} width={140} height={70} rx={14} fill={C.card} stroke={C.white} strokeWidth={3} />
          <Texto x={360} y={1290} size={40} color={C.white}>
            $
          </Texto>
          <rect x={630} y={1240} width={180} height={70} rx={14} fill={C.card} stroke={C.yellow} strokeWidth={3} />
          <Texto x={720} y={1290} size={40} color={C.yellow}>
            $$$
          </Texto>
        </g>
        <Texto x={720} y={860} size={34} color="#8AC84A" op={aparece(t, T.naturales)}>
          ¿más natural?
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.color} texto="la pista de la oreja de la gallina: al final" />
      </Lienzo>
    </>
  );
};

// C. El color depende de la raza: pigmento en las últimas horas; por dentro, igual
export const Raza: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const pinta = interpolate(t, [T.pigmento - 0.2, T.pigmento + 1], [0, 1], clamp);
  const abre = interpolate(t, [T.dentro, T.dentro + 0.5], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.color, T.nutrientes], [1, 1.05])}>
        <Gallina x={300} y={900} s={0.8} cuerpo="#F2F2F2" oreja="#F8F8F8" t={t} />
        <Gallina x={780} y={900} s={0.8} cuerpo="#B8622A" oreja="#E03A3A" t={t + 1} />
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.raza)}>
          depende de la raza
        </Texto>
        <Huevo x={300} y={1240} s={0.9} color={BLANCO} abierto={abre} />
        <g>
          <Huevo x={780} y={1240} s={0.9} color={BLANCO} abierto={abre} />
          <g opacity={(1 - abre) * pinta}>
            <Huevo x={780} y={1240} s={0.9} color={MARRON} />
          </g>
        </g>
        <Texto x={780} y={1420} size={32} color={MARRON} op={aparece(t, T.pigmento) * (1 - abre)}>
          pigmento en la cáscara
        </Texto>
        <Texto x={540} y={1440} size={40} color={C.white} op={aparece(t, T.dentro)}>
          por dentro: igual
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Nutrientes y sabor prácticamente iguales: lo que cambia es lo que come la gallina
export const Iguales: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.nutrientes, T.cuestan], [1, 1.05])}>
        <Huevo x={300} y={900} s={1} abierto={1} />
        <Huevo x={780} y={900} s={1} abierto={1} />
        <Texto x={540} y={930} size={110} color={C.yellow} op={aparece(t, T.iguales)}>
          =
        </Texto>
        <Texto x={540} y={650} size={40} color={C.white} op={aparece(t, T.nutrientes)}>
          mismos nutrientes y sabor
        </Texto>
        <g opacity={aparece(t, T.come - 0.2)}>
          <Gallina x={430} y={1250} s={0.6} cuerpo="#E8E0D0" oreja="#F8F8F8" t={t} />
          {new Array(10).fill(0).map((_, i) => (
            <circle key={i} cx={620 + (i % 5) * 26} cy={1360 + Math.floor(i / 5) * 20} r={8} fill="#E8C060" />
          ))}
          <Texto x={540} y={1460} size={38} color={C.cyan}>
            lo que cambia: lo que come
          </Texto>
        </g>
      </Lienzo>
      <Onda t={t} d={T.iguales} x={540} y={900} r={260} color={C.yellow} />
    </>
  );
};

// E. ¿Por qué cuestan más? Esas gallinas son más grandes y comen más
export const Precio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const crece = interpolate(t, [T.grandes - 0.2, T.grandes + 0.6], [0.7, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cuestan, T.oreja2], [1, 1.05])}>
        <Gallina x={300} y={1000} s={0.7} cuerpo="#F2F2F2" oreja="#F8F8F8" t={t} />
        <Gallina x={760} y={1000 - 40 * (crece - 0.7)} s={crece} cuerpo="#B8622A" oreja="#E03A3A" t={t + 1} />
        <Texto x={540} y={660} size={48} color={C.yellow} op={aparece(t, T.cuestan)}>
          ¿por qué cuestan más?
        </Texto>
        <g opacity={aparece(t, T.grandes + 0.4)}>
          <rect x={660} y={1230} width={200} height={170} rx={16} fill="#C8A060" />
          <Texto x={760} y={1330} size={34} color="#3A2A10">
            + comida
          </Texto>
        </g>
        <Texto x={540} y={1460} size={36} color={C.white} op={aparece(t, T.grandes)}>
          más grandes, comen más
        </Texto>
      </Lienzo>
    </>
  );
};

// F. La oreja: en muchas razas, orejuela blanca = huevos blancos; orejuela roja = marrones
export const Oreja: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const pulso = 1 + 0.15 * Math.max(0, Math.sin(t * 6));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.oreja2, T.huevos3], [1, 1.06])}>
        <Gallina x={300} y={900} s={0.95} cuerpo="#E8E0D0" oreja="#FFFFFF" t={t} />
        <Gallina x={780} y={900} s={0.95} cuerpo="#E8E0D0" oreja="#E03A3A" t={t + 1} />
        <circle cx={300 + 104 * 0.95} cy={900 - 88 * 0.95} r={30 * pulso} fill="none" stroke={C.yellow} strokeWidth={5} opacity={aparece(t, T.blanca)} />
        <circle cx={780 + 104 * 0.95} cy={900 - 88 * 0.95} r={30 * pulso} fill="none" stroke={C.yellow} strokeWidth={5} opacity={aparece(t, T.roja)} />
        <g opacity={aparece(t, T.blanca)}>
          <Huevo x={300} y={1250} s={0.8} color={BLANCO} />
          <Texto x={300} y={1420} size={32} color={C.white}>
            orejuela blanca
          </Texto>
        </g>
        <g opacity={aparece(t, T.roja)}>
          <Huevo x={780} y={1250} s={0.8} color={MARRON} />
          <Texto x={780} y={1420} size={32} color="#F28A8A">
            orejuela roja
          </Texto>
        </g>
        <Texto x={540} y={650} size={40} color={C.yellow} op={aparece(t, T.razas)}>
          en muchas razas...
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.roja} x={900} y={820} tam={70} color={C.yellow} />
      <Particulas t={t} d={T.roja} x={780} y={1250} n={20} semilla="or" velocidad={240} gravedad={300} vida={0.8} duracion={0.2} colores={[MARRON, C.yellow]} />
    </>
  );
};

// G. Cierre: los huevos marrones no son mejores (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.huevos3, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
      <Texto x={540} y={1050} size={110} color={C.yellow} op={aparece(t, T.huevos3 + 0.8)}>
        =
      </Texto>
    </Lienzo>
  );
};
