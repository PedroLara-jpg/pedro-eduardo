import styled from 'styled-components'

export const Container = styled.div`
  text-align: center;
  margin: 10px;
`

export const Button = styled.button`
  margin-top: 15px;
  padding: 10px 20px;
  width: 200px;

  background-color: #d9d9d9;
  border: none;
  border-radius: 10px;

  font-size: 18px;
  font-weight: bold;
  color: #444;

  cursor: pointer;

  &:hover {
    background-color: #c0c0c0;
  }

  &:disabled {
    background-color: #eee;
    cursor: not-allowed;
  }
`