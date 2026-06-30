import styled from 'styled-components';

export const ButtonContainer = styled.button`
    padding: 20px;
    border: 0;
    border-radius: 8px;
    font-size: 24px;
    font-weight: 700;
    flex: 1 1 0px;
    transition: all 0.2s ease;
    cursor: pointer;

    background-color: ${({ $variant }) => {
        switch ($variant) {
            case 'equals': return '#F59E0B';
            case 'op': return '#475569';
            case 'clear': return '#94A3B8';
            default: return '#334155';
        }
    }};
        color: ${({ $variant }) => {
        return $variant === 'clear' ? '#0F172A' : '#FFFFFF';
    }};
    &:hover {
                filter: brightness(1.2);
            }
    &:active {
                filter: brightness(0.9);
            }
`