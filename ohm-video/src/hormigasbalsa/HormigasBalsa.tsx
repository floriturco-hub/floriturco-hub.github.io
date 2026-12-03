import narracion from "../../guion/hormigasbalsa/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Burbujas,
  Cierre,
  Enganche,
  Gancho,
  Reina,
  T,
} from "./Escenas";

export const DURACION_HORMIGASBALSA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const HormigasBalsa: React.FC = () => (
  <Short
    carpeta="hormigasbalsa"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.inundacion, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.inundacion, hasta: T.sudamerica, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Enganche", desde: T.sudamerica, hasta: T.pelitos, render: (t0) => <Enganche t0={t0} /> },
      { nombre: "Burbujas", desde: T.pelitos, hasta: T.yp, render: (t0) => <Burbujas t0={t0} /> },
      { nombre: "Reina", desde: T.yp, hasta: T.eso, render: (t0) => <Reina t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Pelitos que atrapan aire", T.burbujas, T.yp, C.cyan],
      ["La reina, en el centro", T.centro, T.eso, C.yellow],
    ]}
    tics={[0.6, T.enganchan, T.centro]}
  />
);
