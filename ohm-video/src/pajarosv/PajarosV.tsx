import narracion from "../../guion/pajarosv/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Alas,
  Bucle,
  Cierre,
  Corriente,
  Gancho,
  Ibis,
  Turnos,
  T,
} from "./Escenas";

export const DURACION_PAJAROS_V_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PajarosV: React.FC = () => (
  <Short
    carpeta="pajarosv"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.gansos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.gansos, hasta: T.aletea, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Alas", desde: T.aletea, hasta: T.atras, render: (t0) => <Alas t0={t0} /> },
      { nombre: "Corriente", desde: T.atras, hasta: T.primera, render: (t0) => <Corriente t0={t0} /> },
      { nombre: "Turnos", desde: T.primera, hasta: T.estudio2, render: (t0) => <Turnos t0={t0} /> },
      { nombre: "Ibis", desde: T.estudio2, hasta: T.eso, render: (t0) => <Ibis t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Corriente que sube: empujón gratis", T.empujon, T.primera, C.yellow],
      ["Sincronizan el aleteo", T.sincronizan, T.eso, C.yellow],
    ]}
    tics={[0.6, T.empujon, T.sincronizan]}
  />
);
