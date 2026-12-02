import narracion from "../../guion/huevogira/narracion.json";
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
  Cocido,
  Crudo,
  Gancho,
  Girar,
  Resultado,
  Truco,
  T,
} from "./Escenas";

export const DURACION_HUEVO_GIRA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const HuevoGira: React.FC = () => (
  <Short
    carpeta="huevogira"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.hay, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.hay, hasta: T.pon, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Girar", desde: T.pon, hasta: T.cocido2, render: (t0) => <Girar t0={t0} /> },
      { nombre: "Cocido", desde: T.cocido2, hasta: T.crudo, render: (t0) => <Cocido t0={t0} /> },
      { nombre: "Crudo", desde: T.crudo, hasta: T.truco, render: (t0) => <Crudo t0={t0} /> },
      { nombre: "Truco", desde: T.truco, hasta: T.cocido3, render: (t0) => <Truco t0={t0} /> },
      { nombre: "Resultado", desde: T.cocido3, hasta: T.asi, render: (t0) => <Resultado t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Interior sólido", T.solido, T.crudo, C.yellow],
      ["Interior líquido", T.liquido, T.truco, C.orange],
    ]}
    tics={[0.6, T.girar, T.tocalo]}
  />
);
