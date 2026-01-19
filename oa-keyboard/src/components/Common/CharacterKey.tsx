import { Key } from "./Key";

interface CharacterKeyProps {
  label: string;
  onClick?: () => void;
  isUppercase?: boolean;
  variant?: "outlined" | "contained";
  backgroundColor?: string;
  color?: string;
}

export const CharacterKey = ({
  label,
  onClick,
  isUppercase,
  variant = "outlined",
  backgroundColor = "black",
  color = "white",
}: CharacterKeyProps) => {
  return (
    <Key
      key={label}
      label={isUppercase ? label.toUpperCase() : label}
      onClick={onClick}
      variant={variant}
      backgroundColor={backgroundColor}
      color={color}
    />
  );
};
