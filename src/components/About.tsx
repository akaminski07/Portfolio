import styles from './About.module.scss';
import { aboutCards } from '../data/aboutData.ts';

export function About () {

    return(
        <div className={`sectionSpacing container-fluid`}>
            <p className={`subtitle text-center`}>ABOUT ME</p>
            <h2 className={`text-center pt-1 pb-3 ${styles.aboutHeader}`}>From Logic to Layout</h2>

            <div className="row g-3">
                {aboutCards.map((card) => (
                    <div key={card.id} className={`${card.colSpan} `}>
                        <div className={`cardStyling p-4 h-100`}>
                            {card.topSpacing && <div className={styles.topSpacing}></div>}
                            <span className="card-subtitle">{card.subTitle}</span>
                            <h2 className="fw-semibold">{card.title}</h2>
                            {card.smallTitle && <h3 className="m-0 fw-semibold">{card.smallTitle}</h3>}
                            {card.description && <p className="aboutDesc pt-3">{card.description}</p> }
                            {card.items &&
                                <div>
                                <ul className={`${card.items.length === 2 ? 'row-cols-lg-2' : 'row-cols-lg-4'} row-cols-2 list-unstyled row gx-0 gy-4 py-1 m-0`}>
                                    {card.items.map((item) => (
                                        <li className="d-flex flex-column align-items-center gap-2" key={item.id}>
                                            <div className="cardIcon">
                                                <i className={`${item.listIcon} `}></i>
                                            </div>
                                            <div className="text-center">
                                                <p className=""> {item.listTitle}</p>
                                                <span className="description">{item.listDesc}</span>
                                            </div>

                                        </li>
                                    ))}
                                </ul>
                                </div>
                            }
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}