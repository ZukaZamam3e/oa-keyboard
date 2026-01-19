import { useState } from "react";
import { CharacterKey } from "../Common/CharacterKey";
import { Box, IconButton } from "@mui/material";
import { MessageDisplay } from "../Common/MessageDisplay";
import { SKSpecialKeys } from "./SKSpecialKeys";
import NumbersIcon from "@mui/icons-material/Numbers";
import AbcIcon from "@mui/icons-material/Abc";

export const SimpleKeyboard = () => {
  const [message, setMessage] = useState("");
  const [cursorPosition, setCursorPosition] = useState(0);
  const [showNumpad, setShowNumpad] = useState(false);

  const abcFirstRowKeys = ["a", "b", "c", "d", "e", "f", "g"];
  const abcSecondRowKeys = ["h", "i", "j", "k", "l", "m", "n"];
  const abcThirdRowKeys = ["o", "p", "q", "r", "s", "t", "u"];
  const abcFourthRowKeys = [" ", "v", "w", "x", "y", "z", "numpad"];

  const numpadFirstRowKeys = [" ", " ", "1", "2", "3", " ", " "];
  const numpadSecondRowKeys = [" ", " ", "4", "5", "6", " ", " "];
  const numpadThirdRowKeys = [" ", " ", "7", "8", "9", " ", " "];
  const numpadFourthRowKeys = [" ", " ", " ", "0", " ", " ", "abc"];

  const characterKeys = [
    { type: "first", keys: abcFirstRowKeys, backgroundColor: "#6a8851ff" },
    { type: "second", keys: abcSecondRowKeys, backgroundColor: "#e4d01cff" },
    { type: "third", keys: abcThirdRowKeys, backgroundColor: "#647d91" },
    { type: "fourth", keys: abcFourthRowKeys, backgroundColor: "#b24a49" },
  ];

  const numpadKeys = [
    { type: "first", keys: numpadFirstRowKeys, backgroundColor: "#6a8851ff" },
    { type: "second", keys: numpadSecondRowKeys, backgroundColor: "#e4d01cff" },
    { type: "third", keys: numpadThirdRowKeys, backgroundColor: "#647d91" },
    { type: "fourth", keys: numpadFourthRowKeys, backgroundColor: "#b24a49" },
  ];

  const sxRowKeys = {
    width: "100%",
    display: "grid",
    columnGap: "var(--grid-gap)",
    rowGap: "var(--grid-gap)",
    paddingTop: "var(--grid-gap)",
  };

  const sxNumPadKey = {
    height: "var(--key-height)",
    fontSize: "var(--key-font-size)",
    backgroundColor: "#26a69a",
    color: "white",
    borderRadius: 1,
    "&:hover": {
      backgroundColor: "#26a69a",
    },
    "&:active": {
      backgroundColor: "#26a69a",
    },
    "& svg": {
      fontSize: "var(--key-font-size)",
    },
  };

  const onKeyClick = (key: string) => {
    const finalKey = key.toUpperCase();
    setMessage(
      (prev) =>
        prev.slice(0, cursorPosition) + finalKey + prev.slice(cursorPosition)
    );
    setCursorPosition((prev) => prev + 1);
  };

  const onSpaceClick = () => {
    setMessage(
      (prev) => prev.slice(0, cursorPosition) + " " + prev.slice(cursorPosition)
    );
    setCursorPosition((prev) => prev + 1);
  };

  const onBackspaceClick = () => {
    if (cursorPosition > 0) {
      setMessage(
        (prev) => prev.slice(0, cursorPosition - 1) + prev.slice(cursorPosition)
      );
      setCursorPosition((prev) => prev - 1);
    }
  };

  const onNumpadClick = () => {
    setShowNumpad(true);
  };

  const onABCClick = () => {
    setShowNumpad(false);
  };

  const onClearClick = () => {
    setMessage("");
    setCursorPosition(0);
  };

  const showKey = (key: string, row: any) => {
    switch (key) {
      case " ":
        return <div></div>;
      case "abc":
        return (
          <IconButton sx={sxNumPadKey} onClick={onABCClick}>
            <AbcIcon />
          </IconButton>
        );
      case "numpad":
        return (
          <IconButton sx={sxNumPadKey} onClick={onNumpadClick}>
            <NumbersIcon />
          </IconButton>
        );
      default:
        return (
          <CharacterKey
            key={key}
            label={key}
            onClick={() => onKeyClick(key)}
            isUppercase={true}
            variant="contained"
            backgroundColor={row.backgroundColor}
            color="black"
          />
        );
    }
  };

  const keys = showNumpad ? numpadKeys : characterKeys;

  const keyboard = (
    <div>
      {keys.map((row) => (
        <div
          key={row.type}
          style={{
            ...sxRowKeys,
            gridTemplateColumns: `repeat(${row.keys.length}, 1fr)`,
          }}
        >
          {row.keys.map((key) => showKey(key, row))}
        </div>
      ))}
    </div>
  );

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "100vw",
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      <MessageDisplay message={message} cursorPosition={cursorPosition} />
      {keyboard}
      <SKSpecialKeys
        onSpaceClick={onSpaceClick}
        onBackspaceClick={onBackspaceClick}
        onClearClick={onClearClick}
      />
    </Box>
  );
};
