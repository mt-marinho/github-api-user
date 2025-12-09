import { NavLink } from 'react-router-dom';
import './styles.css'

export default function BuscarButton({to} :any){

    return(
        <NavLink className='link-button' to={to}>
            <button className='btn-encontrar'>Encontrar</button>
        </NavLink>
    );
}