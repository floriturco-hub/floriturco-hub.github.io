import narracion from "../../guion/olorlluvia/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Aceites,
  Bucle,
  Cierre,
  Gancho,
  Geosmina,
  Gota,
  Nariz,
  Nombre,
  T,
} from "./Escenas";

export const DURACION_OLOR_LLUVIA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const OlorLluvia: React.FC = () => (
  <Short
    carpeta="olorlluvia"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.llover, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.llover, hasta: T.petricor, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Nombre", desde: T.petricor, hasta: T.aceites, render: (t0) => <Nombre t0={t0} /> },
      { nombre: "Aceites", desde: T.aceites, hasta: T.geosmina, render: (t0) => <Aceites t0={t0} /> },
      { nombre: "Geosmina", desde: T.geosmina, hasta: T.gota, render: (t0) => <Geosmina t0={t0} /> },
      { nombre: "Gota", desde: T.gota, hasta: T.nariz2, render: (t0) => <Gota t0={t0} /> },
      { nombre: "Nariz", desde: T.nariz2, hasta: T.eso, render: (t0) => <Nariz t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Geosmina: la fabrican bacterias", T.bacterias, T.gota, C.cyan],
      ["Tu nariz detecta cantidades minúsculas", T.minusculas, T.eso, C.yellow],
    ]}
    tics={[0.6, T.revientan, T.minusculas]}
  />
);
