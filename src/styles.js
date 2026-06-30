import styled from 'styled-components';

export const Container = styled.div`
    width: 100%;
    height: 100vh;
    background-color: #0F172A;
    display: flex;
    align-items: center;
    justify-content: center;
`


export const Content = styled.div`
    background-color: #1E293B;
    width: 90%;
    max-width: 350px;
    border-radius: 16px;
    box-shadow:0px 10px 25px rgba(0, 0, 0, 0.4);
    overflow: hidden;
    padding: 4px;
    overflow: hidden;
`

export const Row = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: stretch;
    width: 100%;
    gap: 4px;
    margin-top: 4px;
`

export const Column = styled.div`
    display:flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
`