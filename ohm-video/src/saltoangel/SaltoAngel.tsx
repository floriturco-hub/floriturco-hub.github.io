import narracion from "../../guion/saltoangel/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Altura,
  Avion,
  Bucle,
  Cierre,
  Gancho,
  Niebla,
  Nombre,
  T,
} from "./Escenas";

export const DURACION_SALTO_ANGEL_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SaltoAngel: React.FC = () => (
  <Short
    carpeta="saltoangel"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.venezuela, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.venezuela, hasta: T.angel, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Nombre", desde: T.angel, hasta: T.tepuy, render: (t0) => <Nombre t0={t0} /> },
      { nombre: "Altura", desde: T.tepuy, hasta: T.seca, render: (t0) => <Altura t0={t0} /> },
      { nombre: "Niebla", desde: T.seca, hasta: T.avion2, render: (t0) => <Niebla t0={t0} /> },
      { nombre: "Avion", desde: T.avion2, hasta: T.asi, render: (t0) => <Avion t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["979 metros de caída", T.novecientos, T.seca, C.yellow],
      ["Bajó caminando 11 días", T.once, T.asi, C.yellow],
    ]}
    tics={[0.6, T.angel, T.niebla]}
  />
);
