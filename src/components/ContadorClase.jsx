import React, { Component } from "react";
import styled from "styled-components";

const Contenedor = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 30px;
`;

const Titulo = styled.h2`
  margin-bottom: 20px;
`;

const ContadorBox = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
`;

const Numero = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background-color: #222;
  color: white;
  font-size: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const BotonMenos = styled.button`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  font-size: 24px;
  background-color: white;
  color: black;
  border: 2px solid black;
  cursor: pointer;

  &:hover {
    background-color: #f0f0f0;
  }
`;

const BotonMas = styled.button`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  font-size: 24px;
  background-color: #222;
  color: white;
  border: none;
  cursor: pointer;

  &:hover {
    background-color: #444;
  }
`;

class ContadorClase extends Component {
  state = { contador: 0 };

  incrementar = () => {
    this.setState({ contador: this.state.contador + 1 });
  };

  decrementar = () => {
    this.setState({ contador: this.state.contador - 1 });
  };

  render() {
    return (
      <Contenedor>
        <Titulo>Contador Clase</Titulo>
        <ContadorBox>
          <BotonMenos onClick={this.decrementar}>−</BotonMenos>
          <Numero>{this.state.contador}</Numero>
          <BotonMas onClick={this.incrementar}>+</BotonMas>
        </ContadorBox>
      </Contenedor>
    );
  }
}

export default ContadorClase;
