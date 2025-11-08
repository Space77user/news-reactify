import { formatTimeAgo } from "../../helpers/formatTimeAgo"
import Image from "../image/Image"
import styles from './style.module.css'

const NewsBanner = ({item}) =>{
    return(
        <div className={styles.banner}>
        <Image image={item?.image}/>
        <h2 className={styles.title}>{item.title}</h2>
        <p className={styles.extra}> ff
            {formatTimeAgo(item.published)} by {item.author}
        </p>
        </div>
    )
}

export default NewsBanner