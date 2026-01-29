import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getMovieById } from '../services/movieService';

const MovieDetailPage = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchMovie = async () => {
            try {
                const data = await getMovieById(id);
                setMovie(data);
            } catch (err) {
                setError('Failed to load movie details.');
            } finally {
                setLoading(false);
            }
        };

        fetchMovie();
    }, [id]);

    if (loading) return <div className="container" style={{ paddingTop: '50px' }}>Loading...</div>;
    if (error) return <div className="container" style={{ paddingTop: '50px', color: 'red' }}>{error}</div>;
    if (!movie) return <div className="container" style={{ paddingTop: '50px' }}>Movie not found</div>;

    return (
        <div className="container">
            <div className="movie-detail">
                <img
                    src={movie.posterUrl || "https://via.placeholder.com/300x450?text=No+Poster"}
                    alt={movie.title}
                    className="detail-poster"
                />
                <div className="detail-info">
                    <h1>{movie.title}</h1>
                    <div style={{ marginBottom: '20px' }}>
                        <span className="tag">{movie.genre}</span>
                        <span className="tag">{movie.durationMins} mins</span>
                        <span className="rating">★ {movie.rating}/10</span>
                    </div>

                    <h3>Synopsis</h3>
                    <p style={{ color: 'var(--text-gray)', marginBottom: '30px' }}>
                        {movie.description || "No description available."}
                    </p>

                    <button className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '15px 30px' }}>
                        Book Tickets
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MovieDetailPage;
