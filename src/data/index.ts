import { GradeLevel, SubjectId, TopicData } from '../types/curriculum';
import { SUBJECTS, getSubjectMeta } from './subjects';
import { numbersZeroTopic } from './math/numbers-0';
import { digitWritingTopic } from './math/digit-writing';
import { additionSubtractionTopic } from './math/addition-subtraction';
import { multiplicationDivisionTopic } from './math/multiplication-division';
import { compareOperationsTopic } from './math/compare-operations';
import { shapesBasicTopic } from './math/shapes-basic';
import { geometryPerimeterAreaTopic } from './math/geometry-perimeter-area';
import { fractionsProTopic } from './math/fractions-pro';
import { algebraGeometryTopic } from './math/algebra-geometry';
import { mathArcadeTopic } from './math/math-arcade';
import { uzbekLetterWritingTopic } from './ona-tili/letter-writing';
import { vowelsConsonantsTopic } from './ona-tili/vowels-consonants';
import { synonymsAntonymsHomonymsTopic } from './ona-tili/synonyms-antonyms-homonyms';
import { partsOfSpeechTopic } from './ona-tili/parts-of-speech';
import { subjectPredicateTopic } from './ona-tili/subject-predicate';
import { syntaxStyleTopic } from './ona-tili/syntax-style';
import { fairyTalesTopic } from './reading/fairy-tales';
import { literatureAnalysisTopic } from './reading/literature-analysis';
import { computerPartsTopic } from './informatics/computer-parts';
import { algorithmsSecurityTopic } from './informatics/algorithms-security';
import { russianAlphabetTopic } from './russian/alphabet';
import { russianLetterWritingTopic } from './russian/letter-writing';
import { russianG2SchoolFamilyTopic } from './russian/g2-school-family';
import { russianG2HealthLifeTopic } from './russian/g2-health-life';
import { russianG2HolidaysAnimalsTopic } from './russian/g2-holidays-animals';
import { russianG2TalesHomelandTopic } from './russian/g2-tales-homeland';
import { russianDialogsTopic } from './russian/everyday-dialogs';
import { russianGrammarTopic } from './russian/grammar-syntax';
import { englishAlphabetTopic } from './english/alphabet';
import { englishLetterWritingTopic } from './english/letter-writing';
import { englishPresentTopic } from './english/present-daily';
import { englishUpperTopic } from './english/tenses-syntax';
import { livingNatureTopic } from './science/living-nature';
import { earthSpaceTopic } from './science/earth-space';
import { substancesTopic } from './chemistry/substances';
import { atomsPeriodicTopic } from './chemistry/atoms-periodic';
import { chemicalEquationsTopic } from './chemistry/chemical-equations';
import { motionSpeedTopic } from './physics/motion-speed';
import { energyCircuitsTopic } from './physics/energy-circuits';
import { solarSystemPlanetsTopic } from './astronomy/solar-system-planets';
import { galaxiesCometsTopic } from './astronomy/galaxies-comets';
import { COMING_SOON_TOPICS } from './comingSoonTopics';

export const READY_TOPICS: TopicData[] = [
  numbersZeroTopic,
  digitWritingTopic,
  additionSubtractionTopic,
  multiplicationDivisionTopic,
  compareOperationsTopic,
  shapesBasicTopic,
  geometryPerimeterAreaTopic,
  fractionsProTopic,
  algebraGeometryTopic,
  mathArcadeTopic,
  uzbekLetterWritingTopic,
  vowelsConsonantsTopic,
  synonymsAntonymsHomonymsTopic,
  partsOfSpeechTopic,
  subjectPredicateTopic,
  syntaxStyleTopic,
  fairyTalesTopic,
  literatureAnalysisTopic,
  computerPartsTopic,
  algorithmsSecurityTopic,
  russianAlphabetTopic,
  russianLetterWritingTopic,
  russianG2SchoolFamilyTopic,
  russianG2HealthLifeTopic,
  russianG2HolidaysAnimalsTopic,
  russianG2TalesHomelandTopic,
  russianDialogsTopic,
  russianGrammarTopic,
  englishAlphabetTopic,
  englishLetterWritingTopic,
  englishPresentTopic,
  englishUpperTopic,
  livingNatureTopic,
  earthSpaceTopic,
  substancesTopic,
  atomsPeriodicTopic,
  chemicalEquationsTopic,
  motionSpeedTopic,
  energyCircuitsTopic,
  solarSystemPlanetsTopic,
  galaxiesCometsTopic,
];

export const ALL_BUILT_IN_TOPICS: TopicData[] = [
  ...READY_TOPICS,
  ...COMING_SOON_TOPICS,
];

export function getTopicsForSubjectAndGrade(
  subjectId: SubjectId,
  grade: GradeLevel,
  extraTopics: TopicData[] = []
): TopicData[] {
  const all = [...extraTopics, ...ALL_BUILT_IN_TOPICS];
  return all
    .filter((t) => t.subjectId === subjectId && t.grades.includes(grade))
    .sort((a, b) => {
      if (a.status !== b.status) return a.status === 'ready' ? -1 : 1;
      return 0;
    });
}

export function getTopicById(
  topicId: string,
  extraTopics: TopicData[] = []
): TopicData | undefined {
  return [...extraTopics, ...ALL_BUILT_IN_TOPICS].find((t) => t.id === topicId);
}

export { SUBJECTS, getSubjectMeta };
