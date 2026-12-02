import narracion from "../../guion/descafeinado/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Agua,
  Bucle,
  Cierre,
  Co2,
  Gancho,
  Porcentaje,
  Roselius,
  Verde,
  T,
} from "./Escenas";

export const DURACION_DESCAFEINADO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Descafeinado: React.FC = () => (
  <Short
    carpeta="descafeinado"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.poca, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.poca, hasta: T.conserva, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Porcentaje", desde: T.conserva, hasta: T.verde, render: (t0) => <Porcentaje t0={t0} /> },
      { nombre: "Verde", desde: T.verde, hasta: T.comercial, render: (t0) => <Verde t0={t0} /> },
      { nombre: "Roselius", desde: T.comercial, hasta: T.hoy2, render: (t0) => <Roselius t0={t0} /> },
      { nombre: "Co2", desde: T.hoy2, hasta: T.agua, render: (t0) => <Co2 t0={t0} /> },
      { nombre: "Agua", desde: T.agua, hasta: T.el2, render: (t0) => <Agua t0={t0} /> },
      { nombre: "Cierre", desde: T.el2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Benceno: hoy prohibido", T.benceno, T.hoy2, C.red],
      ["CO₂ supercrítico", T.dioxido, T.agua, C.cyan],
    ]}
    tics={[0.6, T.conserva, T.dioxido]}
  />
);
