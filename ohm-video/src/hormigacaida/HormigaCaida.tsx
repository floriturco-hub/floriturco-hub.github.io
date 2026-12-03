import narracion from "../../guion/hormigacaida/narracion.json";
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
  Escala,
  Frena,
  Gancho,
  Haldane,
  T,
} from "./Escenas";

export const DURACION_HORMIGACAIDA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const HormigaCaida: React.FC = () => (
  <Short
    carpeta="hormigacaida"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.hormiga, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.hormiga, hasta: T.tamano, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Escala", desde: T.tamano, hasta: T.ligera, render: (t0) => <Escala t0={t0} /> },
      { nombre: "Frena", desde: T.ligera, hasta: T.yc, render: (t0) => <Frena t0={t0} /> },
      { nombre: "Haldane", desde: T.yc, hasta: T.eso, render: (t0) => <Haldane t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["El peso baja más rápido que la superficie", T.baja, T.ligera, C.yellow],
    ]}
    tics={[0.6, T.levanta, T.seis]}
  />
);
