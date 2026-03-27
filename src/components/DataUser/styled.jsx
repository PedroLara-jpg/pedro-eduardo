import styled from 'styled-components';

export const TableContainer = styled.div`
  position: fixed;
  top: 20px;
  right: 20px;
  background: white;
  border: 1px solid #ccc;
  padding: 10px;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  max-width: 300px;
  

  table {
    width: 100%;
    border-collapse: collapse;
  }

  td {
    padding: 4px 8px;
    border-bottom: 1px solid #eee;
  }

  td:first-child {
    font-weight: bold;
    width: 40%;
  }

  td:last-child {
    text-align: left;
  }
`;
