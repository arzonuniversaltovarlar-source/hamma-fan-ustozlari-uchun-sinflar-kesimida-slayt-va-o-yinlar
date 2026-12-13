import React, { useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { getTopicById } from '../data';
import { GameRunner } from '../games/GameRunner';
import { GradeLevel } from '../types/curriculum';
import { buildTopicFromCustom } from '../utils/customTopicBuilder';

export const GamePage: React.FC = () => {
  const { subjectId, grade: gradeParam, topicId, gameId } = useParams<{
    subjectId: string;
    grade: string;
    topicId: string;
    gameId: string;
  }>();
  const navigate = useNavigate();
  const { customTopics, recordGameResult, t } = useApp();

  const gradeNum = Number(gradeParam);
  const grade = (Number.isInteger(gradeNum) && gradeNum >= 0 && gradeNum <= 9 ? gradeNum : 1) as GradeLevel;

  const customAsTopics = useMemo(
    () => customTopics.map(buildTopicFromCustom),
    [customTopics]
  );

  const topic = getTopicById(topicId ?? '', customAsTopics);
  const gameIndex = topic?.games.findIndex((g) => g.id === gameId) ?? -1;
  const game = gameIndex >= 0 && topic ? topic.games[gameIndex] : undefined;

  if (!topic || !game) {
    return (
      <main className="mx-auto max-w-[900px] px-4 py-10 text-center">
        <Link to="/" className="font-heading text-lg font-bold underline">
          {t.nav.allSubjects}
        </Link>
      </main>
    );
  }

  const nextGame =
    gameIndex + 1 < topic.games.length ? topic.games[gameIndex + 1] : undefined;

  const backToGamesUrl = `/subject/${subjectId}/grade/${grade}/topic/${topic.id}?tab=games`;

  return (
    <GameRunner
      key={`${topic.id}-${game.id}`}
      game={game}
      grade={grade}
      hasNextGame={Boolean(nextGame)}
      onComplete={(stars) => {
        recordGameResult(topic.id, game.id, stars, topic.games.length);
      }}
      onNextGame={() => {
        if (nextGame) {
          navigate(`/subject/${subjectId}/grade/${grade}/topic/${topic.id}/game/${nextGame.id}`);
        } else {
          navigate(backToGamesUrl);
        }
      }}
      onExit={() => navigate(backToGamesUrl)}
    />
  );
};
