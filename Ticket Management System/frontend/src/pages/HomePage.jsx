import React, { useEffect, useState } from 'react';
import { getAllMovies } from '../services/movieService';
import MovieCard from '../components/MovieCard';

const HomePage = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const data = await getAllMovies();
                setMovies(data);
            } catch (err) {
                setError('Failed to load movies. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchMovies();
    }, []);

    if (loading) return <div className="container" style={{ paddingTop: '50px', textAlign: 'center' }}>Loading movies...</div>;
    if (error) return <div className="container" style={{ paddingTop: '50px', textAlign: 'center', color: 'red' }}>{error}</div>;

    return (
        <div className="container" style={{ paddingBottom: '50px' }}>
            <div style={{ padding: '40px 0' }}>
                <h1>Now Showing</h1>
                <p style={{ color: 'var(--text-gray)' }}>Book tickets for the latest blockbusters.</p>
            </div>

            <div className="grid grid-cols-4">
                {movies.map(movie => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </div>
    );
};

export default HomePage;
