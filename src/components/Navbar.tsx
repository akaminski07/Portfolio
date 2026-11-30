import styles from './Navbar.module.scss';
import { navList } from '../data/navData.ts';
/* import CV  from '../assets/Adrian_Kaminski_CV.pdf'; */
import { useState, useEffect, } from 'react';

export function Navbar() {
    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
        e.preventDefault();

        const element = document.getElementById(targetId);
        if(element){
            element.scrollIntoView({behavior: 'smooth'});
        }

        if (targetId === 'home'){
            window.scrollTo({
                top: 0,
                behavior: 'smooth',
            })
        }
    };


    const [activeSection, setActiveSection] = useState<string>('home');
    useEffect(() => {
        const sectionElements = navList
            .map((id) => document.getElementById(id))
            .filter((el): el is HTMLElement => el !== null);

        const observerOptions = {
            root: null,
            threshold: 0,
            rootMargin: '-50% 0px -50% 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        }, observerOptions);
        sectionElements.forEach((el) => observer.observe(el));
        return () => {
            sectionElements.forEach((el) => observer.unobserve(el));
        };
    }, []);

    return (



            <div className="container-fluid py-2 mt-2 navStyling px-4">
                <div className="row w-100 align-items-center m-0">

                    <div className="col-6 col-lg-4 p-0 d-flex align-items-center">
                        <a href="/public" className="nav-link">
                            Adrian Kaminski
                        </a>
                    </div>
                    <div className="col-6 d-lg-none p-0 text-end">
                        <button
                            className="navbar-toggler"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#navbarNav"
                            aria-controls="navbarNav"
                            aria-expanded="false"
                            aria-label="Toggle navigation"
                        >
                            <span className="navbar-toggler-icon"></span>
                        </button>
                    </div>
                    <div className="collapse navbar-collapse col-12 col-lg-8 p-0" id="navbarNav">
                        <div className="row w-100 align-items-center my-3 my-lg-0 m-0">

                            <div className="col-12 col-lg-6 text-center">
                                <ul className="navbar-nav justify-content-center gap-lg-3">
                                    {navList.map((nav) =>
                                    <li key={nav} className="nav-item">
                                        <a className={`nav-link text-capitalize ${activeSection === nav ? styles.navActive : ''}`}
                                           href={nav}
                                           onClick={(e) => handleScroll(e, nav)} >
                                            {nav}
                                        </a>
                                    </li>
                                    )
                                    }
                                </ul>
                            </div>
                            <div className="col-12 col-lg-6 text-center text-lg-end mt-3 mt-lg-0 p-0">
                                    <a href={navList[3]}
                                       onClick={(e) => handleScroll(e, navList[3])}
                                       className="btn  text-nowrap btn-primary text-light fw-semibold px-4 btn-glow">Let's Talk</a>
                            </div>
                        </div>
                    </div>

                </div>
            </div>


    )
}

