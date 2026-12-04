import narracion from "../../guion/estornudosol/narracion.json";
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
  Cruce,
  Gancho,
  Pilotos,
  Reflejo,
  T,
} from "./Escenas";

export const DURACION_ESTORNUDOSOL_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const EstornudoSol: React.FC = () => (
  <Short
    carpeta="estornudosol"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.sales, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.sales, hasta: T.cuatro, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Reflejo", desde: T.cuatro, hasta: T.nervio, render: (t0) => <Reflejo t0={t0} /> },
      { nombre: "Cruce", desde: T.nervio, hasta: T.yp, render: (t0) => <Cruce t0={t0} /> },
      { nombre: "Pilotos", desde: T.yp, hasta: T.eso, render: (t0) => <Pilotos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["luz de golpe, estornudo", T.sales, T.cuatro, C.yellow],
      ["1 de cada 4", T.cuatro, T.nervio, C.orange],
      ["cables cruzados", T.nervio, T.yp, C.cyan],
      ["¿y los pilotos?", T.yp, T.eso, C.red],
    ]}
    tics={[0.6, T.estornudas, T.reflejo, T.cruzan, T.peligroso]}
  />
);
