import { useContext } from 'react';
import { UserContext } from '../../contexts/UserContext';
import { TableContainer } from './styled';

export default function DataUser() {
  const { user } = useContext(UserContext);

  const formatCPF = (cpf) => {
    if (!cpf) return '-';
    return cpf.replace(/\D/g, '').replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  };

  const formatPhone = (phone) => {
    if (!phone) return '-';
    return phone.replace(/\D/g, '').replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
  };

  const formatDate = (date) => {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('pt-BR');
  };

  return (
    <TableContainer>
      <table>
        <tbody>
          <tr>
            
            <td><strong>Nome:</strong></td>
            <td>{user.name || '-'}</td>
          </tr>
          <tr>
            <td><strong>CPF:</strong></td>
            <td>{user.cpf ? formatCPF(user.cpf) : '-'}</td>
          </tr>
          <tr>
            <td><strong>Data de Nascimento:</strong></td>
            <td>{user.birth ? formatDate(user.birth) : '-'}</td>
          </tr>
          <tr>
            <td><strong>Telefone:</strong></td>
            <td>{user.phone ? formatPhone(user.phone) : '-'}</td>
          </tr>
          <tr>
            <td><strong>Rua:</strong></td>
            <td>{user.street || '-'}</td>
          </tr>
          <tr>
            <td><strong>Número:</strong></td>
            <td>{user.number || '-'}</td>
          </tr>
          <tr>
            <td><strong>CEP:</strong></td>
            <td>{user.cep || '-'}</td>
          </tr>
          <tr>
            <td><strong>Estado:</strong></td>
            <td>{user.state || '-'}</td>
          </tr>
        </tbody>
      </table>
    </TableContainer>
  );
}
