import { Component } from 'react';
import styles from './AgencyCard.module.sass';

export default class AgencyCard extends Component {
  render () {
    const { icon, title, text } = this.props;

    return (
      <article className={styles.card}>
        <div className={styles.iconBox}>{icon}</div>
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.cardText}>{text}</p>
      </article>
    );
  }
}