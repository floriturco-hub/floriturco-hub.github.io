import narracion from "../../guion/teflon/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Capas,
  Cierre,
  Gancho,
  Historia,
  Horno,
  Molecula,
  T,
} from "./Escenas";

export const DURACION_TEFLON_PEGADO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TeflonPegado: React.FC = () => (
  <Short
    carpeta="teflon"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.nada, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.nada, hasta: T.cadenas, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Molecula", desde: T.cadenas, hasta: T.raspan, render: (t0) => <Molecula t0={t0} /> },
      { nombre: "Capas", desde: T.raspan, hasta: T.hornearla, render: (t0) => <Capas t0={t0} /> },
      { nombre: "Horno", desde: T.hornearla, hasta: T.accidente2, render: (t0) => <Horno t0={t0} /> },
      { nombre: "Historia", desde: T.accidente2, hasta: T.asi, render: (t0) => <Historia t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Flúor: casi nada se le pega", T.atraen, T.raspan, C.cyan],
      ["Arena + base + horno", T.ancla, T.accidente2, C.yellow],
    ]}
    tics={[0.6, T.fluor, T.ancla]}
  />
);
