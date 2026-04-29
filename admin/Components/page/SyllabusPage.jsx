import React, { useEffect, useState } from 'react'
import DashWrapper from '../Wrappers/DashWrapper'
import SyllabusTable from '../Tables/SyllabusTable'
import { axiosInstance } from '../../axios/axiosInstance';
import { useDispatch } from 'react-redux';
import { setActivePage } from '../../Redux/utilSlice';

const SyllabusPage = () => {
    const [syllabuses, setSyllabuses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState(null);

    const fetchSyllabus = async (pageNum = page) => {
        try {
            setLoading(true);
            const res = await axiosInstance.get(`/syllabus/get_all?page=${pageNum}`);
            if (res.data.status) {
                setSyllabuses(res.data.data.data);
                setPagination(res.data.data);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };
    let dispatch = useDispatch()
    useEffect(() => {
        dispatch(setActivePage('syllabus'))
        fetchSyllabus(page);
    }, [page]);

    return (
        <DashWrapper>
            <div className='w-full mx-auto px-4 '>
                <main className='flex justify-between items-center bg-white/40 
                backdrop-blur-md p-3 
                rounded-2xl shadow-sm border border-white/50 mb-6'>
                    <h2 className='text-2xl! font-serif bg-gradient-to-r from-[#159A8F] to-[#4A8EFF] bg-clip-text text-transparent'>
                        Vocabulary Syllabus
                    </h2>
                    <p className='text-sm mb-0 text-slate-600 font-medium hidden md:block'>
                        Manage text dictations and speaking practices for your users.
                    </p>
                </main>

                <div className='mt-8'>
                    <SyllabusTable
                        syllabuses={syllabuses}
                        fetchSyllabus={() => fetchSyllabus(page)}
                        loading={loading}
                        page={page}
                        setPage={setPage}
                        pagination={pagination}
                    />
                </div>
            </div>
        </DashWrapper>
    )
}

export default SyllabusPage
