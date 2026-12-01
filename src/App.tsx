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

  // Deutsche Stimme des Geräts früh laden (für den Lautsprecher-Knopf).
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
  else if (a === 'dersler' && !b) page = <CoursePage />;
  else if (a === 'dersler' && b) page = <LevelPage levelId={b} />;
  else if (a === 'bolum' && b) page = <ChapterPage chapterId={b} />;
  else if (a === 'ders' && b) page = <LessonPage lessonId={b} />;
  else if (a === 'tekrar' && !b) page = <ReviewPage />;
  else if (a === 'tekrar' && b === 'oturum') page = <SessionPage kind="review" />;
  else if (a === 'test' && !b) page = <TestPage />;
  else if (a === 'test' && b === 'oturum') page = <SessionPage kind="test" />;
  else if (a === 'test' && b === 'sonuc' && c) page = <TestResultPage id={c} />;
  else if (a === 'konular' && !b) page = <TheoryListPage />;
  else if (a === 'konular' && b) page = <TheoryTopicPage topicId={b} fromLesson={route.query.get('ders') ?? undefined} />;
  else if (a === 'ogrendiklerim' && !b) page = <LearnedPage />;
  else if (a === 'ogrendiklerim' && b === 'kelimeler') page = <WordsPage />;
  else if (a === 'ayarlar') page = <SettingsPage />;
  else if (a === 'yardim') page = <HelpPage />;
  else page = <NotFound />;

  return (
    <div className="min-h-dvh bg-bg">
      {page}
      <SpeechNotice />
    </div>
  );
}
