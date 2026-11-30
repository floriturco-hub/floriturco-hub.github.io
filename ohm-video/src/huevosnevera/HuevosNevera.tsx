import narracion from "../../guion/huevosnevera/narracion.json";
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
  Cuticula,
  Europa,
  Gancho,
  Lavado,
  T,
} from "./Escenas";

export const DURACION_HUEVOSNEVERA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const HuevosNevera: React.FC = () => (
  <Short
    carpeta="huevosnevera"
    cola={SIN_LOGO}
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.estados, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.estados, hasta: T.poner, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Cuticula", desde: T.poner, hasta: T.salmonela, render: (t0) => <Cuticula t0={t0} /> },
      { nombre: "Lavado", desde: T.salmonela, hasta: T.europa2, render: (t0) => <Lavado t0={t0} /> },
      { nombre: "Europa", desde: T.europa2, hasta: T.porEso, render: (t0) => <Europa t0={t0} /> },
      { nombre: "Cierre", desde: T.porEso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Cutícula", T.cuticula, T.salmonela, C.yellow],
    ]}
    tics={[0.6, T.entrar, T.prohibido]}
  />
);
