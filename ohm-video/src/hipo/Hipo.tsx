import narracion from "../../guion/hipo/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bebes,
  Bucle,
  Causa,
  Cierre,
  Cuerdas,
  Diafragma,
  Gancho,
  Truco,
  T,
} from "./Escenas";

export const DURACION_HIPO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Hipo: React.FC = () => (
  <Short
    carpeta="hipo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.rapido, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.rapido, hasta: T.espasmo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Diafragma", desde: T.espasmo, hasta: T.cuerdas, render: (t0) => <Diafragma t0={t0} /> },
      { nombre: "Cuerdas", desde: T.cuerdas, hasta: T.estomago, render: (t0) => <Cuerdas t0={t0} /> },
      { nombre: "Causa", desde: T.estomago, hasta: T.bebes, render: (t0) => <Causa t0={t0} /> },
      { nombre: "Bebes", desde: T.bebes, hasta: T.truco2, render: (t0) => <Bebes t0={t0} /> },
      { nombre: "Truco", desde: T.truco2, hasta: T.eso, render: (t0) => <Truco t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Espasmo del diafragma", T.golpe, T.cuerdas, C.red],
      ["Pajilla: 9 de cada 10", T.nueve, T.eso, C.yellow],
    ]}
    tics={[0.6, T.golpe, T.sonido]}
  />
);
