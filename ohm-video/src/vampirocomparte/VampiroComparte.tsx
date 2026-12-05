import narracion from "../../guion/vampirocomparte/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Dosnoches,
  E1Solosangre,
  E2Unfavor,
  E3Amigosprim,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_VAMPIROCOMPARTE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const VampiroComparte: React.FC = () => (
  <Short
    carpeta="vampirocomparte"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.noches, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Dosnoches", desde: T.noches, hasta: T.america, render: (t0) => <E0Dosnoches t0={t0} /> },
      { nombre: "E1Solosangre", desde: T.america, hasta: T.hambriento, render: (t0) => <E1Solosangre t0={t0} /> },
      { nombre: "E2Unfavor", desde: T.hambriento, hasta: T.yp, render: (t0) => <E2Unfavor t0={t0} /> },
      { nombre: "E3Amigosprim", desde: T.yp, hasta: T.eso, render: (t0) => <E3Amigosprim t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["dos noches", T.noches, T.america, C.purpleLight],
      ["solo sangre", T.america, T.hambriento, C.yellow],
      ["un favor", T.hambriento, T.yp, C.cyan],
      ["amigos primero", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.hambre, T.tercio, T.favores, T.acicalan]}
  />
);
