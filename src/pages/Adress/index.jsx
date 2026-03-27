import {useContext} from 'react'
import { UserContext } from '../../contexts/UserContext'
import { Container } from './styled'
import Header from '../../components/Header'    
import FormAddress from '../../components/FormAdress/formAdress'
import BackButton from '../../components/BackButton';
import { useNavigate } from 'react-router-dom'

export default function Contact() {

    const { user } = useContext(UserContext)
    const navigate = useNavigate()
    const isAddressComplete = Boolean(user.street && user.number && user.cep && user.state);

    return (
        <Container>
            <Header title="ENDEREÇO"/>
        
            <h3>{user.name}</h3>

            <FormAddress/>

            <BackButton />

            <button
                disabled={!isAddressComplete}
                onClick={() => isAddressComplete && navigate('/finish')}
            >
                Continuar
            </button>

            {!isAddressComplete && (
                <p style={{ color: 'red', marginTop: '10px' }}>
                    Preencha todos os campos de endereço para continuar.
                </p>
            )}

        </Container>
    )

}