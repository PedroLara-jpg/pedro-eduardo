import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../../contexts/UserContext';
import { Container } from './styled';

import Header from '../../components/Header';
import BackButton from '../../components/BackButton';
import FormPersonal from '../../components/FormPersonal';

export default function Personal() {

    const { user } = useContext(UserContext);
    const navigate = useNavigate();
    const isPersonalComplete = Boolean(user.cpf && user.birth && user.phone);

    return (
        <Container>
            <Header title="DADOS PESSOAIS"/>

            <h3>{user.name}</h3>

            <FormPersonal />

            <BackButton />

            <button
                disabled={!isPersonalComplete}
                onClick={() => isPersonalComplete && navigate('/address')}
            >
                Continuar
            </button>

            {!isPersonalComplete && (
                <p style={{ color: 'red', marginTop: '10px' }}>
                    Preencha CPF, data de nascimento e telefone para continuar.
                </p>
            )}

        </Container>
    );
}