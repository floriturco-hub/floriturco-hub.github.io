import narracion from "../../guion/radioamnoche/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Emisorasle,
  E1Laionosfer,
  E2Lacapadedi,
  E3Elespejo,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_RADIOAMNOCHE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const RadioAmNoche: React.FC = () => (
  <Short
    carpeta="radioamnoche"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cercanas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Emisorasle", desde: T.cercanas, hasta: T.recta, render: (t0) => <E0Emisorasle t0={t0} /> },
      { nombre: "E1Laionosfer", desde: T.recta, hasta: T.absorbe, render: (t0) => <E1Laionosfer t0={t0} /> },
      { nombre: "E2Lacapadedi", desde: T.absorbe, hasta: T.yp, render: (t0) => <E2Lacapadedi t0={t0} /> },
      { nombre: "E3Elespejo", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elespejo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["emisoras lejanas", T.cercanas, T.recta, C.purpleLight],
      ["la ionosfera", T.recta, T.absorbe, C.yellow],
      ["la capa de día", T.absorbe, T.yp, C.cyan],
      ["el espejo", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.paises, T.reflejar, T.desaparece, T.miles]}
  />
);
