import narracion from "../../guion/nochebuena/narracion.json";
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
  Gancho,
  Hojas,
  Noche,
  Nombre,
  T,
} from "./Escenas";

export const DURACION_NOCHEBUENA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Nochebuena: React.FC = () => (
  <Short
    carpeta="nochebuena"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.nochebuena, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.nochebuena, hasta: T.petalos, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Hojas", desde: T.petalos, hasta: T.noche, render: (t0) => <Hojas t0={t0} /> },
      { nombre: "Noche", desde: T.noche, hasta: T.yp, render: (t0) => <Noche t0={t0} /> },
      { nombre: "Nombre", desde: T.yp, hasta: T.eso, render: (t0) => <Nombre t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Brácteas, no pétalos", T.hojas, T.noche, C.red],
      ["Fotoperiodo", T.doce, T.yp, C.cyan],
    ]}
    tics={[0.6, T.pigmentos, T.poinsett]}
  />
);
