import React, { useEffect, useState } from 'react';
import styled from 'styled-components';

const Preloader = ({ onComplete }) => {
  const [animating, setAnimating] = useState(false);
  const [loaderVisible, setLoaderVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoaderVisible(false);
      setAnimating(true);
      setTimeout(() => onComplete(), 1000); // Allow animation to complete
    }, 2000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <StyledWrapper $animating={animating}>
      <div className="top-half"></div>
      <div className="bottom-half"></div>
      {loaderVisible && (
        <div className="spinner">
          <div />
          <div />
          <div />
          <div />
          <div />
          <div />
        </div>
      )}
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  overflow: hidden;

  .top-half {
    position: absolute;
    top: 0;
    left: 0;
    width: 100vw;
    height: 50vh;
    background-color: white;
    transform: ${({ $animating }) => $animating ? 'translateY(-100%)' : 'translateY(0)'};
    transition: transform 1s ease-in-out;
  }

  .bottom-half {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100vw;
    height: 50vh;
    background-color: white;
    transform: ${({ $animating }) => $animating ? 'translateY(100%)' : 'translateY(0)'};
    transition: transform 1s ease-in-out;
  }

  .spinner {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 70.4px;
    height: 70.4px;
    --clr: #97affd;
    --clr-alpha: rgba(151, 175, 253, 0.1);
    animation: spinner 1.6s infinite ease;
    transform-style: preserve-3d;
  }

  .spinner > div {
    background-color: var(--clr-alpha);
    height: 100%;
    position: absolute;
    width: 100%;
    border: 3.5px solid var(--clr);
  }

  .spinner div:nth-of-type(1) {
    transform: translateZ(-35.2px) rotateY(180deg);
  }

  .spinner div:nth-of-type(2) {
    transform: rotateY(-270deg) translateX(50%);
    transform-origin: top right;
  }

  .spinner div:nth-of-type(3) {
    transform: rotateY(270deg) translateX(-50%);
    transform-origin: center left;
  }

  .spinner div:nth-of-type(4) {
    transform: rotateX(90deg) translateY(-50%);
    transform-origin: top center;
  }

  .spinner div:nth-of-type(5) {
    transform: rotateX(-90deg) translateY(50%);
    transform-origin: bottom center;
  }

  .spinner div:nth-of-type(6) {
    transform: translateZ(35.2px);
  }

  @keyframes spinner {
    0% {
      transform: translate(-50%, -50%) rotate(45deg) rotateX(-25deg) rotateY(25deg);
    }
    50% {
      transform: translate(-50%, -50%) rotate(45deg) rotateX(-385deg) rotateY(25deg);
    }
    100% {
      transform: translate(-50%, -50%) rotate(45deg) rotateX(-385deg) rotateY(385deg);
    }
  }`;

export default Preloader;
