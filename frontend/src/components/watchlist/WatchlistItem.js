import React from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

const WatchlistItem = ({ watchlist }) => {
  return (
    <div className="card watchlist-item">
      <div className="watchlist-info">
        <h3>{watchlist.name}</h3>
        <p>{watchlist.description}</p>
        <div className="watchlist-meta">
          <span>
            {watchlist.securities ? watchlist.securities.length : 0} securities
          </span>
          <span>
            Last updated:{' '}
            {new Date(watchlist.lastUpdated).toLocaleDateString()}
          </span>
        </div>
      </div>
      <div className="watchlist-actions">
        <Link to={`/watchlist/${watchlist._id}`} className="btn btn-primary">
          View
        </Link>
      </div>
    </div>
  );
};

WatchlistItem.propTypes = {
  watchlist: PropTypes.object.isRequired
};

export default WatchlistItem;