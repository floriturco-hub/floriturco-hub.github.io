import narracion from "../../guion/darvaza/narracion.json";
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
  Derrumbe,
  Fuego,
  Gancho,
  Metano,
  Nombre,
  T,
} from "./Escenas";

export const DURACION_CRATER_DARVAZA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CraterDarvaza: React.FC = () => (
  <Short
    carpeta="darvaza"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.turkmenistan, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.turkmenistan, hasta: T.darvaza, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Nombre", desde: T.darvaza, hasta: T.y1971, render: (t0) => <Nombre t0={t0} /> },
      { nombre: "Derrumbe", desde: T.y1971, hasta: T.metano, render: (t0) => <Derrumbe t0={t0} /> },
      { nombre: "Metano", desde: T.metano, hasta: T.encendio2, render: (t0) => <Metano t0={t0} /> },
      { nombre: "Fuego", desde: T.encendio2, hasta: T.eso, render: (t0) => <Fuego t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Metano: un gas peligroso", T.pueblos, T.encendio2, C.red],
      ["Lo encendieron… y nunca se apagó", T.nunca, T.eso, C.orange],
    ]}
    tics={[0.6, T.derrumbo, T.fuego]}
  />
);
