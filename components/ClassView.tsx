import React, { useState, useMemo } from 'react';
// FIX: 'Competency' cannot be used as a value because it was imported using 'import type'.
import { Competency } from '../types';
import type { ClassSession, Activity as ActivityType } from '../types';
import Activity from './Activity';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface ClassViewProps {
  classSession: ClassSession;
}

const competencyColors: { [key in Competency]: string } = {
    [Competency.ORAL_COMPREHENSION]: '#3b82f6',
    [Competency.ORAL_PRODUCTION]: '#10b981',
    [Competency.WRITTEN_COMPREHENSION]: '#ef4444',
    [Competency.WRITTEN_PRODUCTION]: '#f97316',
    [Competency.GRAMMAR]: '#8b5cf6',
    [Competency.EXTRA]: '#64748b'
};

const ClassView: React.FC<ClassViewProps> = ({ classSession }) => {
    const [scores, setScores] = useState<{ [key: string]: { score: number; max: number; competency: Competency } }>({});
    const [showChart, setShowChart] = useState(false);

    const handleActivityComplete = (activityId: string, score: number, max: number, competency: Competency) => {
        setScores(prev => ({ ...prev, [activityId]: { score, max, competency } }));
    };

    const performanceData = useMemo(() => {
        const competencyTotals: { [key in Competency]?: { score: number, max: number, count: number } } = {};

        Object.values(scores).forEach(({ score, max, competency }) => {
            if (!competencyTotals[competency]) {
                competencyTotals[competency] = { score: 0, max: 0, count: 0 };
            }
            competencyTotals[competency]!.score += score;
            competencyTotals[competency]!.max += max;
            competencyTotals[competency]!.count += 1;
        });
        
        return Object.entries(competencyTotals).map(([name, data]) => ({
            name,
            'Rendimiento (%)': data.max > 0 ? Math.round((data.score / data.max) * 100) : 0,
        }));
    }, [scores]);


    return (
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-xl space-y-8">
            <div>
                <h2 className="text-4xl font-extrabold text-slate-800 tracking-tight">{classSession.title}</h2>
                <p className="mt-2 text-lg text-slate-600">{classSession.objective}</p>
            </div>

            <div className="space-y-10">
                {classSession.activities.map((activity, index) => (
                    <Activity
                        key={activity.id}
                        activity={activity}
                        activityNumber={index + 1}
                        onActivityComplete={handleActivityComplete}
                        color={competencyColors[activity.competency]}
                    />
                ))}
            </div>

            <div className="pt-8 border-t-2 border-slate-200">
                <h3 className="text-2xl font-bold text-slate-700 mb-4">Rendimiento de la Clase (Maestro)</h3>
                <button
                    onClick={() => setShowChart(!showChart)}
                    className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-75 transition-transform transform hover:scale-105"
                >
                    {showChart ? 'Ocultar Gráfico' : 'Generar Gráfico de Rendimiento'}
                </button>

                {showChart && (
                    <div className="mt-6 p-6 bg-slate-50 rounded-lg shadow-inner">
                        {performanceData.length > 0 ? (
                            <div style={{ width: '100%', height: 400 }}>
                                <ResponsiveContainer>
                                    <BarChart
                                        data={performanceData}
                                        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                                    >
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="name" angle={-15} textAnchor="end" height={60} interval={0} />
                                        <YAxis unit="%" domain={[0, 100]} />
                                        <Tooltip formatter={(value) => `${value}%`} />
                                        <Legend />
                                        <Bar dataKey="Rendimiento (%)" fill="#8884d8" />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        ) : (
                            <p className="text-slate-500 text-center py-10">Complete algunas actividades para ver el gráfico de rendimiento.</p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ClassView;