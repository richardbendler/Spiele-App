// Viele Kartentexte beginnen mit einem Vorspann wie „Regel:“ oder „Mini-Competition:“.
// In den Spielen steht die Kategorie schon daneben, deshalb wird er für die Anzeige entfernt.
export const REDUNDANT_PREFIX = /^(Regel|Rule|Abstimmung|Vote|Kategorie|Category|Challenge|Chug|Mutprobe|Herausforderung|Mini-[Cc]ompetition|Battle|High Stakes|Spicy Match|1v1|Schätzen|Estimate|Erklären|Explain|Quiz|Reimrunde|Rhyme round|Shot|Solo [Mm]ime|Team [Cc]harades|Fake News)\s*:\s*/;

export const stripRedundantPrefix = (text) => {
  if (typeof text !== 'string') return '';
  const stripped = text
    .replace(REDUNDANT_PREFIX, '')
    // Duellkarten bekommen „Duell: A gegen B — “ vorangestellt, danach steht oft noch ein Vorspann
    .replace(/(—\s*)(Mini-[Cc]ompetition|1v1|Challenge|Battle|High Stakes|Spicy Match|Herausforderung)\s*:\s*/, '$1');
  return stripped.length > 0 ? stripped.charAt(0).toUpperCase() + stripped.slice(1) : text;
};
