import React from 'react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <>
      <footer className={`${styles.footerTop} text-white text-center py-5`}>
        <div className="container">
          <div className="row gy-4">
            <div className="col-md-4">
              <h4 className="text-uppercase fw-bold mb-3">Location</h4>
              <p>2215 John Daniel Drive</p>
              <p>Clark, MO 65243</p>
            </div>

            <div className="col-md-4">
              <h4 className="text-uppercase fw-bold mb-3">Around The Web</h4>
              <div className="d-flex justify-content-center gap-3">
                <a href="#" className={`${styles.iconCircle}`}>
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" className={`${styles.iconCircle}`}>
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#" className={`${styles.iconCircle}`}>
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a href="#" className={`${styles.iconCircle}`}>
                  <i className="fas fa-globe"></i>
                </a>
              </div>
            </div>

            <div className="col-md-4">
              <h4 className="text-uppercase fw-bold mb-3">About Freelancer</h4>
              <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
            </div>
          </div>
        </div>
      </footer>

      <div className={`${styles.footerBottom} text-white text-center py-3`}>
        <p className="mb-0">Copyright © Your Website 2021</p>
      </div>
    </>
  );
}
