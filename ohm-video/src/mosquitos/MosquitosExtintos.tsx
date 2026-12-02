import narracion from "../../guion/mosquitos/narracion.json";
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
  Ecosistema,
  Gancho,
  Medellin,
  Pocas,
  Resultado,
  Wolbachia,
  T,
} from "./Escenas";

export const DURACION_MOSQUITOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MosquitosExtintos: React.FC = () => (
  <Short
    carpeta="mosquitos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.enfermedades, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.enfermedades, hasta: T.eliminar, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Ecosistema", desde: T.eliminar, hasta: T.pocas, render: (t0) => <Ecosistema t0={t0} /> },
      { nombre: "Pocas", desde: T.pocas, hasta: T.medellin2, render: (t0) => <Pocas t0={t0} /> },
      { nombre: "Medellin", desde: T.medellin2, hasta: T.impide, render: (t0) => <Medellin t0={t0} /> },
      { nombre: "Wolbachia", desde: T.impide, hasta: T.entonces, render: (t0) => <Wolbachia t0={t0} /> },
      { nombre: "Resultado", desde: T.entonces, hasta: T.acabar, render: (t0) => <Resultado t0={t0} /> },
      { nombre: "Cierre", desde: T.acabar, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Wolbachia", T.wolbachia, T.entonces, C.yellow],
      ["Medellín y Bello, Colombia", T.bajaron, T.acabar, C.cyan],
    ]}
    tics={[0.6, T.soltaron, T.bajaron]}
  />
);
