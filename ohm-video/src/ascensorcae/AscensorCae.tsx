import narracion from "../../guion/ascensorcae/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Acostarte,
  Bucle,
  Cierre,
  Freno,
  Gancho,
  Instante,
  Problema,
  T,
} from "./Escenas";

export const DURACION_ASCENSOR_CAE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AscensorCae: React.FC = () => (
  <Short
    carpeta="ascensorcae"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.dicen, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.dicen, hasta: T.problema, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Problema", desde: T.problema, hasta: T.ademas, render: (t0) => <Problema t0={t0} /> },
      { nombre: "Instante", desde: T.ademas, hasta: T.acostarte, render: (t0) => <Instante t0={t0} /> },
      { nombre: "Acostarte", desde: T.acostarte, hasta: T.pero, render: (t0) => <Acostarte t0={t0} /> },
      { nombre: "Freno", desde: T.pero, hasta: T.saltar, render: (t0) => <Freno t0={t0} /> },
      { nombre: "Cierre", desde: T.saltar, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Más de 80 km/h", T.abajo, T.ademas, C.red],
      ["Freno de seguridad (1854)", T.freno, T.saltar, C.yellow],
    ]}
    tics={[0.6, T.golpe, T.traban]}
  />
);
