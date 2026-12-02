import narracion from "../../guion/vacascebra/narracion.json";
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
  Grupos,
  Insecticida,
  Japon,
  Moscario,
  Resultado,
  Teoria,
  T,
} from "./Escenas";

export const DURACION_VACAS_CEBRA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const VacasCebra: React.FC = () => (
  <Short
    carpeta="vacascebra"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.en, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Japon", desde: T.en, hasta: T.y, render: (t0) => <Japon t0={t0} /> },
      { nombre: "Bucle", desde: T.y, hasta: T.moscas, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Moscario", desde: T.moscas, hasta: T.y2, render: (t0) => <Moscario t0={t0} /> },
      { nombre: "Insecticida", desde: T.y2, hasta: T.cientificos, render: (t0) => <Insecticida t0={t0} /> },
      { nombre: "Grupos", desde: T.cientificos, hasta: T.las, render: (t0) => <Grupos t0={t0} /> },
      { nombre: "Resultado", desde: T.las, hasta: T.teoria, render: (t0) => <Resultado t0={t0} /> },
      { nombre: "Teoria", desde: T.teoria, hasta: T.eso, render: (t0) => <Teoria t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Experimento en Japón", T.japon, T.y, C.yellow],
      ["Menos de la mitad", T.mitad, T.teoria, C.cyan],
    ]}
    tics={[0.6, T.compararon, T.mitad]}
  />
);
