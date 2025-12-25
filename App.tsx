
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import CourseOutline from './components/CourseOutline';
import LessonView from './components/LessonView';
import GeminiTutor from './components/GeminiTutor';
import { COURSE_OUTLINE } from './constants';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [currentLesson, setCurrentLesson] = useState<{ id: string; title: string } | null>(null);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const totalParts = COURSE_OUTLINE.reduce((acc, curr) => acc + curr.parts.length, 0);
    const newProgress = Math.round((completedLessons.length / totalParts) * 100);
    setProgress(newProgress);
  }, [completedLessons]);

  const handleStartLesson = (id: string, title: string) => {
    setCurrentLesson({ id, title });
    setActiveTab('lesson');
  };

  const handleLessonComplete = (lessonId: string) => {
    if (!completedLessons.includes(lessonId)) {
      setCompletedLessons(prev => [...prev, lessonId]);
    }
    setActiveTab('home');
    setCurrentLesson(null);
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab} progress={progress}>
      {activeTab === 'home' && (
        <CourseOutline 
          onStartLesson={handleStartLesson} 
          completedLessons={completedLessons} 
        />
      )}
      
      {activeTab === 'lesson' && currentLesson && (
        <LessonView 
          lessonId={currentLesson.id}
          lessonTitle={currentLesson.title}
          onBack={() => { setActiveTab('home'); setCurrentLesson(null); }}
          onComplete={handleLessonComplete}
        />
      )}

      {activeTab === 'tutor' && (
        <GeminiTutor />
      )}
    </Layout>
  );
};

export default App;
