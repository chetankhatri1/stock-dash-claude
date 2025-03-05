import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getWatchlistById, deleteWatchlist, removeStockFromWatchlist, updateStockNotes } from '../../api/watchlistApi';
import { compareStocks } from '../../api/stockApi';
import StockItem from '../stocks/StockItem';

const WatchlistDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [watchlist, setWatchlist] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingNotes, setEditingNotes] = useState(null);
  const [notesText, setNotesText] = useState('');
  const [selectedStocks, setSelectedStocks] = useState([]);
  const [comparing, setComparing] = useState(false);

  useEffect(() => {
    const fetchWatchlist = async () => {
      try {
        setLoading(true);
        const watchlistData = await getWatchlistById(id);
        setWatchlist(watchlistData);
        setError(null);
      } catch (err) {
        setError('Error loading watchlist');
      } finally {
        setLoading(false);
      }
    };

    fetchWatchlist();
  }, [id]);

  const handleDeleteWatchlist = async () => {
    if (!window.confirm('Are you sure you want to delete this watchlist?')) {
      return;
    }
    
    try {
      setLoading(true);
      await deleteWatchlist(id);
      navigate('/dashboard');
    } catch (err) {
      setError('Error deleting watchlist');
      setLoading(false);
    }
  };

  const handleRemoveStock = async (securityId) => {
    try {
      setLoading(true);
      await removeStockFromWatchlist(id, securityId);
      
      // Update watchlist data
      const updatedWatchlist = await getWatchlistById(id);
      setWatchlist(updatedWatchlist);
      setError(null);
    } catch (err) {
      setError('Error removing stock from watchlist');
    } finally {
      setLoading(false);
    }
  };

  const startEditingNotes = (securityId, notes) => {
    setEditingNotes(securityId);
    setNotesText(notes || '');
  };

  const cancelEditingNotes = () => {
    setEditingNotes(null);
    setNotesText('');
  };

  const saveNotes = async (securityId) => {
    try {
      await updateStockNotes(id, securityId, notesText);
      
      // Update watchlist data
      const updatedWatchlist = await getWatchlistById(id);
      setWatchlist(updatedWatchlist);
      setEditingNotes(null);
      setNotesText('');
    } catch (err) {
      setError('Error updating notes');
    }
  };

  const toggleStockSelection = (stockId) => {
    if (selectedStocks.includes(stockId)) {
      setSelectedStocks(selectedStocks.filter(id => id !== stockId));
    } else {
      setSelectedStocks([...selectedStocks, stockId]);
    }
  };

  const handleCompareStocks = () => {
    if (selectedStocks.length < 2) {
      setError('Please select at least 2 stocks to compare');
      return;
    }
    
    // Get symbols from selected stocks
    const symbols = selectedStocks.map(stockId => {
      const security = watchlist.securities.find(s => s._id === stockId);
      return security.stock.symbol;
    });
    
    // Navigate to compare page with selected symbols
    navigate('/stocks/compare', { state: { symbols } });
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  if (!watchlist) {
    return <div className="alert alert-info">Watchlist not found</div>;
  }

  return (
    <div className="watchlist-detail">
      <div className="watchlist-header">
        <div>
          <h1>{watchlist.name}</h1>
          {watchlist.description && <p>{watchlist.description}</p>}
          <div className="watchlist-meta">
            <span>
              {watchlist.securities.length} securities
            </span>
            <span>
              Last updated:{' '}
              {new Date(watchlist.lastUpdated).toLocaleDateString()}
            </span>
          </div>
        </div>
        
        <div className="watchlist-actions">
          <button onClick={handleDeleteWatchlist} className="btn btn-danger">
            Delete Watchlist
          </button>
        </div>
      </div>
      
      {watchlist.securities.length === 0 ? (
        <div className="card empty-watchlist">
          <p>
            This watchlist is empty. <Link to="/stocks/search">Search for stocks</Link> to
            add to this watchlist.
          </p>
        </div>
      ) : (
        <div>
          <div className="watchlist-tools">
            <div className="compare-tools">
              <button
                onClick={handleCompareStocks}
                className="btn btn-primary"
                disabled={selectedStocks.length < 2}
              >
                Compare Selected ({selectedStocks.length})
              </button>
            </div>
          </div>
          
          <div className="securities-list">
            {watchlist.securities.map(security => (
              <div key={security._id} className="security-item card">
                <div className="security-item-header">
                  <div className="security-checkbox">
                    <input
                      type="checkbox"
                      checked={selectedStocks.includes(security._id)}
                      onChange={() => toggleStockSelection(security._id)}
                    />
                  </div>
                  <StockItem stock={security.stock} />
                  <div className="security-actions">
                    <Link
                      to={`/stocks/${security.stock.symbol}`}
                      className="btn btn-primary"
                    >
                      View Details
                    </Link>
                    <button
                      onClick={() => handleRemoveStock(security._id)}
                      className="btn btn-danger"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                
                <div className="security-notes">
                  <h4>Notes</h4>
                  
                  {editingNotes === security._id ? (
                    <div className="notes-editor">
                      <textarea
                        value={notesText}
                        onChange={e => setNotesText(e.target.value)}
                        rows="3"
                        placeholder="Add your notes about this stock..."
                      ></textarea>
                      <div className="notes-actions">
                        <button
                          onClick={() => saveNotes(security._id)}
                          className="btn btn-primary"
                        >
                          Save
                        </button>
                        <button
                          onClick={cancelEditingNotes}
                          className="btn btn-light"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="notes-display">
                      {security.notes ? (
                        <p>{security.notes}</p>
                      ) : (
                        <p className="no-notes">No notes added yet.</p>
                      )}
                      <button
                        onClick={() => startEditingNotes(security._id, security.notes)}
                        className="btn btn-sm btn-light"
                      >
                        {security.notes ? 'Edit Notes' : 'Add Notes'}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default WatchlistDetail;