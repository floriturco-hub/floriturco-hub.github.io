import narracion from "../../guion/jupiterescudo/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unescudo,
  E1Desviacome,
  E2Tambienlan,
  E3Shoemakerl,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_JUPITERESCUDO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const JupiterEscudo: React.FC = () => (
  <Short
    carpeta="jupiterescudo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.gigante, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unescudo", desde: T.gigante, hasta: T.doble, render: (t0) => <E0Unescudo t0={t0} /> },
      { nombre: "E1Desviacome", desde: T.doble, hasta: T.simulaciones, render: (t0) => <E1Desviacome t0={t0} /> },
      { nombre: "E2Tambienlan", desde: T.simulaciones, hasta: T.yp, render: (t0) => <E2Tambienlan t0={t0} /> },
      { nombre: "E3Shoemakerl", desde: T.yp, hasta: T.eso, render: (t0) => <E3Shoemakerl t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["¿un escudo?", T.gigante, T.doble, C.purpleLight],
      ["desvía cometas", T.doble, T.simulaciones, C.yellow],
      ["también lanza", T.simulaciones, T.yp, C.cyan],
      ["Shoemaker-Levy 9", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.salva, T.expulsa, T.tirachinas, T.manchas]}
  />
);
