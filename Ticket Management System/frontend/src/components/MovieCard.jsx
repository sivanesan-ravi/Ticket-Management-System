import React from 'react';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
    return (
        <Link to={`/movie/${movie.id}`} className="card">
            <img
                src={movie.posterUrl || "https://via.placeholder.com/300x450?text=No+Poster"}
                alt={movie.title}
                className="card-image"
            />
            <div className="card-content">
                <h3 className="card-title">{movie.title}</h3>
                <div className="card-meta">
                    <span>{movie.genre}</span>
                    <span className="rating">★ {movie.rating}</span>
                </div>
            </div>
        </Link>
    );
};

export default MovieCard;
