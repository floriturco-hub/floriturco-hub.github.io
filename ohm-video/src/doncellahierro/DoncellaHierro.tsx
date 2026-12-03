import narracion from "../../guion/doncellahierro/narracion.json";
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
  Fama,
  Gancho,
  Mencion,
  Museos,
  T,
} from "./Escenas";

export const DURACION_DONCELLAHIERRO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const DoncellaHierro: React.FC = () => (
  <Short
    carpeta="doncellahierro"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.seguro, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.seguro, hasta: T.prueba, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Mencion", desde: T.prueba, hasta: T.documentos, render: (t0) => <Mencion t0={t0} /> },
      { nombre: "Fama", desde: T.documentos, hasta: T.yp, render: (t0) => <Fama t0={t0} /> },
      { nombre: "Museos", desde: T.yp, hasta: T.eso, render: (t0) => <Museos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["1793: un relato", T.setecientos, T.documentos, C.yellow],
      ["Montajes del XIX", T.fabricaron, T.eso, C.orange],
    ]}
    tics={[0.6, T.setecientos, T.piezas]}
  />
);
