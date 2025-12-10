import { Button as MuiButton } from '@mui/material';
import type { ButtonProps } from '@mui/material';

interface Props extends ButtonProps {
  label: string;
}

const Button = ({ label, ...props }: Props) => {
  return <MuiButton {...props}>{label}</MuiButton>;
};

export default Button;
