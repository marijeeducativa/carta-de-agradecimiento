
import React, { useState, useEffect } from 'react';
import { courseData } from './data/courseData';
import type { ClassSession } from './types';
import ClassGrid from './components/ClassGrid';
import ClassView from './components/ClassView';
import { LockClosedIcon, ArrowUturnLeftIcon } from './components/Icons';

const App: React.FC = () => {
  const [selectedClass, setSelectedClass] = useState<ClassSession | null>(null);
  const [unlockedClasses, setUnlockedClasses] = useState<Set<number>>(() => {
    try {
      const item = window.localStorage.getItem('unlockedClasses');
      return item ? new Set(JSON.parse(item)) : new Set();
    } catch (error) {
      console.error(error);
      return new Set();
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('unlockedClasses', JSON.stringify(Array.from(unlockedClasses)));
    } catch (error) {
      console.error(error);
    }
  }, [unlockedClasses]);

  const handleSelectClass = (classSession: ClassSession) => {
    if (unlockedClasses.has(classSession.id)) {
      setSelectedClass(classSession);
    } else {
      alert('Esta clase está bloqueada. El profesor debe desbloquearla.');
    }
  };

  const handleUnlockClass = (classId: number) => {
    setUnlockedClasses(prev => new Set(prev).add(classId));
  };
  
  const handleLockClass = (classId: number) => {
    setUnlockedClasses(prev => {
      const newSet = new Set(prev);
      newSet.delete(classId);
      return newSet;
    });
  };

  const handleGoBack = () => {
    setSelectedClass(null);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-800">
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
             <div className="bg-red-500 text-white font-bold text-4xl w-16 h-16 flex items-center justify-center rounded-lg shadow-lg">2</div>
             <div>
                <h1 className="text-2xl font-bold text-slate-700">Secuencia Didáctica</h1>
                <p className="text-lg text-slate-500">La Carta de Agradecimiento</p>
             </div>
          </div>
          {selectedClass && (
            <button
              onClick={handleGoBack}
              className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-300 shadow"
            >
              <ArrowUturnLeftIcon className="w-5 h-5" />
              Volver a Clases
            </button>
          )}
        </div>
      </header>
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!selectedClass ? (
          <ClassGrid
            classes={courseData}
            unlockedClasses={unlockedClasses}
            onSelectClass={handleSelectClass}
            onUnlockClass={handleUnlockClass}
            onLockClass={handleLockClass}
          />
        ) : (
          <ClassView classSession={selectedClass} />
        )}
      </main>
      <footer className="bg-white mt-8 py-4 text-center text-slate-500 text-sm">
        <p>&copy; 2024 Proyecto Educativo Digital. Desarrollado para 6º Grado.</p>
      </footer>
    </div>
  );
};

export default App;
