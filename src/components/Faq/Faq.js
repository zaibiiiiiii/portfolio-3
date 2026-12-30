import { faqs } from '../../utils/data';
import './Faq.css';

const Faq = () => (
  <section id="faq" className="faq">
    <div className="faq__inner">
      <div className="faq__header">
        <p className="section-label">
          <span className="section-label__index" aria-hidden="true">07</span>
          FAQ
        </p>
        <h2 className="section-title">Questions I&apos;m usually asked</h2>
      </div>

      <div className="faq__list">
        {faqs.map((item) => (
          <details className="faq__item" key={item.question}>
            <summary>
              {item.question}
              <span className="faq__chevron" aria-hidden="true">
                +
              </span>
            </summary>
            <p className="faq__answer">{item.answer}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default Faq;
