import { formatTimeAgo } from "../../helpers/formatTimeAgo"
import styles from './style.module.css'

const NewsItem = ({item}) =>{
    return(
        <li className={styles.item}>
            <div 
            className={styles.wrapper}
            style={{ backgroundImage: `url(${item.image})` }}>

            </div>
            <div className={styles.info}>
                    <h2 className={styles.title}>{item.title}</h2>
                <p className={styles.extra}> ff
                    {formatTimeAgo(item.published)} by {item.author}
                </p>
            </div>

        </li>
    )
}
export default NewsItem