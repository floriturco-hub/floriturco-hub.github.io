import narracion from "../../guion/ojosrojosfoto/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Blanco,
  Bucle,
  Cierre,
  Gancho,
  Previo,
  Pupila,
  Rebote,
  T,
} from "./Escenas";

export const DURACION_OJOSROJOSFOTO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const OjosRojosFoto: React.FC = () => (
  <Short
    carpeta="ojosrojosfoto"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.flash, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.flash, hasta: T.noche, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Pupila", desde: T.noche, hasta: T.rebota, render: (t0) => <Pupila t0={t0} /> },
      { nombre: "Rebote", desde: T.rebota, hasta: T.destello, render: (t0) => <Rebote t0={t0} /> },
      { nombre: "Previo", desde: T.destello, hasta: T.yp, render: (t0) => <Previo t0={t0} /> },
      { nombre: "Blanco", desde: T.yp, hasta: T.eso, render: (t0) => <Blanco t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Reflejo en la retina", T.retina, T.destello, C.red],
      ["Destello previo", T.destello, T.yp, C.yellow],
    ]}
    tics={[0.6, T.camara, T.blanco]}
  />
);
