import { Key } from "./Key";

interface CharacterKeyProps {
  label: string;
  onClick?: () => void;
  isUppercase?: boolean;
}

export const CharacterKey = ({
  label,
  onClick,
  isUppercase,
}: CharacterKeyProps) => {
  return (
    <Key
      key={label}
      label={isUppercase ? label.toUpperCase() : label}
      onClick={onClick}
    />
  );
};
