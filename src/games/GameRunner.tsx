import React, { useEffect, useState } from 'react';
import { TeamSetupScreen } from '../components/TeamSetupScreen';
import { useApp } from '../context/AppContext';
import { TeamSessionProvider, useTeamSession } from '../context/TeamSessionContext';
import { GameConfig, GameType, GradeLevel } from '../types/curriculum';
import { gameMusic } from '../utils/music';
import { BalloonPopGame } from './BalloonPopGame';
import { BuildHouseGame } from './BuildHouseGame';
import { CarRaceGame } from './CarRaceGame';
import { CompareOpsGame } from './CompareOpsGame';
import { DragSortGame } from './DragSortGame';
import { FractionPizzaGame } from './FractionPizzaGame';
import { MatchPairsGame } from './MatchPairsGame';
import { MemoryCardsGame } from './MemoryCardsGame';
import { MeteorBlastGame } from './MeteorBlastGame';
import { NumberBingoGame } from './NumberBingoGame';
import { PlanetOrderGame } from './PlanetOrderGame';
import { PutInOrderGame } from './PutInOrderGame';
import { QuizRaceGame } from './QuizRaceGame';
import { ReactionBalanceGame } from './ReactionBalanceGame';
import { RobotMazeGame } from './RobotMazeGame';
import { ScaleBalanceGame } from './ScaleBalanceGame';
import { SnakeQuizGame } from './SnakeQuizGame';
import { SpinWheelGame } from './SpinWheelGame';
import { StrokeWritingGame } from './StrokeWritingGame';
import { TeamBattleGame } from './TeamBattleGame';
import { TrueFalseSwipeGame } from './TrueFalseSwipeGame';
import { TugOfWarGame } from './TugOfWarGame';
import { WordBuilderGame } from './WordBuilderGame';

interface GameRunnerProps {
  game: GameConfig;
  grade: GradeLevel;
  hasNextGame: boolean;
  onComplete: (stars: number) => void;
  onNextGame: () => void;
  onExit: () => void;
}

const GameMusicController: React.FC<{ gameType: GameType; grade: GradeLevel }> = ({
  gameType,
  grade,
}) => {
  const { soundEnabled } = useApp();
  const teamSession = useTeamSession();
  const musicEnabled = teamSession?.musicEnabled ?? true;

  useEffect(() => {
    if (soundEnabled && musicEnabled) {
      gameMusic.start(gameType, grade);
    } else {
      gameMusic.stop();
    }
    return () => {
      gameMusic.stop();
    };
  }, [soundEnabled, musicEnabled, gameType, grade]);

  return null;
};

const ActiveGameSwitch: React.FC<GameRunnerProps> = (props) => {
  switch (props.game.type) {
    case 'quiz-race':
      return <QuizRaceGame {...props} />;
    case 'balloon-pop':
      return <BalloonPopGame {...props} />;
    case 'match-pairs':
      return <MatchPairsGame {...props} />;
    case 'memory-cards':
      return <MemoryCardsGame {...props} />;
    case 'drag-sort':
      return <DragSortGame {...props} />;
    case 'word-builder':
      return <WordBuilderGame {...props} />;
    case 'true-false':
      return <TrueFalseSwipeGame {...props} />;
    case 'put-in-order':
      return <PutInOrderGame {...props} />;
    case 'spin-wheel':
      return <SpinWheelGame {...props} />;
    case 'team-battle':
      return <TeamBattleGame {...props} />;
    case 'robot-maze':
      return <RobotMazeGame {...props} />;
    case 'fraction-pizza':
      return <FractionPizzaGame {...props} />;
    case 'car-race':
      return <CarRaceGame {...props} />;
    case 'tug-of-war':
      return <TugOfWarGame {...props} />;
    case 'snake-quiz':
      return <SnakeQuizGame {...props} />;
    case 'build-house':
      return <BuildHouseGame {...props} />;
    case 'stroke-writing':
      return <StrokeWritingGame {...props} />;
    case 'meteor-blast':
      return <MeteorBlastGame {...props} />;
    case 'number-bingo':
      return <NumberBingoGame {...props} />;
    case 'scale-balance':
      return <ScaleBalanceGame {...props} />;
    case 'reaction-balance':
      return <ReactionBalanceGame {...props} />;
    case 'compare-ops':
      return <CompareOpsGame {...props} />;
    case 'planet-order':
      return <PlanetOrderGame {...props} />;
  }
};

export const GameRunner: React.FC<GameRunnerProps> = (props) => {
  const [setupConfig, setSetupConfig] = useState<{ count: number; names: string[] } | null>(null);

  useEffect(() => {
    setSetupConfig(null);
    gameMusic.stop();
  }, [props.game.id]);

  if (!setupConfig) {
    return (
      <TeamSetupScreen
        game={props.game}
        grade={props.grade}
        onStart={(count, names) => setSetupConfig({ count, names })}
        onExit={props.onExit}
      />
    );
  }

  return (
    <TeamSessionProvider
      teamCount={setupConfig.count}
      teamNames={setupConfig.names}
      onChangeTeams={() => {
        gameMusic.stop();
        setSetupConfig(null);
      }}
    >
      <GameMusicController gameType={props.game.type} grade={props.grade} />
      <ActiveGameSwitch {...props} />
    </TeamSessionProvider>
  );
};
