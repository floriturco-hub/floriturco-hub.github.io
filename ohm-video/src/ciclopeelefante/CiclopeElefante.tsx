import narracion from "../../guion/ciclopeelefante/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unsoloojo,
  E1Craneosgig,
  E2Latrompa,
  E3Elefantese,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CICLOPEELEFANTE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CiclopeElefante: React.FC = () => (
  <Short
    carpeta="ciclopeelefante"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.griegas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unsoloojo", desde: T.griegas, hasta: T.sicilia, render: (t0) => <E0Unsoloojo t0={t0} /> },
      { nombre: "E1Craneosgig", desde: T.sicilia, hasta: T.trompa, render: (t0) => <E1Craneosgig t0={t0} /> },
      { nombre: "E2Latrompa", desde: T.trompa, hasta: T.yp, render: (t0) => <E2Latrompa t0={t0} /> },
      { nombre: "E3Elefantese", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elefantese t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["un solo ojo", T.griegas, T.sicilia, C.purpleLight],
      ["cráneos gigantes", T.sicilia, T.trompa, C.yellow],
      ["la trompa", T.trompa, T.yp, C.cyan],
      ["elefantes enanos", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.frente, T.agujero, T.catorce, T.caballo]}
  />
);
