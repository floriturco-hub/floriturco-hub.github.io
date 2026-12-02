import narracion from "../../guion/castor/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Caro,
  Castoreo,
  Cierre,
  Cuanto,
  Gancho,
  Usos,
  Vainilla,
  T,
} from "./Escenas";

export const DURACION_HELADO_CASTOR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const HeladoCastor: React.FC = () => (
  <Short
    carpeta="castor"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.circula, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.circula, hasta: T.castoreo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Castoreo", desde: T.castoreo, hasta: T.perfumes, render: (t0) => <Castoreo t0={t0} /> },
      { nombre: "Usos", desde: T.perfumes, hasta: T.sacarlo, render: (t0) => <Usos t0={t0} /> },
      { nombre: "Caro", desde: T.sacarlo, hasta: T.vainilla2, render: (t0) => <Caro t0={t0} /> },
      { nombre: "Vainilla", desde: T.vainilla2, hasta: T.cuanto, render: (t0) => <Vainilla t0={t0} /> },
      { nombre: "Cuanto", desde: T.cuanto, hasta: T.tu, render: (t0) => <Cuanto t0={t0} /> },
      { nombre: "Cierre", desde: T.tu, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Castóreo: carísimo, casi no se usa", T.carisimo, T.vainilla2, C.yellow],
      ["Vainilla: orquídea o laboratorio", T.orquidea, T.cuanto, C.cyan],
    ]}
    tics={[0.6, T.glandulas, T.kilos]}
  />
);
