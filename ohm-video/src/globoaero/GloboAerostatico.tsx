import narracion from "../../guion/globoaero/narracion.json";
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
  Corcho,
  Gancho,
  Moleculas,
  Pasajeros,
  Quemador,
  Vientos,
  T,
} from "./Escenas";

export const DURACION_GLOBO_AEROSTATICO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const GloboAerostatico: React.FC = () => (
  <Short
    carpeta="globoaero"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.aerostatico, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.aerostatico, hasta: T.canasta, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Quemador", desde: T.canasta, hasta: T.moleculas, render: (t0) => <Quemador t0={t0} /> },
      { nombre: "Moleculas", desde: T.moleculas, hasta: T.corcho, render: (t0) => <Moleculas t0={t0} /> },
      { nombre: "Corcho", desde: T.corcho, hasta: T.timon, render: (t0) => <Corcho t0={t0} /> },
      { nombre: "Vientos", desde: T.timon, hasta: T.pasajeros2, render: (t0) => <Vientos t0={t0} /> },
      { nombre: "Pasajeros", desde: T.pasajeros2, hasta: T.asi, render: (t0) => <Pasajeros t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Aire caliente: pesa menos", T.frio, T.corcho, C.orange],
      ["Primeros pasajeros: animales", T.gallo, T.asi, C.yellow],
    ]}
    tics={[0.6, T.separan, T.gallo]}
  />
);
