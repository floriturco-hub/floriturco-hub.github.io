import narracion from "../../guion/girasol/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Abejas,
  Adulto,
  Bucle,
  Cierre,
  Gancho,
  Joven,
  RelojInterno,
  T,
} from "./Escenas";

export const DURACION_GIRASOL_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const GirasolSol: React.FC = () => (
  <Short
    carpeta="girasol"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.joven, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.joven, hasta: T.plantas, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Joven", desde: T.plantas, hasta: T.reloj, render: (t0) => <Joven t0={t0} /> },
      { nombre: "RelojInterno", desde: T.reloj, hasta: T.madura, render: (t0) => <RelojInterno t0={t0} /> },
      { nombre: "Adulto", desde: T.madura, hasta: T.por2, render: (t0) => <Adulto t0={t0} /> },
      { nombre: "Abejas", desde: T.por2, hasta: T.el2, render: (t0) => <Abejas t0={t0} /> },
      { nombre: "Cierre", desde: T.el2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Reloj interno", T.reloj, T.madura, C.yellow],
      ["Science 2016: ×5 abejas", T.cinco, T.el2, C.cyan],
    ]}
    tics={[0.6, T.noche, T.cinco]}
  />
);
