import narracion from "../../guion/tomatesabor/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Camara,
  Cierre,
  Elegir,
  Gancho,
  Gen,
  Parejos,
  T,
} from "./Escenas";

export const DURACION_TOMATE_SIN_SABOR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TomateSinSabor: React.FC = () => (
  <Short
    carpeta="tomatesabor"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.rojo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.rojo, hasta: T.supermercado, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Camara", desde: T.supermercado, hasta: T.algo, render: (t0) => <Camara t0={t0} /> },
      { nombre: "Parejos", desde: T.algo, hasta: T.gen2, render: (t0) => <Parejos t0={t0} /> },
      { nombre: "Gen", desde: T.gen2, hasta: T.elegir, render: (t0) => <Gen t0={t0} /> },
      { nombre: "Elegir", desde: T.elegir, hasta: T.eso, render: (t0) => <Elegir t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Cosechados verdes: menos azúcar", T.verdes, T.algo, C.yellow],
      ["Gen GLK2 apagado", T.llamado, T.elegir, C.red],
    ]}
    tics={[0.6, T.mutacion, T.sosos]}
  />
);
