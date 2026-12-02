import narracion from "../../guion/verbajoagua/narracion.json";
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
  Cornea,
  Gafas,
  Gancho,
  Moken,
  T,
} from "./Escenas";

export const DURACION_VER_BAJO_AGUA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const VerBajoAgua: React.FC = () => (
  <Short
    carpeta="verbajoagua"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.ojos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.ojos, hasta: T.enfoque, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Cornea", desde: T.enfoque, hasta: T.igual, render: (t0) => <Cornea t0={t0} /> },
      { nombre: "Agua", desde: T.igual, hasta: T.gafas, render: (t0) => <Agua t0={t0} /> },
      { nombre: "Gafas", desde: T.gafas, hasta: T.ninos2, render: (t0) => <Gafas t0={t0} /> },
      { nombre: "Moken", desde: T.ninos2, hasta: T.eso, render: (t0) => <Moken t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Bajo el agua, la córnea casi no enfoca", T.detras, T.gafas, C.cyan],
      ["Moken: el doble de nítido", T.doble, T.eso, C.yellow],
    ]}
    tics={[0.6, T.dobla, T.doble]}
  />
);
