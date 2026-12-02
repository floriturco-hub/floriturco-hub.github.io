import narracion from "../../guion/baguette/narracion.json";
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
  Cortes,
  Crece,
  Gancho,
  Presion,
  Sin,
  T,
} from "./Escenas";

export const DURACION_BAGUETTE_CORTES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const BaguetteCortes: React.FC = () => (
  <Short
    carpeta="baguette"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.hornearla, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.hornearla, hasta: T.horno, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Crece", desde: T.horno, hasta: T.antes, render: (t0) => <Crece t0={t0} /> },
      { nombre: "Presion", desde: T.antes, hasta: T.cortes2, render: (t0) => <Presion t0={t0} /> },
      { nombre: "Cortes", desde: T.cortes2, hasta: T.sin, render: (t0) => <Cortes t0={t0} /> },
      { nombre: "Sin", desde: T.sin, hasta: T.eso, render: (t0) => <Sin t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Corteza dura + presión = rotura", T.rompe, T.cortes2, C.red],
      ["Cortes: se abre parejo", T.abre, T.sin, C.yellow],
    ]}
    tics={[0.6, T.rompe, T.crujientes]}
  />
);
