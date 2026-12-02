import narracion from "../../guion/bahiabrilla/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Alga,
  Asusta,
  Bahia,
  Bucle,
  Cierre,
  Gancho,
  Kayak,
  Nombre,
  T,
} from "./Escenas";

export const DURACION_BAHIA_BRILLA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const BahiaBrilla: React.FC = () => (
  <Short
    carpeta="bahiabrilla"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.puerto, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.puerto, hasta: T.mosquito, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Nombre", desde: T.mosquito, hasta: T.mano, render: (t0) => <Nombre t0={t0} /> },
      { nombre: "Kayak", desde: T.mano, hasta: T.estrecha, render: (t0) => <Kayak t0={t0} /> },
      { nombre: "Bahia", desde: T.estrecha, hasta: T.bicho2, render: (t0) => <Bahia t0={t0} /> },
      { nombre: "Alga", desde: T.bicho2, hasta: T.asusta, render: (t0) => <Alga t0={t0} /> },
      { nombre: "Asusta", desde: T.asusta, hasta: T.eso, render: (t0) => <Asusta t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["La bahía más brillante del mundo", T.brillante, T.mano, C.cyan],
      ["Una microalga que destella", T.destello, T.asusta, C.cyan],
    ]}
    tics={[0.6, T.chispas, T.destello]}
  />
);
