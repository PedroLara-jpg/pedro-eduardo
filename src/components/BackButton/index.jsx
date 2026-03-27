import { useNavigate } from "react-router-dom";
import styled from "styled-components";


const Button = styled.button`
  margin: 15px 0;
  padding: 10px 20px;
  border-radius: 8px;
  border: none;
  background-color: #d9d9d9;
  font-weight: bold;
  cursor: pointer;

  &:hover {
    background-color: #c0c0c0;
  }
`;

export default function BackButton() {
  const navigate = useNavigate();

  function handleBack() {
    navigate(-1); 
  }

  return (
    <Button onClick={handleBack}>
      Voltar
    </Button>
  );
}