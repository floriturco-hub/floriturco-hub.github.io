import narracion from "../../guion/lenguahuella/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Otrahuella,
  E1Undibujopr,
  E2Dificildec,
  E3Pocopracti,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_LENGUAHUELLA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LenguaHuella: React.FC = () => (
  <Short
    carpeta="lenguahuella"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.dedos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Otrahuella", desde: T.dedos, hasta: T.papilas, render: (t0) => <E0Otrahuella t0={t0} /> },
      { nombre: "E1Undibujopr", desde: T.papilas, hasta: T.color, render: (t0) => <E1Undibujopr t0={t0} /> },
      { nombre: "E2Dificildec", desde: T.color, hasta: T.yp, render: (t0) => <E2Dificildec t0={t0} /> },
      { nombre: "E3Pocopracti", desde: T.yp, hasta: T.eso, render: (t0) => <E3Pocopracti t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["otra huella", T.dedos, T.papilas, C.purpleLight],
      ["un dibujo propio", T.papilas, T.color, C.yellow],
      ["difícil de copiar", T.color, T.yp, C.cyan],
      ["poco práctica", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.boca, T.gemelos, T.falsificar, T.lector]}
  />
);
