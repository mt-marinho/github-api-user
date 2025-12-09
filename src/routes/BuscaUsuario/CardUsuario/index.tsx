import "./styles.css";
import * as BuscaUusrioService from "../../../services/BuscaUsuarioService";
import type { userInfos } from "../../../models/user";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import UserCard from "../../../components/UserCard";

export default function CardUsuario() {
  const [user, setUser] = useState<userInfos>();
  const param = useParams();
  const navigate = useNavigate();
  
  useEffect(() => {
    BuscaUusrioService.finUserbyUsername(String(param.username))
    .then(response => {
        if(response.data != null){
            console.log("Cai aq")
            setUser(response.data);
        }
      })
    .catch(error => {
        console.log(error);
        navigate("/consulta-usuario/notfound");
    })
  });

  return (
    <>
    {user && (
        <UserCard user={user}/>
    )}
    </>
  );
}
