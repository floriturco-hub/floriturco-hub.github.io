import narracion from "../../guion/billetechina/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Monedaspes,
  E1Papeldecam,
  E2Marcopolo,
  E3Decapitado,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_BILLETECHINA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const BilleteChina: React.FC = () => (
  <Short
    carpeta="billetechina"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.monedas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Monedaspes", desde: T.monedas, hasta: T.china, render: (t0) => <E0Monedaspes t0={t0} /> },
      { nombre: "E1Papeldecam", desde: T.china, hasta: T.polo, render: (t0) => <E1Papeldecam t0={t0} /> },
      { nombre: "E2Marcopolo", desde: T.polo, hasta: T.yp, render: (t0) => <E2Marcopolo t0={t0} /> },
      { nombre: "E3Decapitado", desde: T.yp, hasta: T.eso, render: (t0) => <E3Decapitado t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["monedas pesadas", T.monedas, T.china, C.purpleLight],
      ["papel de cambio", T.china, T.polo, C.yellow],
      ["Marco Polo", T.polo, T.yp, C.cyan],
      ["decapitados", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.cargar, T.gobierno, T.inflacion, T.decapitados]}
  />
);
