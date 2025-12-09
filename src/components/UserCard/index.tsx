import { Link } from "react-router-dom";
import type { userInfos } from "../../models/user";
import "./styles.css";

type Props = {
  user: userInfos;
};

export default function UserCard({ user }: Props) {
  return (
    <main className="card-profile">
      <img className="profile-image" src={user.avatar_url} alt="foto" />
      <div className="info">
        <h3>{user.name}</h3>
        <span className="other-infos">
          <p>Seguidores: {user.followers}</p>
          <p>Localidade: {user.location}</p>
          <span>
            Perfil:{" "}
            <Link to={user.html_url} target="blank">
              {user.html_url}
            </Link>
          </span>
        </span>
      </div>
    </main>
  );
}
