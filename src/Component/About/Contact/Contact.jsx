// Contact.jsx
import React from "react";
import styles from "./Contact.module.css";

const Contact = () => {
  return (
    <section className="py-5 text-center">
      <h2 className="fw-bold text-uppercase">Contact Section</h2>
      <div className={styles.starLine}>
        <span className={styles.line}></span>
        <i className="fas fa-star mx-2"></i>
        <span className={styles.line}></span>
      </div>

      <div className="container mt-5 w-50 mx-auto">
        <form>
          <input type="text" placeholder="userName" className={`form-control ${styles.input} my-3`} />
          <input type="number" placeholder="userAge" className={`form-control ${styles.input} my-3`} />
          <input type="email" placeholder="userEmail" className={`form-control ${styles.input} my-3`} />
          <input type="password" placeholder="userPassword" className={`form-control ${styles.input} my-3`} />
          <button type="submit" className="btn btn-success mt-3">send Message</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
