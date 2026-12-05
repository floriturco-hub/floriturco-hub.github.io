import narracion from "../../guion/fitoplanctonoxigeno/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Arboles,
  E1Deloceano,
  E2Desdeelesp,
  E3Prochloroc,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_FITOPLANCTONOXIGENO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const FitoplanctonOxigeno: React.FC = () => (
  <Short
    carpeta="fitoplanctonoxigeno"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.arboles, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Arboles", desde: T.arboles, hasta: T.mitad, render: (t0) => <E0Arboles t0={t0} /> },
      { nombre: "E1Deloceano", desde: T.mitad, hasta: T.espacio, render: (t0) => <E1Deloceano t0={t0} /> },
      { nombre: "E2Desdeelesp", desde: T.espacio, hasta: T.yp, render: (t0) => <E2Desdeelesp t0={t0} /> },
      { nombre: "E3Prochloroc", desde: T.yp, hasta: T.eso, render: (t0) => <E3Prochloroc t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["árboles", T.arboles, T.mitad, C.purpleLight],
      ["del océano", T.mitad, T.espacio, C.yellow],
      ["desde el espacio", T.espacio, T.yp, C.cyan],
      ["Prochlorococcus", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.selvas, T.fotosintesis, T.cadena, T.gota]}
  />
);
