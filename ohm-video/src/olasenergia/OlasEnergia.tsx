import narracion from "../../guion/olasenergia/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Elmarviaja,
  E1Viajalaene,
  E2Laoladeles,
  E3Elpato,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_OLASENERGIA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const OlasEnergia: React.FC = () => (
  <Short
    carpeta="olasenergia"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.horizonte, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Elmarviaja", desde: T.horizonte, hasta: T.energia, render: (t0) => <E0Elmarviaja t0={t0} /> },
      { nombre: "E1Viajalaene", desde: T.energia, hasta: T.estadio, render: (t0) => <E1Viajalaene t0={t0} /> },
      { nombre: "E2Laoladeles", desde: T.estadio, hasta: T.yp, render: (t0) => <E2Laoladeles t0={t0} /> },
      { nombre: "E3Elpato", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elpato t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["el mar viaja", T.horizonte, T.energia, C.purpleLight],
      ["viaja la energía", T.energia, T.estadio, C.yellow],
      ["la ola del estadio", T.estadio, T.yp, C.cyan],
      ["el pato", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.playa, T.circulo, T.rompe, T.sitio]}
  />
);
