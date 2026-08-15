import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  TextField,
  Typography,
  Switch,
} from '@mui/material';
import {
  Root,
  LeftPanel,
  RightPanel,
  FormContainer,
  Title,
  Subtitle,
  StyledInput,
  SwitchRow,
  StyledButton,
  ErrorText,
} from '../Login/LoginPageStyles';
import LoginImage from '../../../public/image/ImageLogin.png';

interface LoginPageProps {
  onLogin: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(true);

  const [lembrar, setLembrar] = useState(() => {
    return localStorage.getItem('lembrar') === 'true';
  });

  useEffect(() => {
    const lembrarSalvo = localStorage.getItem('lembrar');

    if (lembrarSalvo === 'true') {
      onLogin();
      navigate('/app');
    } else {
      setLoading(false); // Libera para renderizar a tela de login
    }
  }, [navigate, onLogin]);

  const handleSubmit = () => {
    if (email.trim() === 'adm@adm.com' && senha.trim() === '123') {
      setErro('');

      if (lembrar) {
        localStorage.setItem('lembrar', 'true');
      } else {
        localStorage.removeItem('lembrar');
      }

      onLogin();
      navigate('/home');
    } else {
      setErro('Usuário ou senha inválidos');
    }
  };

  if (loading) {
    return <div>Carregando...</div>; // Evita "piscada" da tela
  }

  return (
    <Root>
      <LeftPanel>
        <img src={LoginImage} alt="Imagem de login" />
      </LeftPanel>

      <RightPanel>
        <FormContainer>
          <Title>Login</Title>
          <Subtitle>Digite seu e-mail e senha para fazer login</Subtitle>

          <StyledInput>
            <TextField
              fullWidth
              label="E-mail"
              type="email"
              variant="outlined"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </StyledInput>

          <StyledInput>
            <TextField
              fullWidth
              label="Senha"
              type="password"
              variant="outlined"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
            />
          </StyledInput>

          <SwitchRow>
            <Switch
              checked={lembrar}
              onChange={(e) => {
                const isChecked = e.target.checked;
                setLembrar(isChecked);

                if (isChecked) {
                  localStorage.setItem('lembrar', 'true');
                } else {
                  localStorage.removeItem('lembrar');
                }
              }}
              color="primary"
              sx={{
                '& .MuiSwitch-switchBase.Mui-checked': { color: '#4e4e8c' },
                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: '#4e4e8c' },
              }}
            />
            <Typography style={{ color: '#ccc', fontSize: '0.9rem' }}>
              Lembre de mim
            </Typography>
          </SwitchRow>

          {erro && <ErrorText>{erro}</ErrorText>}

          <StyledButton onClick={handleSubmit}>Entrar</StyledButton>
        </FormContainer>
      </RightPanel>
    </Root>
  );
};

export default LoginPage;
