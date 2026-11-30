import styles from './Hero.module.scss';
import {socialLinks} from "../data/socialData.ts";

export function Hero() {

    const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();

        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            });
        }
    };
    return (
        <div className={`${styles.heroContainer} min-vh-100 container-fluid pt-5 pt-md-0`}>
            <div className="row justify-content-center">
                <div className="col-12 col-lg-9 text-center">


                    <div
                        className="d-flex flex-column align-items-center w-100 justify-content-center gap-4 px-5 px-md-0">

                        <div>
                            <p className={`subtitle fw-semibold`}>WEB APP DEVELOPER</p>
                            <h1 className={`${styles.heroText}`}>Adrian Kaminski</h1>
                            <p className={`description`}>I'm a 4th year Software Developer student at SintLucas
                                Eindhoven,
                                creating clean, user-focused web experiences with modern frontend tech.</p>
                        </div>

                        <div className="d-flex flex-column flex-md-row gap-2 gap-lg-3 justify-content-center w-100">
                            <a
                                href="/public#contact"
                                className="btn btn-primary px-4 py-2 text-nowrap fw-semibold text-light"
                                onClick={(e) => {
                                    handleScrollTo(e, 'contact')
                                }}>Contact me</a>
                            <a href="/public"
                               className="btn btn-outline-primary px-4 fw-semibold text-nowrap py-2"
                               onClick={(e) => {
                                   handleScrollTo(e, 'projects')
                               }}
                            >My Projects ↓</a>
                        </div>

                        <div className={`d-flex align-items-center justify-content-center gap-2`}>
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
                </div>

            </div>

        </div>
    )

}