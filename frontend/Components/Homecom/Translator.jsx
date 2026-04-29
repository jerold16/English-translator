'use client';
import React, { useState } from 'react';
import axios from 'axios';
import ListenIcon from '../Icons/ListenIcon';
import SpeakIcon from '../Icons/SpeakIcon';
import SwapIcon from '../Icons/SwapIcon';

const Translator = () => {
    const [sourceText, setSourceText] = useState('');
    const [translatedText, setTranslatedText] = useState('');
    const [sourceLang, setSourceLang] = useState('en');
    const [targetLang, setTargetLang] = useState('es');
    const [loading, setLoading] = useState(false);

    const handleTranslate = async () => {
        if (!sourceText.trim()) return;

        setLoading(true);
        try {
            const response = await axios.post('/api/translate', {
                text: sourceText,
                sourceLang,
                targetLang
            });
            setTranslatedText(response.data.translatedText);
        } catch (error) {
            console.error(error);
            setTranslatedText('Translation failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleSwap = () => {
        setSourceLang(targetLang);
        setTargetLang(sourceLang);
        setSourceText(translatedText);
        setTranslatedText(sourceText);
    };

    const handleSpeak = (text, lang) => {
        if (!window.speechSynthesis) return alert('Speech synthesis not supported in this browser.');
        window.speechSynthesis.cancel(); // Stop any currently playing audio
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang;
        window.speechSynthesis.speak(utterance);
    };

    const handleListen = () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) return alert('Speech recognition not supported in this browser.');

        const recognition = new SpeechRecognition();
        recognition.lang = sourceLang;
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = () => setLoading(true);
        recognition.onend = () => setLoading(false);
        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            setSourceText(transcript);
        };
        recognition.start();
    };

    const languages = [
        { code: 'en', name: 'English' },
        { code: 'es', name: 'Spanish' },
        { code: 'fr', name: 'French' },
        { code: 'de', name: 'German' },
        { code: 'it', name: 'Italian' },
        { code: 'ja', name: 'Japanese' },
        { code: 'zh', name: 'Chinese' },
        { code: 'ko', name: 'Korean' },
        // Indian Languages
        { code: 'hi', name: 'Hindi' },
        { code: 'bn', name: 'Bengali' },
        { code: 'te', name: 'Telugu' },
        { code: 'mr', name: 'Marathi' },
        { code: 'ta', name: 'Tamil' },
        { code: 'ur', name: 'Urdu' },
        { code: 'gu', name: 'Gujarati' },
        { code: 'kn', name: 'Kannada' },
        { code: 'ml', name: 'Malayalam' },
        { code: 'pa', name: 'Punjabi' },
        { code: 'or', name: 'Odia' },
        { code: 'as', name: 'Assamese' },
        { code: 'sa', name: 'Sanskrit' },
    ];

    return (
        <div className={`w-full m-auto  p-6 rounded-3xl!
         bg-white/40 backdrop-blur-xl border
         border-white/60 shadow-[0_8px_32px_rgba(31,38,135,0.07)]`}>
            <h2 className="text-3xl! font-extrabold mb-8! text-center bg-gradient-to-r from-[#F83965] to-[#4A8EFF] bg-clip-text text-transparent">
                Universal Text Translator
            </h2>

            <div className="relative flex flex-col md:flex-row gap-4 md:gap-6 items-stretch w-full min-h-[300px]">
                {/* Source Side */}
                <div className="flex-1 flex flex-col w-full md:w-1/2 z-0">
                    <div className="relative flex-1 flex flex-col bg-white/60 border border-white/50 shadow-inner rounded-3xl p-4 pb-14">
                        <select
                            value={sourceLang}
                            onChange={(e) => setSourceLang(e.target.value)}
                            className="mb-4 p-3 rounded-xl bg-white/80 border-none shadow-sm focus:ring-2 focus:ring-[#4A8EFF] text-slate-700 font-semibold outline-none transition-all">
                            {languages.map(lang => (
                                <option key={`src-${lang.code}`} value={lang.code}>{lang.name}</option>
                            ))}
                        </select>
                        <textarea
                            value={sourceText}
                            onChange={(e) => setSourceText(e.target.value)}
                            placeholder="Type something to translate..."
                            className="flex-1 min-h-[200px] w-full bg-transparent resize-none focus:outline-none text-slate-700 text-lg transition-all"
                        />
                        <div className="absolute bottom-4 left-4 flex gap-3">
                            <button onClick={() => handleSpeak(sourceText, sourceLang)} title="Listen" className="p-2 bg-white/80 hover:bg-[#4A8EFF]/20 text-[#4A8EFF] rounded-full! shadow-sm transition-color">
                                <ListenIcon />
                            </button>
                            <button onClick={handleListen} title="Speak" className="p-2 bg-white/80 hover:bg-[#F83965]/20 text-[#F83965] rounded-full! shadow-sm transition-color">
                                <SpeakIcon />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Swap Button */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center">
                    <button
                        onClick={handleSwap}
                        className={` p-3 rounded-full! bg-gradient-to-r from-[#159A8F] to-[#4A8EFF]
                         text-white shadow-lg hover:shadow-xl hover:scale-110 active:scale-95 
                         transition-all duration-300 `}
                    >
                        <SwapIcon />
                    </button>
                </div>

                {/* Target Side */}
                <div className="flex-1 flex flex-col w-full md:w-1/2 z-0">
                    <div className="relative flex-1 flex flex-col bg-slate-50/60 border border-white/50 shadow-inner rounded-3xl p-4 pb-14">
                        <select
                            value={targetLang}
                            onChange={(e) => setTargetLang(e.target.value)}
                            className="mb-4 p-3 rounded-xl bg-white/80 border-none shadow-sm focus:ring-2 focus:ring-[#F83965] text-slate-700 font-semibold outline-none transition-all"
                        >
                            {languages.map(lang => (
                                <option key={`tgt-${lang.code}`} value={lang.code}>{lang.name}</option>
                            ))}
                        </select>
                        <div className="flex-1 min-h-[200px] w-full bg-transparent overflow-y-auto text-slate-800 text-lg">
                            {loading ? (
                                <div className="flex h-full w-full justify-center items-center">
                                    <div className="w-8 h-8 border-4 border-[#F83965]/30 border-t-[#F83965] rounded-full animate-spin"></div>
                                </div>
                            ) : (
                                <p className="whitespace-pre-wrap">{translatedText || "Translation will appear here..."}</p>
                            )}
                        </div>
                        <div className="absolute bottom-4 left-4 flex gap-3">
                            <button onClick={() => handleSpeak(translatedText, targetLang)} disabled={!translatedText} title="Listen" className="p-2 bg-white/80 hover:bg-[#4A8EFF]/20 text-[#4A8EFF] rounded-full! shadow-sm transition-color disabled:opacity-50">
                                <ListenIcon />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-8 flex justify-center">
                <button
                    onClick={handleTranslate}
                    disabled={loading || !sourceText.trim()}
                    className="px-12 py-4 rounded-2xl! bg-gradient-to-r from-[#F83965] via-[#FF74D8]
                     to-[#4A8EFF] text-white 
                    font-bold tracking-wide shadow-lg 
                    hover:shadow-[0_10px_20px_-10px_rgba(248,57,101,0.6)] transform hover:-translate-y-1 
                    active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed transition-all 
                    duration-300"
                >
                    {loading ? 'Translating...' : 'Translate'}
                </button>
            </div>
        </div>
    );
}
export default Translator
