import React from "react";
import {
  AbsoluteFill,
  Audio,
  Composition,
  Img,
  interpolate,
  OffthreadVideo,
  spring,
  staticFile,
  Still,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { C, clamp, mono } from "../theme";

// Recopilaciones largas 16:9 (1920x1080) armadas con los Shorts del repo.
// Paneles: una imagen por capítulo (el Short vertical se superpone luego con ffmpeg en x=656, 608x1080).
// Intro y cierre: narración de ElevenLabs (voz Pablo, eleven_v4) + música de los Shorts.
// Ver recopilaciones/armar.py.

export const RW = 1920;
export const RH = 1080;
export const VID_X = 656;
export const VID_W = 608;

export type RecPanelesProps = {
  readonly tema: string;
  readonly capitulos: string[];
};

export type RecIntroProps = {
  readonly tema: string;
  readonly subtitulo: string;
  readonly audio: string;
  readonly dur: number;
  readonly clips: string[];
};

export type RecMiniaturaProps = {
  readonly texto: string;
  readonly badge: string;
  readonly fotos: string[];
  readonly acento: string;
};

// Estrellas fijas (pseudoaleatorias, deterministas)
const estrellas = new Array(140).fill(0).map((_, k) => {
  const a = Math.sin(k * 12.9898) * 43758.5453;
  const b = Math.sin(k * 78.233) * 12345.6789;
  return {
    x: (a - Math.floor(a)) * RW,
    y: (b - Math.floor(b)) * RH,
    r: 1 + ((k * 7) % 3) * 0.6,
    o: 0.25 + ((k * 13) % 10) / 20,
  };
});

const Fondo: React.FC<{ readonly t?: number }> = ({ t = 0 }) => (
  <AbsoluteFill style={{ backgroundColor: C.bgDeep }}>
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 60% 70% at 50% 45%, ${C.bg} 0%, ${C.bgDeep} 100%)`,
      }}
    />
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 18% 80%, rgba(88,40,136,0.28) 0%, rgba(0,0,0,0) 40%)",
      }}
    />
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 85% 18%, rgba(8,216,232,0.10) 0%, rgba(0,0,0,0) 35%)",
      }}
    />
    <svg width={RW} height={RH} style={{ position: "absolute" }}>
      {estrellas.map((s, k) => (
        <circle
          key={k}
          cx={s.x}
          cy={s.y}
          r={s.r}
          fill={C.white}
          opacity={s.o * (0.75 + 0.25 * Math.sin(t * 1.5 + k))}
        />
      ))}
    </svg>
  </AbsoluteFill>
);

const etiqueta: React.CSSProperties = {
  fontFamily: mono,
  fontWeight: 700,
  letterSpacing: 6,
  color: C.grey,
  fontSize: 26,
};

// Panel de un capítulo: número, título, progreso y el siguiente capítulo
const Panel: React.FC<{ readonly tema: string; readonly capitulos: string[]; readonly i: number }> = ({
  tema,
  capitulos,
  i,
}) => {
  const n = capitulos.length;
  const sig = i + 1 < n ? capitulos[i + 1] : null;
  const segW = (500 - (n - 1) * 4) / n;
  const tamTitulo = capitulos[i].length > 70 ? 36 : capitulos[i].length > 45 ? 40 : 46;
  return (
    <AbsoluteFill>
      <Fondo />
      {/* marco del video vertical */}
      <div
        style={{
          position: "absolute",
          left: VID_X - 6,
          top: 0,
          width: VID_W + 12,
          height: RH,
          background: "#000",
          boxShadow: `0 0 60px rgba(8,216,232,0.25), 0 0 0 2px rgba(8,216,232,0.35)`,
        }}
      />
      {/* columna izquierda */}
      <div style={{ position: "absolute", left: 76, top: 120, width: 500 }}>
        <div style={etiqueta}>CAPÍTULO</div>
        <div style={{ display: "flex", alignItems: "baseline", marginTop: 6 }}>
          <span style={{ fontFamily: mono, fontWeight: 700, fontSize: 190, color: C.yellow, lineHeight: 1 }}>
            {String(i + 1).padStart(2, "0")}
          </span>
          <span style={{ fontFamily: mono, fontWeight: 700, fontSize: 56, color: C.grey, marginLeft: 14 }}>
            /{n}
          </span>
        </div>
        <div
          style={{
            marginTop: 44,
            fontFamily: mono,
            fontWeight: 700,
            fontSize: tamTitulo,
            lineHeight: 1.25,
            color: C.white,
          }}
        >
          {capitulos[i]}
        </div>
      </div>
      <div style={{ position: "absolute", left: 76, top: 960, width: 500, display: "flex", gap: 4 }}>
        {capitulos.map((_, k) => (
          <div
            key={k}
            style={{
              width: segW,
              height: 12,
              borderRadius: 6,
              background: k < i ? C.yellow : k === i ? C.cyan : "rgba(232,230,240,0.15)",
            }}
          />
        ))}
      </div>
      {/* columna derecha */}
      <div style={{ position: "absolute", left: 1344, top: 120, width: 500 }}>
        <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 34, letterSpacing: 4, color: C.white }}>
          FRECUENCIA CERO
        </div>
        <div style={{ width: 120, height: 6, borderRadius: 3, background: C.cyan, marginTop: 18 }} />
        <div
          style={{
            marginTop: 30,
            fontFamily: mono,
            fontWeight: 700,
            fontSize: 40,
            lineHeight: 1.25,
            color: C.cyan,
          }}
        >
          {tema}
        </div>
      </div>
      <div style={{ position: "absolute", left: 1344, top: 640, width: 500 }}>
        <div style={etiqueta}>{sig ? "SIGUIENTE" : "ÚLTIMO CAPÍTULO"}</div>
        <div
          style={{
            marginTop: 18,
            padding: "26px 28px",
            borderRadius: 18,
            background: C.card,
            border: `2px solid ${C.cardBorder}`,
            fontFamily: mono,
            fontSize: 30,
            lineHeight: 1.3,
            color: sig ? C.white : C.yellow,
          }}
        >
          {sig ?? "¿Cuál te sorprendió más? Cuéntalo en los comentarios."}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const RecPaneles: React.FC<RecPanelesProps> = ({ tema, capitulos }) => {
  const frame = useCurrentFrame();
  return <Panel tema={tema} capitulos={capitulos} i={Math.min(frame, capitulos.length - 1)} />;
};

// Recorte de un Short que deja fuera los subtítulos quemados (y 380-1500 del original)
const Recorte: React.FC<{ readonly src: string; readonly w: number; readonly video: boolean }> = ({
  src,
  w,
  video,
}) => {
  const escala = w / 1080;
  const h = 1120 * escala;
  const style: React.CSSProperties = {
    position: "absolute",
    left: 0,
    top: -380 * escala,
    width: 1080 * escala,
    height: 1920 * escala,
  };
  return (
    <div style={{ position: "relative", width: w, height: h, overflow: "hidden", borderRadius: 22 }}>
      {video ? <OffthreadVideo src={staticFile(src)} muted style={style} /> : <Img src={staticFile(src)} style={style} />}
    </div>
  );
};

export const RecIntro: React.FC<RecIntroProps> = ({ tema, subtitulo, audio, dur, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const entra = spring({ frame, fps, config: { damping: 14 } });
  const zoom = interpolate(t, [0, dur], [1, 1.06]);
  const salida = interpolate(t, [dur - 0.5, dur], [0, 1], clamp);
  const musica = interpolate(t, [0, 0.5, dur - 1.2, dur], [0, 0.05, 0.05, 0], clamp);
  return (
    <AbsoluteFill>
      <Fondo t={t} />
      <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
        <div style={{ position: "absolute", top: 110, width: RW, textAlign: "center" }}>
          <div style={{ ...etiqueta, fontSize: 30, color: C.cyan, opacity: entra }}>FRECUENCIA CERO</div>
          <div
            style={{
              marginTop: 22,
              fontFamily: mono,
              fontWeight: 700,
              fontSize: tema.length > 24 ? 92 : 108,
              color: C.white,
              lineHeight: 1.1,
              transform: `scale(${0.85 + 0.15 * entra})`,
              opacity: entra,
            }}
          >
            {tema.toUpperCase()}
          </div>
          <div
            style={{
              marginTop: 26,
              fontFamily: mono,
              fontSize: 40,
              color: C.yellow,
              opacity: interpolate(t, [0.6, 1.1], [0, 1], clamp),
            }}
          >
            {subtitulo}
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            top: 470,
            width: RW,
            display: "flex",
            justifyContent: "center",
            gap: 30,
          }}
        >
          {clips.map((c, k) => {
            const s = spring({ frame: frame - Math.round((1.2 + k * 0.45) * fps), fps, config: { damping: 13 } });
            return (
              <div key={c} style={{ transform: `translateY(${(1 - s) * 80}px) scale(${0.8 + 0.2 * s})`, opacity: s }}>
                <Recorte src={c} w={330} video />
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: C.white, opacity: salida * 0.9 }} />
      <Audio src={staticFile(audio)} />
      <Audio src={staticFile("audio/musica.mp3")} volume={musica} />
    </AbsoluteFill>
  );
};

export const RecOutro: React.FC<{ readonly audio: string; readonly dur: number }> = ({ audio, dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const entra = spring({ frame, fps, config: { damping: 14 } });
  const musica = interpolate(t, [0, 0.5, dur - 2, dur], [0, 0.06, 0.06, 0], clamp);
  return (
    <AbsoluteFill>
      <Fondo t={t} />
      <div style={{ position: "absolute", top: 120, width: RW, textAlign: "center", opacity: entra }}>
        <div style={{ ...etiqueta, fontSize: 30, color: C.cyan }}>FRECUENCIA CERO</div>
        <div style={{ marginTop: 24, fontFamily: mono, fontWeight: 700, fontSize: 72, color: C.white }}>
          ¿Cuál te sorprendió más?
        </div>
        <div style={{ marginTop: 20, fontFamily: mono, fontSize: 38, color: C.yellow }}>
          Escríbelo en los comentarios
        </div>
      </div>
      {/* huecos para la pantalla final de YouTube (video sugerido y suscribirse) */}
      <div
        style={{
          position: "absolute",
          left: 300,
          top: 470,
          width: 720,
          height: 405,
          borderRadius: 20,
          border: `3px dashed rgba(232,230,240,0.25)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 1180,
          top: 520,
          width: 300,
          height: 300,
          borderRadius: 150,
          border: `3px dashed rgba(232,230,240,0.25)`,
        }}
      />
      <Audio src={staticFile(audio)} />
      <Audio src={staticFile("audio/musica.mp3")} volume={musica} />
    </AbsoluteFill>
  );
};

// Líneas de la miniatura: las marca «|»; si no hay, reparte en líneas de ~12 caracteres
const lineas = (texto: string): string[] => {
  if (texto.includes("|")) {
    return texto.split("|");
  }
  const out: string[] = [];
  for (const p of texto.split(" ")) {
    const ult = out[out.length - 1];
    if (ult !== undefined && (ult + " " + p).length <= 12) {
      out[out.length - 1] = ult + " " + p;
    } else {
      out.push(p);
    }
  }
  return out;
};

export const RecMiniatura: React.FC<RecMiniaturaProps> = ({ texto, badge, fotos, acento }) => {
  const ls = lineas(texto);
  const largo = Math.max(...ls.map((l) => l.length));
  const tam = Math.min(132, Math.floor(640 / (0.6 * largo)));
  const [heroe, ...resto] = fotos;
  return (
    <AbsoluteFill style={{ backgroundColor: C.bgDeep }}>
      <AbsoluteFill
        style={{ background: `radial-gradient(ellipse 55% 75% at 76% 50%, ${acento}55 0%, ${C.bgDeep} 70%)` }}
      />
      {/* fotos de fondo: sugieren que son muchas preguntas */}
      {resto.map((f, k) => (
        <div
          key={f}
          style={{
            position: "absolute",
            left: [700, 980][k],
            top: [70, 300][k],
            transform: `rotate(${[-9, 8][k]}deg)`,
            opacity: 0.55,
            borderRadius: 22,
            border: "4px solid rgba(232,230,240,0.6)",
          }}
        >
          <Recorte src={f} w={280} video={false} />
        </div>
      ))}
      {heroe ? (
        <div
          style={{
            position: "absolute",
            left: 735,
            top: 60,
            transform: "rotate(2.5deg)",
            borderRadius: 30,
            border: `8px solid ${acento}`,
            boxShadow: `0 0 70px ${acento}88, 0 20px 50px rgba(0,0,0,0.8)`,
          }}
        >
          <Recorte src={heroe} w={470} video={false} />
        </div>
      ) : null}
      <div style={{ position: "absolute", left: 50, top: 56, width: 700 }}>
        <div
          style={{
            display: "inline-block",
            padding: "10px 24px",
            borderRadius: 14,
            background: acento,
            fontFamily: mono,
            fontWeight: 700,
            fontSize: 44,
            color: C.bgDeep,
          }}
        >
          {badge}
        </div>
        <div
          style={{
            marginTop: 22,
            fontFamily: mono,
            fontWeight: 700,
            fontSize: tam,
            lineHeight: 1.0,
            color: C.white,
            textShadow: "0 0 10px rgba(1,0,15,1), 0 6px 30px rgba(1,0,15,1)",
          }}
        >
          {ls.map((l, k) => (
            <div key={k} style={{ color: k === ls.length - 1 ? acento : C.white }}>
              {l}
            </div>
          ))}
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 50,
          bottom: 40,
          fontFamily: mono,
          fontWeight: 700,
          fontSize: 32,
          letterSpacing: 4,
          color: C.grey,
        }}
      >
        FRECUENCIA CERO
      </div>
    </AbsoluteFill>
  );
};

export const ComposicionesRec: React.FC = () => (
  <>
    <Composition
      id="RecPaneles"
      component={RecPaneles}
      fps={30}
      width={RW}
      height={RH}
      durationInFrames={1}
      defaultProps={{ tema: "Tema", capitulos: ["Capítulo uno", "Capítulo dos"] }}
      calculateMetadata={({ props }) => ({ durationInFrames: props.capitulos.length })}
    />
    <Composition
      id="RecIntro"
      component={RecIntro}
      fps={30}
      width={RW}
      height={RH}
      durationInFrames={30}
      defaultProps={{ tema: "Tema", subtitulo: "", audio: "audio/musica.mp3", dur: 5, clips: [] as string[] }}
      calculateMetadata={({ props }) => ({ durationInFrames: Math.round(props.dur * 30) })}
    />
    <Composition
      id="RecOutro"
      component={RecOutro}
      fps={30}
      width={RW}
      height={RH}
      durationInFrames={30}
      defaultProps={{ audio: "audio/musica.mp3", dur: 5 }}
      calculateMetadata={({ props }) => ({ durationInFrames: Math.round(props.dur * 30) })}
    />
    <Still
      id="RecMiniatura"
      component={RecMiniatura}
      width={1280}
      height={720}
      defaultProps={{ texto: "TEXTO DE PRUEBA", badge: "20 PREGUNTAS", fotos: [] as string[], acento: C.yellow }}
    />
  </>
);
