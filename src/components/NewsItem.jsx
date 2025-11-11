import React from 'react';
import './NewsItem.css';


function NewsItem(props) {
  

  const imageUrl = props.imageUrl;  
  const title = props.title;        
  const source = props.source;      
  const date = props.date;          
  const link = props.link;          
 
  //convert date format
  const newsDate = new Date(date);
  const formattedDate = newsDate.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  
  return (
    <article className="news-item">
      
      {imageUrl && (
        <div className="news-image">
          <img 
            src={imageUrl} 
            alt={title}
          />
        </div>
      )}
      
      {/* main content */}
      <div className="news-content">
        
        {/* Source aur date */}
        <div className="news-meta">
          <span className="news-source">
            {source || 'Unknown Source'}
          </span>
          <span className="news-date">
            {formattedDate}
          </span>
        </div>
        
        {/* News title/heading */}
        <h2 className="news-title">{title}</h2>
        
        {/* Full article padhne ke liye link */}
        {link && (
          <a 
            href={link} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="read-more"
          >
            Read Full Article →
          </a>
        )}
        
      </div>
    </article>
  );
}

export default NewsItem;
