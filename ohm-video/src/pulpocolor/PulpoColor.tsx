import narracion from "../../guion/pulpocolor/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Maestrosde,
  E1Engrises,
  E2Lapiel,
  E3Pupilasenu,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PULPOCOLOR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PulpoColor: React.FC = () => (
  <Short
    carpeta="pulpocolor"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.instante, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Maestrosde", desde: T.instante, hasta: T.receptor, render: (t0) => <E0Maestrosde t0={t0} /> },
      { nombre: "E1Engrises", desde: T.receptor, hasta: T.cromatoforos, render: (t0) => <E1Engrises t0={t0} /> },
      { nombre: "E2Lapiel", desde: T.cromatoforos, hasta: T.yp, render: (t0) => <E2Lapiel t0={t0} /> },
      { nombre: "E3Pupilasenu", desde: T.yp, hasta: T.eso, render: (t0) => <E3Pupilasenu t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["maestros del disfraz", T.instante, T.receptor, C.purpleLight],
      ["en grises", T.receptor, T.cromatoforos, C.yellow],
      ["la piel", T.cromatoforos, T.yp, C.cyan],
      ["pupilas en U", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.rocas, T.fondo, T.proteinas, T.prisma]}
  />
);
