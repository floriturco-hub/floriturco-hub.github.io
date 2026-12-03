import narracion from "../../guion/kiwihuevo/narracion.json";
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
  Pollito,
  Tamano,
  Yema,
  T,
} from "./Escenas";

export const DURACION_KIWIHUEVO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const KiwiHuevo: React.FC = () => (
  <Short
    carpeta="kiwihuevo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.zelanda, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.zelanda, hasta: T.tamano, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Tamano", desde: T.tamano, hasta: T.mitad, render: (t0) => <Tamano t0={t0} /> },
      { nombre: "Yema", desde: T.mitad, hasta: T.yp, render: (t0) => <Yema t0={t0} /> },
      { nombre: "Pollito", desde: T.yp, hasta: T.eso, render: (t0) => <Pollito t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Seis veces el de una gallina", T.seis, T.mitad, C.yellow],
      ["La yema lo alimenta semanas", T.alimenta, T.eso, C.cyan],
    ]}
    tics={[0.6, T.ocupa, T.plumas]}
  />
);
