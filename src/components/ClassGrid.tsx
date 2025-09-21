import React, { useState } from 'react';
import type { ClassSession } from '../types';
import { TEACHER_PASSWORD } from '../constants';
import { LockClosedIcon, LockOpenIcon, XMarkIcon } from './Icons';

interface PasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (password: string) => void;
  isUnlocking: boolean;
}

const PasswordModal: React.FC<PasswordModalProps> = ({ isOpen, onClose, onSubmit, isUnlocking }) => {
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(password);
    setPassword('');
  };
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-sm m-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-slate-800">{isUnlocking ? 'Desbloquear Clase' : 'Bloquear Clase'}</h2>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-800">
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">Contraseña de Profesor</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoFocus
          />
          <button
            type="submit"
            className="w-full mt-4 px-4 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Confirmar
          </button>
        </form>
      </div>
    </div>
  );
};


interface ClassCardProps {
  classSession: ClassSession;
  isUnlocked: boolean;
  onSelect: () => void;
  onToggleLock: () => void;
}

const ClassCard: React.FC<ClassCardProps> = ({ classSession, isUnlocked, onSelect, onToggleLock }) => {
  return (
    <div className="relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-1 overflow-hidden">
        <button 
            className={`absolute top-2 right-2 p-2 rounded-full cursor-pointer z-10 ${isUnlocked ? 'bg-green-100 text-green-600 hover:bg-green-200' : 'bg-red-100 text-red-600 hover:bg-red-200'}`} 
            onClick={onToggleLock}
            aria-label={isUnlocked ? `Bloquear clase ${classSession.id}`: `Desbloquear clase ${classSession.id}`}
        >
            {isUnlocked ? <LockOpenIcon className="w-6 h-6" /> : <LockClosedIcon className="w-6 h-6" />}
        </button>
        <div className="p-6 cursor-pointer" onClick={onSelect}>
            <div className="flex items-center mb-4">
                <span className="bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full mr-3">Clase {classSession.id}</span>
                <span className="text-slate-500 text-sm">Semana {classSession.week} - Día {classSession.day}</span>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">{classSession.title}</h3>
            <p className="text-slate-600 text-sm h-16">{classSession.objective}</p>
        </div>
        <div className={`w-full h-2 ${isUnlocked ? 'bg-green-500' : 'bg-red-500'}`}></div>
    </div>
  );
};


interface ClassGridProps {
  classes: ClassSession[];
  unlockedClasses: Set<number>;
  onSelectClass: (classSession: ClassSession) => void;
  onUnlockClass: (classId: number) => void;
  onLockClass: (classId: number) => void;
}

const ClassGrid: React.FC<ClassGridProps> = ({ classes, unlockedClasses, onSelectClass, onUnlockClass, onLockClass }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [targetClass, setTargetClass] = useState<number | null>(null);

  const handleToggleLock = (classId: number) => {
    setTargetClass(classId);
    setIsModalOpen(true);
  };
  
  const handlePasswordSubmit = (password: string) => {
    if (password === TEACHER_PASSWORD) {
        if (targetClass !== null) {
            if (unlockedClasses.has(targetClass)) {
                onLockClass(targetClass);
            } else {
                onUnlockClass(targetClass);
            }
        }
    } else {
      alert('Contraseña incorrecta.');
    }
    setIsModalOpen(false);
    setTargetClass(null);
  }

  const classesByWeek: { [key: number]: ClassSession[] } = classes.reduce((acc, curr) => {
    (acc[curr.week] = acc[curr.week] || []).push(curr);
    return acc;
  }, {} as { [key: number]: ClassSession[] });

  return (
    <div className="space-y-12">
      <PasswordModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handlePasswordSubmit}
        isUnlocking={targetClass !== null && !unlockedClasses.has(targetClass)}
      />
      {Object.entries(classesByWeek).map(([week, sessions]) => (
        <div key={week}>
          <h2 className="text-3xl font-bold mb-6 pb-2 border-b-2 border-blue-300 text-slate-700">Semana {week}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sessions.map((classSession) => (
              <ClassCard
                key={classSession.id}
                classSession={classSession}
                isUnlocked={unlockedClasses.has(classSession.id)}
                onSelect={() => onSelectClass(classSession)}
                onToggleLock={() => handleToggleLock(classSession.id)}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ClassGrid;
