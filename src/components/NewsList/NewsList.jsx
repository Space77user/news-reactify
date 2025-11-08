import styles from './style.module.css';
import NewsItem from '../Newsitem/Newsitem';

const NewsList = ({ news = [] }) => {
  return (
    <ul className={styles.list}>
      {news.map((item) => (
        <NewsItem key={item.id} item={item}/>
      ))}
    </ul>
  );
};

export default NewsList;