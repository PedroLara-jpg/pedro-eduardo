import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { Container } from './styled'
import Header from '../../components/Header'
import { UserContext } from '../../contexts/UserContext';

function Home() {

  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();

  function onChangeName(event) {
    setUser({ ...user, name: event.target.value });
  }

  function handleContinue() {
    navigate('/personal');
  }

  return (
    <Container>
      <Header title="FORMULÁRIO DE CADASTRO"/>

      
      <input 
        type='text' 
        onChange={onChangeName} 
        value={user.name}
        placeholder="Digite seu nome"
      />

      <h3>{user.name}</h3>

      <button onClick={handleContinue}>
        Continuar
      </button>

    </Container>
  );
}

export default Home;