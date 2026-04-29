'use client'
import React from 'react'
import PracticeWidget from '../Homecom/PracticeWidget'
import FrontendDashWrapper from '../Wrappers/FrontendDashWrapper'

const PracticePage = () => {
    return (
        <FrontendDashWrapper>
            <div className="container mx-auto p-4 md:px-8 pb-12">
                <main className='mb-8 text-center mt-6'>
                    <h1 className='text-4xl! md:text-5xl! font-extrabold bg-gradient-to-r
                     from-[#F83965] to-[#4A8EFF] bg-clip-text text-transparent mb-4'>
                        Pronunciation Lab
                    </h1>
                    <p className='text-slate-600 text-lg! max-w-2xl mx-auto'>
                        Practice speaking English sentences loaded directly from the syllabus. Listen to the target pronunciation and test your accuracy using our AI speech engine.
                    </p>
                </main>

                <PracticeWidget />
            </div>
        </FrontendDashWrapper>
    )
}

export default PracticePage
