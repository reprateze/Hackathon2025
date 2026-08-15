import styled from 'styled-components';

export const Root = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  background: linear-gradient(159.02deg, rgb(15, 18, 59) 14.25%, rgb(9, 13, 46) 56.45%, rgb(2, 5, 21) 86.14%);
  overflow: hidden;
  font-family: 'Roboto', sans-serif;
`;

export const LeftPanel = styled.div`
  width: 50%;
  height: 100vh;
  overflow: hidden;
  padding: 0;
  margin: 0;
  display: flex;
`;


export const LoginImage = styled.img`
  flex: 1;
  width: 100%;
  object-fit: cover;
  display: block;
  border: none;
  margin: 0;
  padding: 0;
`;

export const LeftText = styled.h2`
  font-size: 1.4rem;
  letter-spacing: 1px;
  color: #fff;
  text-align: center;
  text-shadow: 0 0 6px rgba(255, 255, 255, 0.1);
`;

export const RightPanel = styled.div`
  width: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(4px);
`;

export const FormContainer = styled.div`
  width: 100%;
  max-width: 400px;
  background-color: #0c0c2c;
  padding: 40px 32px;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.5);
`;

export const Title = styled.h1`
  font-size: 1.8rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 0;
`;

export const Subtitle = styled.p`
  font-size: 0.95rem;
  color: #dcdcdc;
  margin-bottom: 10px;
`;

export const StyledInput = styled.div`
  .MuiInputBase-root {
    background-color: #0f0f3d;
    border: 1px solid #4e4e8c;
    border-radius: 28px;
    color: #fff;
  }

  .MuiOutlinedInput-notchedOutline {
    border: none;
  }

  .MuiInputLabel-root {
    color: #a3a3c2;
  }

  .Mui-focused .MuiOutlinedInput-notchedOutline {
    border: 1px solid #4e4e8c;
  }

  input:-webkit-autofill {
    box-shadow: 0 0 0px 1000px #0f0f3d inset;
    -webkit-text-fill-color: #fff;
    transition: background-color 5000s ease-in-out 0s;
  }

  input:-webkit-autofill:focus {
    box-shadow: 0 0 0px 1000px #0f0f3d inset;
    -webkit-text-fill-color: #fff;
  }
`;

export const SwitchRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: -12px;
`;

export const StyledButton = styled.button`
  margin-top: 8px;
  background-color: #0f0f3d;
  color: #fff;
  font-weight: 600;
  padding: 10px 0;
  border-radius: 12px;
  text-transform: uppercase;
  border: none;
  cursor: pointer;

  &:hover {
    background-color: #4e4e8c;
  }
`;

export const ErrorText = styled.p`
  color: #ff6b6b;
  font-size: 0.9rem;
  margin-top: -8px;
  margin-bottom: 8px;
  text-align: center;
`;
