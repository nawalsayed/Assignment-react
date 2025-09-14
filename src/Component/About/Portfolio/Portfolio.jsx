import React from 'react';
import styles from './Portfolio.module.css';

import img1 from "../../../assets/10001.png";
import img2 from "../../../assets/10002.png";
import img3 from "../../../assets/10003.png";

const Portfolio = () => {
  return (
    <section className="py-5 text-center">
      <h2 className="fw-bold text-uppercase">Portfolio Component</h2>
      <div className={styles.starLine}>
        <span className={styles.line}></span>
        <i className="fas fa-star mx-2"></i>
        <span className={styles.line}></span>
      </div>

      <div className="container mt-5">
        <div className="row g-4">
          {[img1, img2, img3, img1, img2, img3].map((img, index) => (
            <div className="col-md-4" key={index}>
              <div className={`${styles.card} ${styles[`bg${(index % 3) + 1}`]}`}>
                <img src={img} alt={`portfolio ${index + 1}`} className="img-fluid" />
                <div className={styles.overlay}>
                  <i className="fas fa-plus"></i>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
