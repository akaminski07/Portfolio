import { navList }  from "../data/navData.ts";
import styles from "./Hero.module.scss";
import {socialLinks} from "../data/socialData.ts";

export function Footer() {

    const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();

        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            });

            if (id === 'home'){
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth',
                })
            }
        }
    };

    return(


        <div className={'sectionSpacing container-fluid '}>
            <div className={`row gx-5 pt-5 footer-border d-flex justify-content-between`}>

                <div className={`col-12 col-lg-7`}>
                    <h2 className={`fs-2 pb-1`}>Adrian Kaminski</h2>
                    <p className={`description`}>Thanks for exploring my work! Built with React, TypeScript, and clean code principles. Open for internships and exciting software projects.</p>
                    <div
                        className={`d-flex pt-4 pt-lg-5 gap-2`}>
                        {socialLinks.map((link) => (
                            <a
                                key={link.id}
                                href={link.url}
                                target={link.url.startsWith('http') ? '_blank' : undefined}
                                rel={link.url.startsWith('http') ? 'noreferrer' : undefined}
                                className={`${styles.heroSocials} btn fs-5 btn-outline-light d-inline-flex align-items-center justify-content-center`}
                                aria-label={link.name}
                            >
                                <i className={link.icon}></i>
                            </a>
                        ))}
                    </div>
                </div>

                <div className={`col-12 col-lg-3 pt-5 pt-lg-0 text-md-end`}>

                    <h2 className={`fs-3 pb-2 text-capitalize fw-semibold`}>Quick Links</h2>
                    <ul className={`list-unstyled text-capitalize d-flex flex-column gap-2`}>
                        {navList.map((i) => (
                            <li key={i} className={`nav-item`}>
                                <a
                                    href={i}
                                    onClick={(e) => {
                                        handleScrollTo(e, i)
                                    }}
                                    className={`nav-link text-muted`}> {i} </a>
                            </li>
                        ))}
                    </ul>
                </div>


            </div>

        </div>
    )
}