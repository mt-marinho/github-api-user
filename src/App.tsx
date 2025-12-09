import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import BuscaUsuario from "./routes/BuscaUsuario";
import ClientLayout from "./routes/ClientLayout";
import CardUsuario from "./routes/BuscaUsuario/CardUsuario";
import NotFound from "./routes/NotFound";
import UserNotFound from "./routes/BuscaUsuario/UserNotFound";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ClientLayout/>}>
            <Route index element={<Navigate to="consulta-usuario"/>}/>
            <Route path="consulta-usuario" element={<BuscaUsuario/>}>
              <Route path=":username" element={<CardUsuario/>}/>
              <Route path="notfound" element={<UserNotFound/>}/>
            </Route>
            <Route path="*" element={<NotFound/>}></Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
