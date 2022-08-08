import { useState } from "react";
import { faqData } from "../constants";
import styles from "../style";

const FAQItem = ({ question, answer, isOpen, onClick }) => (
  <div
    className={`flex-1 flex flex-col mb-4 rounded-[20px] cursor-pointer transition-all duration-300 ${
      isOpen ? "bg-black-gradient box-shadow" : "bg-transparent hover:bg-black-gradient"
    }`}
    onClick={onClick}
  >
    <div className="flex flex-row justify-between items-center px-8 py-6">
      <h4 className="font-poppins font-semibold text-white text-[18px] leading-[28px] flex-1">
        {question}
      </h4>
      <div
        className={`w-[28px] h-[28px] rounded-full ${styles.flexCenter} bg-dimBlue ml-4 flex-shrink-0 transition-transform duration-300 ${
          isOpen ? "rotate-180" : "rotate-0"
        }`}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7 1V13M1 7H13"
            stroke="#5CE1E6"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`transition-opacity duration-300 ${isOpen ? "opacity-0" : "opacity-100"}`}
          />
          <path
            d="M1 7H13"
            stroke="#5CE1E6"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
    <div
      className={`overflow-hidden transition-all duration-300 ${
        isOpen ? "max-h-[300px] opacity-100" : "max-h-0 opacity-0"
      }`}
    >
      <p className="font-poppins font-normal text-dimWhite text-[16px] leading-[26px] px-8 pb-6">
        {answer}
      </p>
    </div>
  </div>
);

const FAQ = () => {
  const [openId, setOpenId] = useState("faq-1");

  const handleToggle = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className={`${styles.paddingY} ${styles.flexCenter} flex-col`}>
      <div className="absolute z-[0] w-[60%] h-[60%] -right-[50%] rounded-full blue__gradient bottom-40" />

      <div className="w-full flex justify-between items-center md:flex-row flex-col sm:mb-16 mb-6 relative z-[1]">
        <h2 className={styles.heading2}>
          Frequently Asked <br className="sm:block hidden" /> Questions
        </h2>
        <div className="w-full md:mt-0 mt-6">
          <p className={`${styles.paragraph} text-left max-w-[450px]`}>
            Everything you need to know about PayFlow. Can't find the answer
            you're looking for? Reach out to our support team.
          </p>
        </div>
      </div>

      <div className="w-full relative z-[1]">
        {faqData.map((item) => (
          <FAQItem
            key={item.id}
            question={item.question}
            answer={item.answer}
            isOpen={openId === item.id}
            onClick={() => handleToggle(item.id)}
          />
        ))}
      </div>
    </section>
  );
};

export default FAQ;
