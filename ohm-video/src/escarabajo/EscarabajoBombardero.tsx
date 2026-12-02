import narracion from "../../guion/escarabajo/narracion.json";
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
  Deposito,
  Gancho,
  Pulsos,
  Reaccion,
  T,
} from "./Escenas";

export const DURACION_ESCARABAJO_BOMBARDERO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const EscarabajoBombardero: React.FC = () => (
  <Short
    carpeta="escarabajo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.escarabajo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.escarabajo, hasta: T.bombardero, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Deposito", desde: T.bombardero, hasta: T.atacan, render: (t0) => <Deposito t0={t0} /> },
      { nombre: "Reaccion", desde: T.atacan, hasta: T.cocina2, render: (t0) => <Reaccion t0={t0} /> },
      { nombre: "Pulsos", desde: T.cocina2, hasta: T.asi, render: (t0) => <Pulsos t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Dos químicos + enzimas = ¡hierve!", T.hierve, T.cocina2, C.orange],
      ["Pulsos que dejan enfriar", T.enfriar, T.asi, C.cyan],
    ]}
    tics={[0.6, T.estallido, T.pulsos]}
  />
);
