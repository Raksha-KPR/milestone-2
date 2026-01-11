import { createContext, useState, useEffect, useContext } from 'react';

const DownloadsContext = createContext();

export const DownloadsProvider = ({ children }) => {
    const [downloadsList, setDownloadsList] = useState(() => {
        const saved = localStorage.getItem('downloads');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('downloads', JSON.stringify(downloadsList));
    }, [downloadsList]);

    const addToDownloads = (movie) => {
        setDownloadsList(prev => {
            if (prev.some(m => m.imdbID === movie.imdbID)) return prev;
            return [...prev, movie];
        });
    };

    const removeFromDownloads = (id) => {
        setDownloadsList(prev => prev.filter(movie => movie.imdbID !== id));
    };

    const isDownloaded = (id) => {
        return downloadsList.some(movie => movie.imdbID === id);
    };

    return (
        <DownloadsContext.Provider value={{ downloadsList, addToDownloads, removeFromDownloads, isDownloaded }}>
            {children}
        </DownloadsContext.Provider>
    );
};

export const useDownloads = () => useContext(DownloadsContext);
