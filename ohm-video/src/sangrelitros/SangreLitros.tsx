import narracion from "../../guion/sangrelitros/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Ungarrafon,
  E1Cincolitro,
  E2Globulosro,
  E3Cienmilkil,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_SANGRELITROS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SangreLitros: React.FC = () => (
  <Short
    carpeta="sangrelitros"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cortas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Ungarrafon", desde: T.cortas, hasta: T.cinco, render: (t0) => <E0Ungarrafon t0={t0} /> },
      { nombre: "E1Cincolitro", desde: T.cinco, hasta: T.globulo, render: (t0) => <E1Cincolitro t0={t0} /> },
      { nombre: "E2Globulosro", desde: T.globulo, hasta: T.yp, render: (t0) => <E2Globulosro t0={t0} /> },
      { nombre: "E3Cienmilkil", desde: T.yp, hasta: T.eso, render: (t0) => <E3Cienmilkil t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["un garrafón", T.cortas, T.cinco, C.purpleLight],
      ["cinco litros", T.cinco, T.globulo, C.yellow],
      ["glóbulos rojos", T.globulo, T.yp, C.cyan],
      ["cien mil kilómetros", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.garrafon, T.mil, T.donar, T.tierra]}
  />
);
