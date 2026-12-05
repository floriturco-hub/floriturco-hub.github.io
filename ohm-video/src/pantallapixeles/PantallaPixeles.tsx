import narracion from "../../guion/pantallapixeles/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Sinamarill,
  E1Tresluces,
  E2Tresconos,
  E3Unalupadea,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PANTALLAPIXELES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PantallaPixeles: React.FC = () => (
  <Short
    carpeta="pantallapixeles"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.naranjas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Sinamarill", desde: T.naranjas, hasta: T.pixel, render: (t0) => <E0Sinamarill t0={t0} /> },
      { nombre: "E1Tresluces", desde: T.pixel, hasta: T.conos, render: (t0) => <E1Tresluces t0={t0} /> },
      { nombre: "E2Tresconos", desde: T.conos, hasta: T.yp, render: (t0) => <E2Tresconos t0={t0} /> },
      { nombre: "E3Unalupadea", desde: T.yp, hasta: T.eso, render: (t0) => <E3Unalupadea t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["sin amarillo", T.naranjas, T.pixel, C.purpleLight],
      ["tres luces", T.pixel, T.conos, C.yellow],
      ["tres conos", T.conos, T.yp, C.cyan],
      ["una lupa de agua", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.punto, T.intensidad, T.cerebro, T.puntitos]}
  />
);
