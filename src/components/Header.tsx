import { useEffect, useState } from "react";
import { animated, useReducedMotion, useSpring } from "@react-spring/web";
import TpuLogo from "./TpuLogo";
import PrimaryButton from "./PrimaryButton";
import { springGentle } from "../constants";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion() === true;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const entrance = useSpring({
    from: { opacity: 0, y: -24 },
    to: { opacity: 1, y: 0 },
    config: { mass: 1, tension: 170, friction: 22 },
    immediate: reduce,
  });

  // «Пилюля» непрозрачная; после скролла на пружине меняется только тень.
  const pill = useSpring({
    s: scrolled ? 1 : 0,
    config: springGentle,
    immediate: reduce,
  });

  const pillStyle = {
    boxShadow: pill.s.to({
      range: [0, 1],
      output: [
        "0 10px 40px -15px rgba(0,0,0,0.35)",
        "0 10px 40px -10px rgba(0,0,0,0.18)",
      ],
    }),
  };

  return (
    <animated.header
      style={entrance}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-6 sm:pt-[max(1rem,env(safe-area-inset-top))]"
    >
      <animated.div
        style={pillStyle}
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl border border-black/[0.06] bg-white px-4 py-2.5 sm:px-6"
      >
        <a
          href="https://tpu.ru/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Томский политехнический университет – перейти на tpu.ru"
          className="group"
        >
          <TpuLogo className="h-8 w-auto sm:h-10" />
        </a>

        <nav aria-label="Разделы страницы" className="hidden lg:block">
          <ul className="flex items-center gap-6">
            <li>
              <a href="#benefits" className="text-sm font-bold text-neutral-600 transition-colors hover:text-brand-600">
                Преимущества
              </a>
            </li>
            <li>
              <a href="#steps" className="text-sm font-bold text-neutral-600 transition-colors hover:text-brand-600">
                Как это работает
              </a>
            </li>
            <li>
              <a href="#faq" className="text-sm font-bold text-neutral-600 transition-colors hover:text-brand-600">
                Вопросы
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-3 sm:gap-8">
          <div className="hidden text-right leading-tight sm:block">
            <a
              href="tel:+73822701777"
              className="block text-[15px] font-extrabold text-ink transition-colors hover:text-brand-600"
            >
              +7 (3822) 701-777
            </a>
            <a
              href="mailto:drobysheva_aa@tpu.ru"
              className="block text-xs font-medium text-neutral-500 transition-colors hover:text-brand-600"
            >
              drobysheva_aa@tpu.ru
            </a>
          </div>
          <PrimaryButton href="#apply" className="px-3.5 py-2 text-[13px] sm:px-5 sm:py-2.5 sm:text-sm">
            Отправить заявку
          </PrimaryButton>
        </div>
      </animated.div>
    </animated.header>
  );
}
