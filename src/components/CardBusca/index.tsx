import { useState } from 'react';
import BuscarButton from '../BuscarButton';
import './styles.css'

export default function CardBusca(){
    const [usernameInput, setUsername] = useState('');
    
    function handleUsername(event: any){
        setUsername(event.target.value)
    }

    return(
        <main className='main-container'>
            <h2>Encontrar um perfil Github</h2>
            <div>
                <input name='username' value={usernameInput} onChange={handleUsername} className='input-usuario' type="text" placeholder='Usuário Github'/>
            </div>
            <BuscarButton to={usernameInput}/>
        </main>
    );
}