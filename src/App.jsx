
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import BlackPepper from '/black pepper.png'

import './App.css'
import { useEffect, useRef } from 'react'
import { animate, createScope, createTimeline, splitText, spring, stagger, utils } from 'animejs'

function App() {
  const firstSection = useRef();
  const firstSectionScope = useRef();
  const secondSection = useRef();
  const secondSectionScope = useRef();
  const secondParagraph = useRef();


  useEffect(() => {
    // First Segment Animation
    firstSectionScope.current = createScope({
      root: firstSection.current
    }).add(() => {
      // Fade in animation
      const parameter = {
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 1000,
        easing: "easeOutQuad",
        delay: 300,
      }
      const firstAnimation = animate('#logo-container', parameter);

      // logo animation
      const [$firstLogo, $secondLogo] = utils.$('.moving-logo')
      const timelineParameter = {
        default: {
          // tween parameters
          ease: 'out(4)',
          // playback settings
          duration: 650
        },
        // playback settings
        autoplay: true,
      }
      const firstLogoParameter = {
        x: [0, 150, 120, 200],
        y: [0, -400, -200, 100],
        duration: 3000,
        easing: "easeInOutQuad",
        alternate: true,
        loop: true,
      }
      const secondLogoParameter = {
        x: [0, -150, -120, -200],
        y: [0, 120, -300, 100],
         
        duration: 3000,
        easing: "easeInOutQuad",
        loop: true,
        alternate: true,
        delay: 500,
      }
      
      const { words } = splitText('#first', {
        words: { wrap: 'clip' },
      });
      const wordsParameter = {
        y: { to: ['-100%', '0%'] },
        loop: true,
        alternate: true,
        loopDelay: 1000,
        delay: stagger(250)
      };
      
      createTimeline(timelineParameter)
        .sync(firstAnimation)
        .add($firstLogo, firstLogoParameter, '<<')
        .add($secondLogo, secondLogoParameter, '<<')
        .add(words, wordsParameter, '<<')
    });

    secondSectionScope.current = createScope({
      root: secondSection.current
    }).add(() => {
       const parameters = {
        ease: 'inOut(3)',
        duration: 650,
        y: [30, -20],
        x: [20, -30],
        loop: true,
        alternate: true,
        delay: stagger(500),
      }
      animate('.circle', parameters);

   

      const herbParameter = {
        ease: 'inOut(3)',
        duration: 650,
        scale: [0.8, 1.2],
        loop: true,
        alternate: true,
        delay: stagger(500),
      }
      animate('#herb', herbParameter);

      const secondTitleParameter = {
        ease: spring({
            bounce: 0.65,
            duration: 400
          }),
        duration: 1000,
        loopDelay: 1000,
        x: ['-100%', '0%'],
        loop: true,
      }
      animate('#second-title', secondTitleParameter);

       const secondParagraphParameter = {
        ease: spring({
            bounce: 0.65,
            duration: 400
          }),
        duration: 1000,
        loopDelay: 500,
         y: ['-100%', '0%'],
        delay: stagger(5),
        loop: true,
      }
      const { chars } = splitText(secondParagraph.current, {
        chars: { wrap: 'clip' }
      });
      animate(chars, secondParagraphParameter);
    })
    
    return () => {
      secondSectionScope.current.revert();
      firstSectionScope.current.revert();
    };
  }, [])
  

  return (
    <>
      <section ref={firstSection} className="h-screen p-9 flex">
        <div id='logo-container' className='shrink flex flex-col justify-between py-32'>
          <h3 className='text-4xl'>Powered by:</h3>
          <div className='flex justify-center px-48 items-center'>
            <a className='moving-logo' href="https://vite.dev" target="_blank">
              <img src={viteLogo} className="logo w-32" alt="Vite logo" />
            </a>
            <a className='moving-logo' href="https://react.dev" target="_blank">
              <img src={reactLogo} className="logo react w-32" alt="React logo" />
            </a>
          </div>
        </div>
        <div className='flex-1 grow flex flex-col justify-center'>
          <h1 id='first' className='text-6xl font-bold text-center'>Welcome to Animation Demo </h1>
        </div>
      </section>

      <section ref={secondSection} className="h-screen flex p-9">
        <div className='flex-1 p-24 flex flex-col justify-center'>
          <h2 id='second-title' className='text-5xl font-semibold text-left'>Pioneering expertise.</h2>
          <p ref={secondParagraph} className='font-normal text-left mt-2'>
            We spot and assess all kinds of by-products from the
            agri-food industry, to turn them into high-quality,
            competitive & sustainable ingredients.
            With over 1500 by-product deposits characterized, our
            proprietary database enables unmatched precision to
            guarantee industry standards specifications. Hubcycle is
            the first company using only by-products raw materials to
            be GFSI (FSSC22000) certified.
          </p>
        </div>
        <div className='flex-1 flex justify-center items-center relative'>
          <div id='herb' className='w-2/3 h-1/2 bg-white rounded-md p-9 flex flex-col items-center justify-between z-10'>
            <div>
              <h3 className='text-3xl text-orange-500 font-semibold text-left'>Spices & Herbs</h3>
              <p className='text-base text-orange-500 font-medium text-left mt-2'> Black pepper – 20% cheaper than the market average</p>
            </div>
            <img src={BlackPepper} className="w-64 object-contain shrink" alt="Vite logo" />
          </div>
          <div className='circle w-72 h-72 left-0 bottom-0 z-0 rounded-full bg-teal-800 absolute opacity-70' />
          <div className='circle w-48 h-48 right-0 top-24 z-0 rounded-full bg-teal-800 absolute opacity-70' />
        </div>
      </section>
      <section className="h-screen flex flex-col justify-center items-center p-9">
        <h2 className='text-center font-bold text-9xl mb-16'>Terima Kasih</h2>
        <h2 className='text-center font-bold text-9xl'>🙏🏻</h2>
      </section>
    </>
  )
}

export default App
