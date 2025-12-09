import './styles.css'
import githubIcon from '../../assets/github-mark-white.png';

export default function Header(){
    return(
        <header>
            <img className='logo-github' src={githubIcon}/>Github API
        </header>
    );
}