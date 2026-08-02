import React, { useEffect, useState, useRef } from 'react';
import { Award, Scale, Users, Calendar } from 'lucide-react';

export const Statistics: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const statsData = [
    {
      icon: Award,
      target: 2015,
      suffix: '',
      label: 'ESTABLISHED YEAR',
      subtext: 'A Decade of Local Trust',
      color: 'text-[#C62828]'
    },
    {
      icon: Scale,
      target: 100,
      suffix: '+ KG',
      label: 'DAILY FRESH SUPPLY',
      subtext: '6 AM Morning Arrival',
      color: 'text-amber-400'
    },
    {
      icon: Users,
      target: 1000,
      suffix: '+',
      label: 'REGULAR CUSTOMERS',
      subtext: 'Families, Hotels & Dhabas',
      color: 'text-white'
    },
    {
      icon: Calendar,
      target: 365,
      suffix: ' DAYS',
      label: 'SERVICE AVAILABILITY',
      subtext: 'Open Every Single Day',
      color: 'text-emerald-400'
    }
  ];

  return (
    <section
      ref={sectionRef}
      className="py-24 bg-black text-white relative overflow-hidden border-y border-white/10 font-['Poppins']"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {statsData.map((stat, idx) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={idx}
                className="space-y-3 p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-black/50 border border-white/10">
                    <IconComponent className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">
                    METRIC #{idx + 1}
                  </span>
                </div>

                <div className="text-5xl sm:text-6xl font-black tracking-tighter text-white font-['Poppins']">
                  {isVisible ? (
                    <Counter target={stat.target} suffix={stat.suffix} />
                  ) : (
                    `0${stat.suffix}`
                  )}
                </div>

                <div>
                  <div className="text-xs font-black uppercase tracking-widest text-[#C62828]">
                    {stat.label}
                  </div>
                  <div className="text-xs text-white/50 font-light mt-0.5">
                    {stat.subtext}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};


interface CounterProps {
  target: number;
  suffix: string;
}

const Counter: React.FC<CounterProps> = ({ target, suffix }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 30);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 30);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};
