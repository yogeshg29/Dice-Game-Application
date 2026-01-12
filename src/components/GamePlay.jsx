import RoleDice from "./RoleDice";
import Score from "./Score";
import SelectNum from "./SelectNum";
import { useState } from "react";
import styled from "styled-components";
import { Button, OutlineButton } from "../styled/Button";
import Rules from "./Rules";


const GamePlay = () => {
  const [totalScore, setTotalScore] = useState(0);
  const [selectedNumber, setSelectedNumber] = useState();
  const [currentDice, setCurrentDice] = useState(1);
  const [error, setError] = useState("");
  const [showRules,setShowRules] = useState(false);

  const generateRandomNumber = (min, max) =>
    Math.floor(Math.random() * (max - min + 1)) + min;

  const rollDice = () => {
    if (!selectedNumber) {
      setError("You have not selected any number");
      return;
    }

    setError("");
    const randomNumber = generateRandomNumber(1, 6);
    setCurrentDice(randomNumber);

    if (selectedNumber === randomNumber) {
      setTotalScore((prev) => prev + randomNumber);
    } else {
      setTotalScore((prev) => prev - 2);
    }

    setSelectedNumber(undefined);
  };

  const resetGame = () => {
    setTotalScore(0);
    setSelectedNumber(undefined);
  setCurrentDice(1);
  setError("");
    
  };

  return (
    <MainContainer>
      <div className="top_section">
        <Score totalScore={totalScore} />
        <SelectNum
          error={error}
          setError={setError}
          selectedNumber={selectedNumber}
          setSelectedNumber={setSelectedNumber}
        />
      </div>

      <RoleDice currentDice={currentDice} rollDice={rollDice} />

      <div className="btns">
        <OutlineButton onClick={resetGame}>Reset</OutlineButton>
        <Button onClick={() => setShowRules((prev) => !prev)}>
          {showRules ? "Hide": "Show"} Rules</Button>
      </div>
      {showRules && <Rules />}

     
    </MainContainer>
  );
};

export default GamePlay;

const MainContainer = styled.div`
  padding-top: 70px;

  .top_section {
    display: flex;
    justify-content: space-around;
    align-items: end;
  }

 .btns{
  display: flex;
  margin-top: 40px;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
 }
`;
