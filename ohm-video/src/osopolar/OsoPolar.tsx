import narracion from "../../guion/osopolar/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cierre,
  Gancho,
  Grasa,
  Luz,
  Nieve,
  PeloHueco,
  Piel,
  Verde,
  T,
} from "./Escenas";

export const DURACION_OSO_POLAR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const OsoPolar: React.FC = () => (
  <Short
    carpeta="osopolar"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.artico, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.artico, hasta: T.transparente, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "PeloHueco", desde: T.transparente, hasta: T.luz, render: (t0) => <PeloHueco t0={t0} /> },
      { nombre: "Luz", desde: T.luz, hasta: T.nieve, render: (t0) => <Luz t0={t0} /> },
      { nombre: "Nieve", desde: T.nieve, hasta: T.verde, render: (t0) => <Nieve t0={t0} /> },
      { nombre: "Verde", desde: T.verde, hasta: T.grasa, render: (t0) => <Verde t0={t0} /> },
      { nombre: "Grasa", desde: T.grasa, hasta: T.piel2, render: (t0) => <Grasa t0={t0} /> },
      { nombre: "Piel", desde: T.piel2, hasta: T.oso2, render: (t0) => <Piel t0={t0} /> },
      { nombre: "Cierre", desde: T.oso2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Pelo transparente y hueco", T.hueco, T.luz, C.cyan],
      ["Piel negra: absorbe calor", T.negra, T.oso2, C.yellow],
    ]}
    tics={[0.6, T.blanca, T.negra]}
  />
);
