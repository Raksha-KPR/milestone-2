import { createContext, useState, useEffect, useContext } from 'react';

const WatchLaterContext = createContext();

export const WatchLaterProvider = ({ children }) => {
    const [watchLaterList, setWatchLaterList] = useState(() => {
        const saved = localStorage.getItem('watchLater');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('watchLater', JSON.stringify(watchLaterList));
    }, [watchLaterList]);

    const addToWatchLater = (movie) => {
        setWatchLaterList(prev => {
            if (prev.some(m => m.imdbID === movie.imdbID)) return prev;
            return [...prev, movie];
        });
    };

    const removeFromWatchLater = (id) => {
        setWatchLaterList(prev => prev.filter(movie => movie.imdbID !== id));
    };

    const isInWatchLater = (id) => {
        return watchLaterList.some(movie => movie.imdbID === id);
    };

    return (
        <WatchLaterContext.Provider value={{ watchLaterList, addToWatchLater, removeFromWatchLater, isInWatchLater }}>
            {children}
        </WatchLaterContext.Provider>
    );
};

export const useWatchLater = () => useContext(WatchLaterContext);
