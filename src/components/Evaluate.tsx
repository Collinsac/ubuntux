import React from "react";

type Props = {
  show?: boolean;
};
// orange  FCC062, FBB03B
// blue 2A2D9D, 21237B
const Evaluate = () => {
  const Eval = (props: Props) => {
    return (
      <div className="flex flex-col gap-2 ">
        <p className="font-semibold">Send From</p>
        <div className="flex sm:flex-row flex-col gap-3 ">
          <input
            type="text"
            placeholder="CM +237"
            className="max-w-20  outline-none border border-gray-400 text-xs rounded-md p-3"
          />
          <input
            type="text"
            placeholder="Amount"
            className="min-w-0 outline-none border border-gray-400 text-xs rounded-md p-3"
          />
        </div>
        {props.show && (
          <p className="text-xs mt-14">
            Ubuntu-x only charges 1% of all transactions less than 50000 FCFA
          </p>
        )}
      </div>
    );
  };
  return (
    <div>
      <h2 className="text-center text-4xl font-semibold">
        We help you evaluate
      </h2>

      <p className="text-center font-semibold mb-8 mt-4">
        With this real-time calculator
      </p>

      <div className="bg-gradient-to-r from-[#2A2D9D] to-[#FCC062] p-0.5 rounded-lg">
        <div className="bg-white rounded-md py-16">
          <div className="md:flex p-3 mx-auto md:max-w-[1100px] w-fit gap-x-6 justify-evenly">
            <Eval show />

            <Eval />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Evaluate;
