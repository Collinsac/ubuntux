import { ChevronDown } from "lucide-react";
import React from "react";

type Props = {
  id: number;
  question: string;
  answer: string;
};

const Faq = () => {
  const FaqComp = (props: Props) => {
    return (
      <div className="py-3">
        <div className="flex justify-between items-center">
          <h3 className="font-semibold sm:text-base text-sm">{props.question}</h3>
          <ChevronDown size={15} />
        </div>
        {false && (
          <p className="pt-5">
            Our return policy lasts 30 days. If 30 days have gone by since your
            purchase, unfortunately we can’t offer you a refund or exchange.
          </p>
        )}
      </div>
    );
  };

  const FaqData: Props[] = [
    {
      id: 1,
      question: "How do I create an account?",
      answer: "",
    },
    {
      id: 2,
      question: "What fees do you charge for transfers?",
      answer: "",
    },
    {
      id: 3,
      question: "How long do transfers take?",
      answer: "",
    },
    {
      id: 4,
      question: "Is Ubuntux secure?",
      answer: "",
    },
    {
      id: 5,
      question: "Which cryptocurrencies can I exchange?",
      answer: "",
    },
    {
      id: 6,
      question: "How do virtual cards work?",
      answer: "",
    },
  ];
  return (
    <div className="py-16">
      <h2 className="text-center text-4xl font-semibold">
        Frequently <span className="text-[#FCC062]">Asked</span> Questions
      </h2>

      <p className="text-center font-semibold mb-8 mt-4">
        Most asked questions from our users
      </p>

      <div className="mx-auto max-w-[1000px] pt-5">

        {
            FaqData.map((faq) => (
              <FaqComp key={faq.id} {...faq} />
            ))
        }
      </div>
    </div>
  );
};

export default Faq;
