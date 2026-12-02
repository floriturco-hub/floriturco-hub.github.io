import narracion from "../../guion/cajanegra/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Aguanta,
  Baliza,
  Bucle,
  Cierre,
  Cola,
  Dos,
  Gancho,
  Naranja,
  T,
} from "./Escenas";

export const DURACION_CAJA_NEGRA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CajaNegra: React.FC = () => (
  <Short
    carpeta="cajanegra"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.accidente, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.accidente, hasta: T.realidad, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Naranja", desde: T.realidad, hasta: T.dos, render: (t0) => <Naranja t0={t0} /> },
      { nombre: "Dos", desde: T.dos, hasta: T.cola, render: (t0) => <Dos t0={t0} /> },
      { nombre: "Cola", desde: T.cola, hasta: T.agua, render: (t0) => <Cola t0={t0} /> },
      { nombre: "Baliza", desde: T.agua, hasta: T.aguanta2, render: (t0) => <Baliza t0={t0} /> },
      { nombre: "Aguanta", desde: T.aguanta2, hasta: T.asi, render: (t0) => <Aguanta t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Naranja, para encontrarla", T.franjas, T.dos, C.orange],
      ["3400 G y 1100 °C", T.grados, T.asi, C.orange],
    ]}
    tics={[0.6, T.franjas, T.golpes]}
  />
);
