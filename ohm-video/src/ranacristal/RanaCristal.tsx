import narracion from "../../guion/ranacristal/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cristal,
  Despertar,
  Gancho,
  Higado,
  Hojita,
  Sangre,
  Science,
  T,
} from "./Escenas";

export const DURACION_RANA_CRISTAL_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const RanaCristal: React.FC = () => (
  <Short
    carpeta="ranacristal"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.es, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Cristal", desde: T.es, hasta: T.y, render: (t0) => <Cristal t0={t0} /> },
      { nombre: "Bucle", desde: T.y, hasta: T.de, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Hojita", desde: T.de, hasta: T.pero, render: (t0) => <Hojita t0={t0} /> },
      { nombre: "Sangre", desde: T.pero, hasta: T.en, render: (t0) => <Sangre t0={t0} /> },
      { nombre: "Science", desde: T.en, hasta: T.donde, render: (t0) => <Science t0={t0} /> },
      { nombre: "Higado", desde: T.donde, hasta: T.al, render: (t0) => <Higado t0={t0} /> },
      { nombre: "Despertar", desde: T.al, hasta: T.fin, render: (t0) => <Despertar t0={t0} /> },
    ]}
    etiquetas={[
      ["Science, 2022", T.en, T.donde, C.yellow],
      ["Hígado como espejo", T.espejo, T.al, C.cyan],
    ]}
    tics={[0.6, T.pero, T.higado]}
  />
);
