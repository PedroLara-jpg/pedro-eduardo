import {useContext} from 'react'
import { UserContext } from '../../contexts/UserContext'
import { Container } from './styled'
import Header from '../../components/Header'
import BackButton from '../../components/BackButton'
import DataUser from '../../components/DataUser'

export default function Contact() {

    const { user } = useContext(UserContext)
    return (
        <Container>
            <Header title="CADASTRO CONCLUÍDO"/>
          
            <h3>{user.name}</h3>
            <p>Todos os seus dados foram salvos.</p>
        </Container>
    )

}