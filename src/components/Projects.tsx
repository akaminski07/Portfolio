import styles from './Projects.module.scss';
import { projects } from "../data/projectData.ts";
import React, { useState } from 'react';

export const Projects: React.FC = () => {

    const [activeProject, setActiveProject] = useState(projects[1]);

    return(
        <div className={`sectionSpacing container-fluid`}>
            <h2 className="subtitle">MY PROJECTS</h2>
            <div className="row gx-0">
                <div className="col-lg-5">
                    <ul className="pt-5 d-flex flex-column gap-3 list-unstyled">
                        {projects.map((p) => {
                            const isActive = activeProject.id === p.id;
                            return (
                                <li
                                    key={p.id}
                                    onClick={() => setActiveProject(p)}
                                    className={`${styles.projectButton} ${isActive ? styles.active : ''}`}
                                >
                                    <a className={styles.projectTitle}>{p.title}</a>
                                </li>
                            );
                        })}
                    </ul>
                </div>
                <div className="col-lg-7">
                    <div className={`${styles.previewCard} p-4 cardStyling`}>
                        {activeProject.image && (
                        <div className={`${styles.imgFrame} overflow-hidden`}>

                                <img
                                    src={activeProject.image}
                                    alt={activeProject.title}
                                    className="img-fluid w-100 rounded-3 object-fit-cover"
                                />

                        </div>
                                )}
                        {activeProject.tags && (
                            <div className="d-flex flex-wrap gap-2 mt-2 mb-3">
                                {activeProject.tags.map((tag, idx) => (
                                    <span key={idx}
                                          className={`${styles.projectTag} px-3 py-1 rounded-pill fw-semibold`}>
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}
                        <h3 className="h2 text-light fw-bold mb-3">{activeProject.title}</h3>
                        <p className="text-muted small mb-4">{activeProject.description}</p>
                        <div className="d-flex gap-4">
                            {activeProject.link && (
                                <a
                                    href={activeProject.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.projectLink}
                                >
                                    LIVE DEMO <i className="fa-solid fa-arrow-up-right-from-square ms-1"></i>
                                </a>
                            )}
                            {activeProject.repoLink && (
                                <a
                                    href={activeProject.repoLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.projectLink}
                                >
                                    VIEW REPOSITORY <i className="fa-brands fa-github ms-1"></i>
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}