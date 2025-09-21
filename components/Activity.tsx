import React, { useState, useEffect } from 'react';
// FIX: 'Competency' cannot be used as a value because it was imported using 'import type'.
import { Competency } from '../types';
import type { Activity as ActivityType, Question as QuestionType } from '../types';
import Question from './Question';
import { HomeIcon, ClipboardDocumentListIcon, LightBulbIcon } from './Icons';

interface ActivityProps {
  activity: ActivityType;
  activityNumber: number;
  onActivityComplete: (activityId: string, score: number, max: number, competency: Competency) => void;
  color: string;
}

const Activity: React.FC<ActivityProps> = ({ activity, activityNumber, onActivityComplete, color }) => {
  const [questionScores, setQuestionScores] = useState<{ [key: string]: number }>({});
  
  const totalMaxPoints = activity.questions ? activity.questions.reduce((sum, q) => sum + q.points, 0) : 0;

  useEffect(() => {
    if (activity.questions && Object.keys(questionScores).length === activity.questions.length) {
      // FIX: Operator '+' cannot be applied to types 'unknown' and 'unknown'. Added explicit types for the reduce function parameters to avoid type inference issues.
      const totalScore = Object.values(questionScores).reduce((sum: number, score: number) => sum + score, 0);
      onActivityComplete(activity.id, totalScore, totalMaxPoints, activity.competency);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionScores, activity.id, activity.competency, totalMaxPoints]);

  const handleQuestionAnswered = (questionId: string, score: number) => {
    setQuestionScores(prev => ({ ...prev, [questionId]: score }));
  };
  
  const getIcon = (competency: Competency) => {
    if(activity.isHomework) return <HomeIcon className="w-6 h-6 text-white"/>;
    
    switch(competency) {
        case Competency.ORAL_COMPREHENSION:
        case Competency.WRITTEN_COMPREHENSION:
            return <ClipboardDocumentListIcon className="w-6 h-6 text-white"/>;
        case Competency.ORAL_PRODUCTION:
        case Competency.WRITTEN_PRODUCTION:
        case Competency.GRAMMAR:
            return <ClipboardDocumentListIcon className="w-6 h-6 text-white"/>;
        case Competency.EXTRA:
            return <LightBulbIcon className="w-6 h-6 text-white"/>;
        default:
            return <ClipboardDocumentListIcon className="w-6 h-6 text-white"/>;
    }
  }

  return (
    <div className="border-l-4 rounded-r-lg shadow-md" style={{ borderColor: color }}>
      <div className="p-5 bg-white rounded-r-lg">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: color }}>
             {getIcon(activity.competency)}
          </div>
          <div>
            <span className="text-sm font-semibold" style={{ color: color }}>
              {activity.competency.toUpperCase()} {activity.isHomework ? ' (TAREA)' : ''}
            </span>
            <h3 className="text-2xl font-bold text-slate-800 mt-1">
              Actividad {activityNumber}: {activity.title}
            </h3>
            <p className="mt-2 text-slate-600">{activity.instructions}</p>
          </div>
        </div>

        <div className="mt-6 pl-16 space-y-6">
          {activity.content && (
            <div className="prose max-w-none p-4 bg-slate-50 rounded-lg border border-slate-200">
              <div dangerouslySetInnerHTML={{ __html: activity.content }} />
            </div>
          )}

          {activity.youtubeId && (
            <div className="aspect-w-16 aspect-h-9">
              <iframe
                className="w-full h-full rounded-lg shadow-lg"
                src={`https://www.youtube.com/embed/${activity.youtubeId}`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          )}

          {activity.questions && (
            <div className="space-y-4">
              {activity.questions.map((q, index) => (
                <Question 
                    key={q.id} 
                    question={q} 
                    questionNumber={index + 1} 
                    onAnswered={handleQuestionAnswered} 
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Activity;