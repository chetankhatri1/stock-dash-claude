import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createWatchlist } from '../../api/watchlistApi';

const CreateWatchlist = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const navigate = useNavigate();
  
  const { name, description } = formData;
  
  const onChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const onSubmit = async e => {
    e.preventDefault();
    
    if (!name.trim()) {
      setError('Watchlist name is required');
      return;
    }
    
    try {
      setLoading(true);
      const newWatchlist = await createWatchlist(formData);
      navigate(`/watchlist/${newWatchlist._id}`);
    } catch (err) {
      setError('Error creating watchlist');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="create-watchlist">
      <h1>Create New Watchlist</h1>
      
      {error && <div className="alert alert-danger">{error}</div>}
      
      <div className="card">
        <form onSubmit={onSubmit}>
          <div className="form-group">
            <label htmlFor="name">Watchlist Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={name}
              onChange={onChange}
              placeholder="Enter a name for your watchlist"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="description">Description (Optional)</label>
            <textarea
              id="description"
              name="description"
              value={description}
              onChange={onChange}
              placeholder="Enter a description for your watchlist"
              rows="3"
            ></textarea>
          </div>
          
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Creating...' : 'Create Watchlist'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateWatchlist;