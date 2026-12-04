import narracion from "../../guion/perrovueltas/narracion.json";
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
  Lobo,
  Nido,
  Rosca,
  T,
} from "./Escenas";

export const DURACION_PERROVUELTAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PerroVueltas: React.FC = () => (
  <Short
    carpeta="perrovueltas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.perro, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.perro, hasta: T.instinto, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Lobo", desde: T.instinto, hasta: T.acomoda, render: (t0) => <Lobo t0={t0} /> },
      { nombre: "Rosca", desde: T.acomoda, hasta: T.yp, render: (t0) => <Rosca t0={t0} /> },
      { nombre: "Nido", desde: T.yp, hasta: T.eso, render: (t0) => <Nido t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["vueltas y más vueltas", T.perro, T.instinto, C.yellow],
      ["herencia del lobo", T.instinto, T.acomoda, C.grey],
      ["en forma de rosca", T.acomoda, T.yp, C.orange],
      ["un nido de pasto", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.gira, T.lobo, T.rosca, T.nido]}
  />
);
