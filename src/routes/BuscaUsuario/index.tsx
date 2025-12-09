import CardBusca from "../../components/CardBusca";
import "./styles.css";

import { Outlet } from "react-router-dom";

export default function BuscaUsuario() {
  return (
    <>
      <main className="container-busca">
        <div className="main-content">
          <CardBusca />
          <Outlet />
        </div>
      </main>
    </>
  );
}
