import narracion from "../../guion/basilisco/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Adultos,
  Bucle,
  Cierre,
  Gancho,
  Hueco,
  Pasos,
  Pata,
  T,
} from "./Escenas";

export const DURACION_BASILISCO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Basilisco: React.FC = () => (
  <Short
    carpeta="basilisco"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.centroamerica, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.centroamerica, hasta: T.basilisco, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Pata", desde: T.basilisco, hasta: T.tres, render: (t0) => <Pata t0={t0} /> },
      { nombre: "Pasos", desde: T.tres, hasta: T.hueco, render: (t0) => <Pasos t0={t0} /> },
      { nombre: "Hueco", desde: T.hueco, hasta: T.adultos2, render: (t0) => <Hueco t0={t0} /> },
      { nombre: "Adultos", desde: T.adultos2, hasta: T.asi, render: (t0) => <Adultos t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Golpe, empuje y fuera", T.saca, T.hueco, C.yellow],
      ["Adultos: pesan demasiado", T.sostenerlos, T.asi, C.red],
    ]}
    tics={[0.6, T.pisada, T.cierre]}
  />
);
