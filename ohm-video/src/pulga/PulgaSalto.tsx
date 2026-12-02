import narracion from "../../guion/pulga/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Carga,
  Cierre,
  Gancho,
  Musculo,
  Resilina,
  Suelta,
  T,
} from "./Escenas";

export const DURACION_PULGA_SALTO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PulgaSalto: React.FC = () => (
  <Short
    carpeta="pulga"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.milimetros, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.milimetros, hasta: T.musculo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Musculo", desde: T.musculo, hasta: T.aprieta, render: (t0) => <Musculo t0={t0} /> },
      { nombre: "Carga", desde: T.aprieta, hasta: T.suelta, render: (t0) => <Carga t0={t0} /> },
      { nombre: "Suelta", desde: T.suelta, hasta: T.proteina2, render: (t0) => <Suelta t0={t0} /> },
      { nombre: "Resilina", desde: T.proteina2, hasta: T.asi, render: (t0) => <Resilina t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Un resorte con pestillo", T.pestillo, T.suelta, C.yellow],
      ["Resilina: casi perfecta", T.elastica2, T.asi, C.yellow],
    ]}
    tics={[0.6, T.pestillo, T.suelta]}
  />
);
