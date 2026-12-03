import narracion from "../../guion/ojosbebes/narracion.json";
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
  Estudio,
  Gancho,
  Melanina,
  Oscurece,
  T,
} from "./Escenas";

export const DURACION_OJOSBEBES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const OjosBebes: React.FC = () => (
  <Short
    carpeta="ojosbebes"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.casi, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.casi, hasta: T.melanina, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Melanina", desde: T.melanina, hasta: T.nacer, render: (t0) => <Melanina t0={t0} /> },
      { nombre: "Oscurece", desde: T.nacer, hasta: T.pero, render: (t0) => <Oscurece t0={t0} /> },
      { nombre: "Estudio", desde: T.pero, hasta: T.eso, render: (t0) => <Estudio t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Los claros se oscurecen el 1er año", T.oscureciendo, T.pero, C.yellow],
      ["La mayoría nace con ojos cafés", T.cafes2, T.eso, C.cyan],
    ]}
    tics={[0.6, T.azules, T.dos]}
  />
);
