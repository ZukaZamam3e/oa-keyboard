import { Box, Button, IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

interface SKSpecialKeysProps {
  onSpaceClick?: () => void;
  onBackspaceClick?: () => void;
  onClearClick?: () => void;
}

export const SKSpecialKeys = ({
  onSpaceClick,
  onBackspaceClick,
  onClearClick,
}: SKSpecialKeysProps) => {
  const sxRowKeys = {
    width: "100%",
    display: "grid",
    columnGap: "var(--grid-gap)",
    rowGap: "var(--grid-gap)",
    paddingTop: "var(--grid-gap)",
    gridTemplateColumns: `repeat(7, 1fr)`,
  };

  const sxSpaceKey = {
    height: "var(--key-height)",
    fontSize: "var(--key-font-size)",
    gridColumn: "span 5",
  };

  const sxKey = {
    height: "var(--key-height)",
    fontSize: "var(--key-font-size)",
  };

  const sxClearKey = {
    ...sxKey,
    backgroundColor: "#d32f2f",
    color: "white",
    borderRadius: 1,
    "&:hover": {
      backgroundColor: "#d32f2f",
    },
    "&:active": {
      backgroundColor: "#d32f2f",
    },
    "& svg": {
      fontSize: "var(--key-font-size)",
    },
  };

  const sxBackspaceKey = {
    ...sxKey,
    backgroundColor: "#ff9800",
    color: "white",
    "& svg": {
      fontSize: "var(--key-font-size)",
    },
  };

  return (
    <Box sx={{ width: "100%" }}>
      <div style={sxRowKeys}>
        <IconButton sx={sxClearKey} onClick={onClearClick}>
          <DeleteIcon />
        </IconButton>
        <Button style={sxSpaceKey} variant="outlined" onClick={onSpaceClick}>
          SPACE
        </Button>
        <Button
          style={sxBackspaceKey}
          variant="contained"
          onClick={onBackspaceClick}
        >
          ←
        </Button>
      </div>
    </Box>
  );
};
