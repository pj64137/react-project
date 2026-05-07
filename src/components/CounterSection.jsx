import React, { useEffect, useState } from "react";

export default function CounterSection() {

  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);
  const [count3, setCount3] = useState(0);

  useEffect(() => {

    // Counter 1
    let c1 = 0;
    const t1 = setInterval(() => {
      c1 += 100;
      setCount1(c1);
      if (c1 >= 10000) clearInterval(t1);
    }, 10);

    // Counter 2
    let c2 = 0;
    const t2 = setInterval(() => {
      c2 += 1;
      setCount2(c2);
      if (c2 >= 50) clearInterval(t2);
    }, 50);

    // Counter 3
    let c3 = 0;
    const t3 = setInterval(() => {
      c3 += 1;
      setCount3(c3);
      if (c3 >= 99) clearInterval(t3);
    }, 30);

  }, []);

  return (
    <section className="bg-gray-200 py-12">

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">

        {/* Counter 1 */}
        <div>
          <h2 className="text-4xl font-bold text-black">
            {count1}+
          </h2>
          <p className="text-lg text-gray-700 mt-2">
            Shipments Delivered
          </p>
        </div>

        {/* Counter 2 */}
        <div>
          <h2 className="text-4xl font-bold text-black">
            {count2}+
          </h2>
          <p className="text-lg text-gray-700 mt-2">
            Cities Covered
          </p>
        </div>

        {/* Counter 3 */}
        <div>
          <h2 className="text-4xl font-bold text-black">
            {count3}%
          </h2>
          <p className="text-lg text-gray-700 mt-2">
            On-Time Delivery
          </p>
        </div>

      </div>

    </section>
  );
}