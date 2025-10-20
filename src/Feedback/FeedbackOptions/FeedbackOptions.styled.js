import styled from '@emotion/styled';

export const Buttons = styled.div`
  width: 200px;
  display: flex;
  justify-content: space-between;
`;

export const Button = styled.button`
  width: 60px;
  background-color: white;
  border: 1px solid #b6b6b699;
  cursor: pointer;
  box-shadow: rgb(0 0 0 / 55%) 2px 2px 1px 0px;
  &:active {
    transform: scale(1.05);
  }
`;
