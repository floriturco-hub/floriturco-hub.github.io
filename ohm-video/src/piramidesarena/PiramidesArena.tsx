import narracion from "../../guion/piramidesarena/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Barro,
  Bucle,
  Cierre,
  Gancho,
  Mojada,
  Pintura,
  Seca,
  T,
} from "./Escenas";

export const DURACION_PIRAMIDESARENA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PiramidesArena: React.FC = () => (
  <Short
    carpeta="piramidesarena"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.egipcios, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.egipcios, hasta: T.trineos, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Seca", desde: T.trineos, hasta: T.fisicos, render: (t0) => <Seca t0={t0} /> },
      { nombre: "Mojada", desde: T.fisicos, hasta: T.demasiada, render: (t0) => <Mojada t0={t0} /> },
      { nombre: "Barro", desde: T.demasiada, hasta: T.yp, render: (t0) => <Barro t0={t0} /> },
      { nombre: "Pintura", desde: T.yp, hasta: T.asi, render: (t0) => <Pintura t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Arena mojada: más firme", T.mojas, T.demasiada, C.cyan],
      ["La mitad de fuerza", T.mitad, T.yp, C.yellow],
    ]}
    tics={[0.6, T.mitad, T.echando]}
  />
);
