import React, { useState, useEffect } from 'react';
import NewsItem from './NewsItem';
import './NewsHeadlines.css';

// Ye main component hai jo saari news ko display karta hai
function NewsHeadlines() {
  const [news, setNews] = useState([]); 
  const [loading, setLoading] = useState(false); 
  const [error, setError] = useState(null); 

  // Function jo API se news fetch karega
  function fetchNews() {
    setLoading(true);
    
    setError(null);

    const API_KEY = 'pub_037983b998d14d43bcc4ddce31211193';
    
    const url = 'https://newsdata.io/api/1/news?apikey=' + API_KEY + '&country=in&language=en';

    fetch(url)
      .then(function(response) {
        // Check karo ki response theek hai ya nahi
        if (response.ok) {
          return response.json(); 
        } else {
          throw new Error('Cannot Found News.');
        }
      })
      .then(function(data) {
        // Data mil gaya, ab news ko state mein save karo
        if (data.results) {
          setNews(data.results);
        } else {
          setNews([]);
        }
        // Loading khatam kar do
        setLoading(false);
      })
      .catch(function(err) {
        // Agar error aaye toh handle karo
        console.log('Error:', err);
        setError('Fail in fetching news , press the refresh button to try again.');
        setLoading(false);
      });
  }

  
  useEffect(function() {
    fetchNews(); // News fetch karo
  }, []); 

  // Refresh button ke liye function
  function handleRefresh() {
    fetchNews(); // Dobara news fetch karo
  }

  // Ab HTML return karte hain
  return (
    <div className="news-headlines">
      
      {/* Header section */}
      <header className="news-header">
        <h1>Live News Headlines</h1>
        <p className="subtitle">Latest news from India</p>
        
        {/* Refresh button */}
        <button 
          className="refresh-button" 
          onClick={handleRefresh}
          disabled={loading}
        >
          {loading ? 'Refreshing...' : 'Refresh News'}
        </button>
      </header>

      {/* Display error */}
      {error && (
        <div className="error-message">
          <p>{error}</p>
        </div>
      )}

      {/* Display Spinner */}
      {loading && news.length === 0 && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading news...</p>
        </div>
      )}

      {/*Display news*/}
      {!loading && news.length > 0 && (
        <div className="news-grid">
          {/* loop */}
          {news.map(function(singleNews, index) {
            
            //API se jo data aaya usse values nikalo
            const imageUrl = singleNews.image_url;   
            const title = singleNews.title;          
            const source = singleNews.source_id;     
            const date = singleNews.pubDate;         
            const link = singleNews.link;            
           
            
            return (
              <NewsItem 
                key={index}
                imageUrl={imageUrl}
                title={title}
                source={source}
                date={date}
                link={link}
              />
             
            );
          })}
        </div>
      )}

      {/* Agar koi news nahi hai */}
      {!loading && news.length === 0 && !error && (
        <div className="no-news">
          <p>Error in generating news.</p>
        </div>
      )}
      
    </div>
  );
}

export default NewsHeadlines;
