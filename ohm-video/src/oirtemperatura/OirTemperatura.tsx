import narracion from "../../guion/oirtemperatura/narracion.json";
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
  Chocolate,
  Cierre,
  Experimento,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_OIRTEMPERATURA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const OirTemperatura: React.FC = () => (
  <Short
    carpeta="oirtemperatura"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.sirve, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.sirve, hasta: T.experimentos, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Experimento", desde: T.experimentos, hasta: T.espesa, render: (t0) => <Experimento t0={t0} /> },
      { nombre: "Burbujas", desde: T.espesa, hasta: T.yp, render: (t0) => <Burbujas t0={t0} /> },
      { nombre: "Chocolate", desde: T.yp, hasta: T.eso, render: (t0) => <Chocolate t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Viscosidad", T.viscosidad, T.yp, C.cyan],
      ["Efecto chocolate", T.remover, T.eso, C.orange],
    ]}
    tics={[0.6, T.viscosidad, T.golpeas]}
  />
);
