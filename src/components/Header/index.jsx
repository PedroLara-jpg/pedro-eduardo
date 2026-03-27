import React from "react"
import styled from "styled-components"
import { useNavigate } from 'react-router-dom'
import { useContext } from "react";
import { UserContext } from "../../contexts/UserContext";

const Container = styled.div`
    display: flex;
    position: relative;
    top: 0px;
    width: 100%;
    height: 120px;
    background-color: lightblue;
    align-items: center;
`

const Logo = styled.div`
    flex: 3;
    display: flex;
    width: 100%;
    justify-content: flex-start;
    padding-left: 30px;
    font-size: 32px;
    font-weight: bold;
    color: white;
`

const Nav = styled.nav`
    flex: 1;    
    display: flex;
    justify-content: space-around;
`

const NavItem = styled.a`
    font-size: 18px;
    font-weight: bold;
    color: white;
    cursor: pointer;

    &:hover {
        opacity: 0.7;
    }
`

function Header({ title }) {

  const { user } = useContext(UserContext);

  return (
    <header style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "20px"
    }}>
      
      <h1>{title}</h1>

     
      <h3>{user.name}</h3>

    </header>
  );
}

export default Header;