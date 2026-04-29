import React, { useState, useEffect } from 'react';
import { getAllSyllabusAPI } from '../../AxiosCalls/apiCalls';

const PracticeWidget = () => {
    const [syllabuses, setSyllabuses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [transcript, setTranscript] = useState('');
    const [isListening, setIsListening] = useState(false);
    const [accuracy, setAccuracy] = useState(null);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        const fetchSyllabus = async () => {
            try {
                const res = await getAllSyllabusAPI(1, 50);
                if (res.success) {
                    setSyllabuses(res.data.data || []);
                }
            } catch (err) {
                console.error("Error fetching syllabus:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchSyllabus();
    }, []);

    const activeSentence = syllabuses[currentIndex]?.sentence || '';

    const handleSpeak = (text) => {
        if (!window.speechSynthesis) return alert('Speech synthesis not supported in this browser.');
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        window.speechSynthesis.speak(utterance);
    };

    const handleListen = () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) return alert('Speech recognition not supported in this browser.');

        const recognition = new SpeechRecognition();
        recognition.lang = 'en-US';
        recognition.continuous = false;
        recognition.interimResults = true; // show words as they speak

        recognition.onstart = () => {
            setIsListening(true);
            setTranscript('');
            setAccuracy(null);
        };

        recognition.onresult = (event) => {
            let currentTranscript = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                currentTranscript += event.results[i][0].transcript;
            }
            setTranscript(currentTranscript);
        };

        recognition.onend = () => {
            setIsListening(false);
        };

        recognition.start();
    };

    // Evaluate accuracy robustly: stripping all punctuation, collapsing spaces
    const evaluateAccuracy = (spokenText) => {
        if (!spokenText || !activeSentence) return;

        const normalize = (str) => str.toLowerCase().replace(/[^a-z0-9\s]/g, "").replace(/\s+/g, " ").trim();

        const cleanSpoken = normalize(spokenText);
        const cleanTarget = normalize(activeSentence);

        if (cleanSpoken === cleanTarget) {
            setAccuracy('Perfect');
        } else if (cleanTarget.includes(cleanSpoken) || cleanSpoken.includes(cleanTarget)) {
            // Only 'Close' if what they said makes up at least half the sentence
            if (cleanSpoken.length > cleanTarget.length * 0.4) {
                setAccuracy('Close');
            } else {
                setAccuracy('Try Again');
            }
        } else {
            setAccuracy('Try Again');
        }
    };

    // Update state manually once listening is complete and transcript is recorded
    useEffect(() => {
        if (!isListening && transcript) {
            evaluateAccuracy(transcript);
        }
    }, [isListening, transcript, activeSentence]);


    const nextSentence = () => {
        if (currentIndex < syllabuses.length - 1) {
            setCurrentIndex(prev => prev + 1);
            setTranscript('');
            setAccuracy(null);
        }
    };

    const prevSentence = () => {
        if (currentIndex > 0) {
            setCurrentIndex(prev => prev - 1);
            setTranscript('');
            setAccuracy(null);
        }
    };

    const openPractice = (index) => {
        setCurrentIndex(index);
        setTranscript('');
        setAccuracy(null);
        setShowModal(true);
    };

    if (loading) {
        return (
            <div className="text-center! py-20!">
                <div className="inline-block! w-12! h-12! border-4! border-[#F83965]! border-t-transparent! rounded-full! animate-spin!"></div>
            </div>
        );
    }

    if (syllabuses.length === 0) {
        return (
            <div className="text-center! py-12! text-xl! text-slate-500! font-medium!">
                No syllabus sentences available to practice yet.
            </div>
        );
    }

    return (
        <div className="w-full! mx-auto! p-4!">
            {/* Grid View */}
            <div className="grid! grid-cols-1! md:grid-cols-2! lg:grid-cols-3! gap-6!">
                {syllabuses.map((item, index) => (
                    <div
                        key={item._id || index}
                        onClick={() => openPractice(index)}
                        className="group! cursor-pointer! bg-white/40! backdrop-blur-xl! border! border-white/60! p-6! rounded-3xl! shadow-[0_8px_32px_rgba(31,38,135,0.07)]! hover:shadow-[0_12px_40px_rgba(31,38,135,0.12)]! hover:-translate-y-1! transition-all! duration-300! relative! overflow-hidden!"
                    >
                        <div className="flex! justify-between! items-center! mb-4!">
                            <span className={`px-3! py-1! text-[10px]! font-semibold! uppercase! tracking-wider! rounded-full! border! ${item.difficulty === 'Beginner' ? 'bg-green-100! text-green-700! border-green-200!' :
                                item.difficulty === 'Intermediate' ? 'bg-yellow-100! text-yellow-700! border-yellow-200!' :
                                    'bg-red-100! text-red-700! border-red-200!'
                                }`}>
                                {item.difficulty}
                            </span>
                            <span className="text-slate-400! text-xs! font-bold!"> # {index + 1} </span>
                        </div>
                        <p className="text-slate-800! font-semibold! text-lg! leading-relaxed! mb-4! line-clamp-3!">
                            "{item.sentence}"
                        </p>
                        <div className="flex! items-center! text-[#4A8EFF]! text-sm! font-bold! opacity-0! group-hover:opacity-100! transition-opacity!">
                            Practice Now &rarr;
                        </div>
                    </div>
                ))}
            </div>

            {/* Practice Modal */}
            {showModal && (
                <div className="fixed! inset-0! z-[100]! flex! items-center! justify-center! bg-black/60! backdrop-blur-md! p-4! animate-fade-in!">
                    <div className="bg-white/90! backdrop-blur-2xl! border! border-white/40! p-8! md:p-12! rounded-[2.5rem]! shadow-2xl! relative! w-full! max-w-3xl! transform! transition-all!">
                        <button
                            onClick={() => setShowModal(false)}
                            className="absolute! top-6! right-6! text-slate-400! hover:text-slate-800! bg-white/50! p-2! rounded-full! shadow-sm! transition-all!"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                        </button>

                        <div className="flex! flex-col! h-full!">
                            <div className="flex! items-center! gap-3! mb-8!">
                                <span className={`px-4! py-1.5! text-xs! font-semibold! uppercase! tracking-widest! rounded-full! border! ${syllabuses[currentIndex].difficulty === 'Beginner' ? 'bg-green-100! text-green-700! border-green-200!' :
                                    syllabuses[currentIndex].difficulty === 'Intermediate' ? 'bg-yellow-100! text-yellow-700! border-yellow-200!' :
                                        'bg-red-100! text-red-700! border-red-200!'
                                    }`}>
                                    {syllabuses[currentIndex].difficulty} Mode
                                </span>
                                <span className="text-slate-400! text-sm! font-bold!">Sentence {currentIndex + 1} of {syllabuses.length}</span>
                            </div>

                            <div className="bg-slate-50/50! p-8! md:p-10! rounded-3xl! border! border-slate-100! mb-8! relative! overflow-hidden! shadow-inner!">
                                <h3 className="text-xs! text-slate-400! uppercase! tracking-[0.2em]! mb-4!">Target Sentence</h3>
                                <p className="text-lg! md:text-xl! text-slate-800! font-medium! leading-[1.1]! mb-8!">
                                    "{activeSentence}"
                                </p>

                                <button
                                    onClick={() => handleSpeak(activeSentence)}
                                    className="flex! items-center! gap-3! text-[#4A8EFF]! bg-white! hover:bg-[#4A8EFF]/10!
                                    text-sm!  px-6! py-3! rounded-2xl! shadow-sm! transition-all!"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14" /></svg>
                                    Listen Pattern
                                </button>
                            </div>

                            <div className="flex! flex-col! items-center! justify-center! mb-10!">
                                <button
                                    onClick={handleListen}
                                    className={`relative! p-3 rounded-full! shadow-2xl! transform! transition-all! duration-500! ${isListening
                                        ? 'bg-gradient-to-tr! from-[#F83965]! to-[#ff7eb3]! scale-110! shadow-[#F83965]/40! animate-pulse!'
                                        : 'bg-gradient-to-tr! from-[#159A8F]! to-[#4A8EFF]! hover:scale-105! active:scale-95! text-white!'
                                        }`}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white!"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><line x1="12" x2="12" y1="19" y2="22" /></svg>

                                    {isListening && (
                                        <span className="absolute! -bottom-10! left-1/2! transform! -translate-x-1/2! text-sm! font-semibold! text-[#F83965]! whitespace-nowrap!">
                                            Listening...
                                        </span>
                                    )}
                                </button>
                            </div>

                            {transcript && (
                                <div className={`p-8! rounded-3xl! border-[3px]! transition-all! duration-700! animate-scale-up! ${accuracy === 'Perfect' ? 'bg-green-50/80! border-green-300! text-green-900!' :
                                    accuracy === 'Close' ? 'bg-yellow-50/80! border-yellow-300! text-yellow-900!' :
                                        'bg-red-50/80! border-red-300! text-red-900!'
                                    }`}>
                                    <h3 className="text-[10px]!  opacity-50! uppercase! tracking-[0.3em]! mb-3!">Speech Detected</h3>
                                    <p className="text-lg! md:text-xl! font-semibold! mb-6!">"{transcript}"</p>

                                    <div className="flex! items-center! gap-3! font-semibold! text-xl!">
                                        {accuracy === 'Perfect' && <>
                                            <div className="bg-green-500! p-1! rounded-full!"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                            </div> Perfect Match!</>}
                                        {accuracy === 'Close' && <>
                                            <div className="bg-yellow-500! p-1! rounded-full!"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                                            </div> Almost there!</>}
                                        {accuracy === 'Try Again' && <>
                                            <div className="bg-red-500! p-1! rounded-full!"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                                            </div> Try Again</>}
                                    </div>
                                </div>
                            )}

                            <div className="flex! justify-between! items-center! mt-auto! pt-10!">
                                <button
                                    onClick={prevSentence}
                                    disabled={currentIndex === 0}
                                    className="px-8! py-4! bg-white! hover:bg-slate-50! text-slate-700! font-semibold! rounded-2xl! shadow-sm! border! border-slate-200! disabled:opacity-30! transition-all! flex! items-center! gap-2!"
                                >
                                    &larr; Prev
                                </button>
                                <button
                                    onClick={nextSentence}
                                    disabled={currentIndex === syllabuses.length - 1}
                                    className="px-8! py-4! bg-white! hover:bg-slate-50! text-slate-700! font-semibold! rounded-2xl! shadow-sm! border! border-slate-200! disabled:opacity-30! transition-all! flex! items-center! gap-2!"
                                >
                                    Next &rarr;
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};;

export default PracticeWidget;
