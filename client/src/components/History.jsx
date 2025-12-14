import { FaHistory } from 'react-icons/fa';

function History({ history, onSelect }) {
  if (!history.length) return <p className="no-history">No recent searches</p>;

  return (
    <div className="history-container">
      <ul className="history-list">
        {history.map((item) => (
          <li 
            key={item._id} 
            className="history-item"
            onClick={() => onSelect(item)} 
            title="Search again"
          >
            <div className="history-info">
              <FaHistory className="history-icon-small" />
              <span className="history-city">{item.city}</span>
            </div>
            <span className="history-temp">{Math.round(item.temperature)}°</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default History;
