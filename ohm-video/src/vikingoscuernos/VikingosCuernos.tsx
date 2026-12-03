import narracion from "../../guion/vikingoscuernos/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Casco,
  Cierre,
  Gancho,
  Opera,
  Pelea,
  T,
} from "./Escenas";

export const DURACION_VIKINGOSCUERNOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const VikingosCuernos: React.FC = () => (
  <Short
    carpeta="vikingoscuernos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.imaginas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.imaginas, hasta: T.arqueologos, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Casco", desde: T.arqueologos, hasta: T.estorbo, render: (t0) => <Casco t0={t0} /> },
      { nombre: "Pelea", desde: T.estorbo, hasta: T.yp, render: (t0) => <Pelea t0={t0} /> },
      { nombre: "Opera", desde: T.yp, hasta: T.eso, render: (t0) => <Opera t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Ninguno con cuernos", T.ninguno, T.estorbo, C.red],
      ["Ópera de 1876", T.setenta, T.eso, C.yellow],
    ]}
    tics={[0.6, T.ninguno, T.wagner]}
  />
);
