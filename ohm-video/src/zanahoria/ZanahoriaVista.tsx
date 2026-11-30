import narracion from "../../guion/zanahoria/narracion.json";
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
  Gancho,
  Guerra,
  Mito,
  Radar,
  Verdad,
  T,
} from "./Escenas";

export const DURACION_ZANAHORIA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ZanahoriaVista: React.FC = () => (
  <Short
    carpeta="zanahoria"
    cola={SIN_LOGO}
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.dijeron, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.dijeron, hasta: T.aviones, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Guerra", desde: T.aviones, hasta: T.secreto, render: (t0) => <Guerra t0={t0} /> },
      { nombre: "Radar", desde: T.secreto, hasta: T.historia, render: (t0) => <Radar t0={t0} /> },
      { nombre: "Mito", desde: T.historia, hasta: T.verdad, render: (t0) => <Mito t0={t0} /> },
      { nombre: "Verdad", desde: T.verdad, hasta: T.porEso, render: (t0) => <Verdad t0={t0} /> },
      { nombre: "Cierre", desde: T.porEso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Radar", T.radar, T.historia, C.cyan],
      ["Vitamina A", T.vitamina, T.porEso, C.yellow],
    ]}
    tics={[0.6, T.derribarlos, T.comian]}
  />
);
