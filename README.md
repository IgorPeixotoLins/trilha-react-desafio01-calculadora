# Calculadora de Performance (React + TypeScript)

## 🎯 Sobre o Projeto
Este projeto foi desenvolvido como um desafio técnico da trilha de React. O objetivo principal foi criar uma calculadora funcional e altamente performática, utilizando React, TypeScript e Vite, focando em boas práticas de componentização e um estado previsível.

> *Nota: Este projeto é um fork de um desafio de aprendizado, onde realizei a implementação lógica, tipagem e refatoração para adequá-lo aos padrões de Clean Code.*

## 🚀 Desafios Técnicos Resolvidos
* **Gerenciamento de Estado:** Implementação de uma arquitetura que isola a lógica de cálculo da camada visual (UI), facilitando testes e manutenção.
* **Tipagem Estática:** Uso avançado de interfaces TypeScript para garantir a integridade dos dados durante operações matemáticas e evitar erros em tempo de execução.
* **Clean Code:** Aplicação de princípios de componentização para garantir que cada botão e função da calculadora possuísse uma responsabilidade única.

<div align="center">
  <img src="src/assets/Captura%20de%20tela%202026-06-30%20201209.png" width="400px" />
</div>

## 🛠 Tecnologias Utilizadas
- [React](https://reactjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Styled Components](https://styled-components.com/)

## 📈 Lições Aprendidas
O maior desafio foi garantir que a precisão dos números decimais fosse mantida durante as operações consecutivas. A solução foi criar uma função de tratamento de estados que gerencia a entrada de strings e a conversão numérica de forma segura, garantindo que o usuário tenha uma experiência fluida.

---
## 💻 Como rodar o projeto
1. Clone este repositório: `git clone https://github.com/IgorPeixotoLins/trilha-react-desafio01-calculadora.git`
2. Instale as dependências: `npm install`
3. Inicie o projeto: `npm run dev`
