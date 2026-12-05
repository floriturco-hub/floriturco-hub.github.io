import narracion from "../../guion/erizopuas/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Flechas,
  E1Pelosduros,
  E2Unabola,
  E3Elpuercoes,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ERIZOPUAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ErizoPuas: React.FC = () => (
  <Short
    carpeta="erizopuas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.atacan, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Flechas", desde: T.atacan, hasta: T.cinco, render: (t0) => <E0Flechas t0={t0} /> },
      { nombre: "E1Pelosduros", desde: T.cinco, hasta: T.lanza, render: (t0) => <E1Pelosduros t0={t0} /> },
      { nombre: "E2Unabola", desde: T.lanza, hasta: T.yp, render: (t0) => <E2Unabola t0={t0} /> },
      { nombre: "E3Elpuercoes", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elpuercoes t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["¿flechas?", T.atacan, T.cinco, C.purpleLight],
      ["pelos duros", T.cinco, T.lanza, C.yellow],
      ["una bola", T.lanza, T.yp, C.cyan],
      ["el puercoespín", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.flechas, T.huecos, T.depredador, T.clavadas]}
  />
);
