
import React, { useState, useEffect } from 'react';
import type { Question as QuestionType } from '../types';
import { QuestionType as QType } from '../types';
import { CheckIcon, XMarkIcon } from './Icons';

interface QuestionProps {
  question: QuestionType;
  questionNumber: number;
  onAnswered: (questionId: string, score: number) => void;
}

const Question: React.FC<QuestionProps> = ({ question, questionNumber, onAnswered }) => {
  const [userAnswer, setUserAnswer] = useState<string | boolean | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleAnswerChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (submitted) return;
    setUserAnswer(e.target.value);
  };
  
  const handleRadioChange = (value: string | boolean) => {
    if(submitted) return;
    setUserAnswer(value);
  };

  const handleSubmit = () => {
    if (userAnswer === null || submitted) return;

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    let correct = false;
    if (typeof question.answer === 'boolean') {
        correct = userAnswer === question.answer;
    } else {
        // Lenient string comparison for written answers
        const formattedUserAnswer = typeof userAnswer === 'string' ? userAnswer.trim().toLowerCase() : '';
        const formattedCorrectAnswer = question.answer.trim().toLowerCase();
        correct = formattedUserAnswer === formattedCorrectAnswer;
    }
    
    setIsCorrect(correct);
    setSubmitted(true);

    if (correct) {
      onAnswered(question.id, question.points);
    } else if (newAttempts >= 2) {
      onAnswered(question.id, 0);
    }
  };
  
  const handleRetry = () => {
    setSubmitted(false);
    setIsCorrect(null);
    setUserAnswer(null);
  }

  const renderInput = () => {
    switch (question.type) {
      case QType.MULTIPLE_CHOICE:
        return (
          <div className="space-y-2">
            {question.options?.map((option, index) => (
              <label key={index} className={`flex items-center p-3 rounded-lg border transition-all ${userAnswer === option ? 'bg-blue-100 border-blue-400' : 'bg-white border-slate-300'} ${submitted ? 'cursor-not-allowed' : 'cursor-pointer hover:bg-slate-50'}`}>
                <input
                  type="radio"
                  name={question.id}
                  value={option}
                  checked={userAnswer === option}
                  onChange={() => handleRadioChange(option)}
                  disabled={submitted}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"
                />
                <span className="ml-3 text-slate-700">{option}</span>
              </label>
            ))}
          </div>
        );
      case QType.TRUE_FALSE:
        return (
          <div className="flex gap-4">
              <label className={`flex-1 flex items-center p-3 rounded-lg border transition-all ${userAnswer === true ? 'bg-blue-100 border-blue-400' : 'bg-white border-slate-300'} ${submitted ? 'cursor-not-allowed' : 'cursor-pointer hover:bg-slate-50'}`}>
                  <input type="radio" name={question.id} checked={userAnswer === true} onChange={() => handleRadioChange(true)} disabled={submitted} className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500" />
                  <span className="ml-3 text-slate-700">Verdadero</span>
              </label>
              <label className={`flex-1 flex items-center p-3 rounded-lg border transition-all ${userAnswer === false ? 'bg-blue-100 border-blue-400' : 'bg-white border-slate-300'} ${submitted ? 'cursor-not-allowed' : 'cursor-pointer hover:bg-slate-50'}`}>
                  <input type="radio" name={question.id} checked={userAnswer === false} onChange={() => handleRadioChange(false)} disabled={submitted} className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500" />
                  <span className="ml-3 text-slate-700">Falso</span>
              </label>
          </div>
        );
      case QType.WRITTEN_RESPONSE:
      case QType.JUSTIFY:
        return (
          <textarea
            value={typeof userAnswer === 'string' ? userAnswer : ''}
            onChange={handleAnswerChange}
            disabled={submitted}
            className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            rows={3}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="p-4 bg-slate-100 rounded-lg border border-slate-200">
      <p className="font-semibold text-slate-800">
        {questionNumber}. {question.text} <span className="text-sm font-normal text-slate-500">({question.points} pts)</span>
      </p>
      <div className="mt-3">
        {renderInput()}
      </div>
      <div className="mt-4 flex items-center justify-between">
         <div>
            {!submitted && attempts < 2 && (
                <button
                    onClick={handleSubmit}
                    disabled={userAnswer === null}
                    className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-slate-300 disabled:cursor-not-allowed transition"
                >
                    Responder
                </button>
            )}
            {submitted && isCorrect === false && attempts < 2 && (
                <button
                    onClick={handleRetry}
                    className="px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition"
                >
                    Intentar de Nuevo ({2 - attempts} intento restante)
                </button>
            )}
         </div>
        {submitted && (
          <div className={`p-3 rounded-md text-sm ${isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            <div className="flex items-center gap-2">
                {isCorrect ? <CheckIcon className="w-5 h-5"/> : <XMarkIcon className="w-5 h-5"/>}
                <p><strong>{isCorrect ? '¡Correcto!' : 'Incorrecto.'}</strong> {isCorrect ? question.feedback_correct : question.feedback_incorrect}</p>
            </div>
            {!isCorrect && <p className="mt-1 pl-7"><strong>Respuesta correcta:</strong> {typeof question.answer === 'boolean' ? (question.answer ? 'Verdadero' : 'Falso') : question.answer}</p>}
          </div>
        )}
      </div>
    </div>
  );
};

export default Question;
