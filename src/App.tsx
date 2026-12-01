// Seitenwahl anhand der Hash-Route.
import { useEffect } from 'react';
import { useRoute } from './router';
import { useProgress } from './store/progress';
import { HomePage } from './pages/HomePage';
import { ChapterPage, CoursePage, LevelPage } from './pages/CoursePages';
import { LessonPage } from './pages/LessonPage';
import { ReviewPage, SessionPage, TestPage, TestResultPage } from './pages/ReviewTestPages';
import { LearnedPage, WordsPage } from './pages/LearnedPage';
import { SettingsPage } from './pages/SettingsPage';
import { HelpPage } from './pages/HelpPage';
import { TheoryListPage, TheoryTopicPage } from './pages/TheoryPages';
import { NotFound } from './pages/NotFound';
import { SpeechNotice } from './ui/Speak';
import { initSpeech } from './ui/speech';

export default function App() {
  const route = useRoute();
  const font = useProgress((s) => s.settings.font);

  useEffect(() => {
    document.documentElement.dataset.font = font;
  }, [font]);

  // Stimmen des Geräts früh laden (für den Lautsprecher-Knopf).
  useEffect(() => {
    initSpeech();
  }, []);

  // Bei jedem Seitenwechsel nach oben scrollen.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route.path]);

  const [a, b, c] = route.segments;
  let page;
  if (!a) page = <HomePage />;
  else if (a === 'kurs' && !b) page = <CoursePage />;
  else if (a === 'kurs' && b) page = <LevelPage levelId={b} />;
  else if (a === 'kapitel' && b) page = <ChapterPage chapterId={b} />;
  else if (a === 'lektion' && b) page = <LessonPage lessonId={b} />;
  else if (a === 'wiederholen' && !b) page = <ReviewPage />;
  else if (a === 'wiederholen' && b === 'sitzung') page = <SessionPage kind="review" />;
  else if (a === 'test' && !b) page = <TestPage />;
  else if (a === 'test' && b === 'sitzung') page = <SessionPage kind="test" />;
  else if (a === 'test' && b === 'ergebnis' && c) page = <TestResultPage id={c} />;
  else if (a === 'grammatik' && !b) page = <TheoryListPage />;
  else if (a === 'grammatik' && b) page = <TheoryTopicPage topicId={b} fromLesson={route.query.get('lektion') ?? undefined} />;
  else if (a === 'lernstand' && !b) page = <LearnedPage />;
  else if (a === 'lernstand' && b === 'woerter') page = <WordsPage />;
  else if (a === 'einstellungen') page = <SettingsPage />;
  else if (a === 'hilfe') page = <HelpPage />;
  else page = <NotFound />;

  return (
    <div className="min-h-dvh bg-bg">
      {page}
      <SpeechNotice />
    </div>
  );
}
