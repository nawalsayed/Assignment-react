import React from 'react';
import styles from './About.module.css'; // CSS Module

export default function About() {
  return (
    <section className={`${styles.aboutSection} text-white text-center py-5`}>
      <div className="container">
        <h2 className="text-uppercase fw-bold">About Component</h2>
        <div className={`d-flex justify-content-center align-items-center my-4`}>
          <div className={styles.line}></div>
          <i className="fas fa-star mx-3"></i>
          <div className={styles.line}></div>
        </div>
        <div className="row justify-content-center">
          <div className="col-md-5">
            <p className="lead">
              Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
            </p>
          </div>
          <div className="col-md-5">
            <p className="lead">
              Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
