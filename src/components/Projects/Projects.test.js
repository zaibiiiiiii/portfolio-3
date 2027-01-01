import React from 'react';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import Projects from './Projects';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
globalThis.IntersectionObserver = class IntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
};
window.matchMedia = window.matchMedia || (() => ({
  matches: false,
  addListener() {},
  removeListener() {},
  addEventListener() {},
  removeEventListener() {},
}));

describe('projects gallery', () => {
  let container;
  let root;

  const render = () => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
    act(() => {
      root.render(<Projects />);
    });
  };

  const openCase = (name) => {
    let card;
    act(() => {
      card = [...container.querySelectorAll('.case-card')].find((el) =>
        el.textContent.includes(name)
      );
      card.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });
  };

  beforeEach(render);

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  test('renders four sliding case cards with names and tags only', () => {
    const cards = container.querySelectorAll('.case-card');
    expect(cards.length).toBe(8); // two marquee clones of four cases
    expect(container.querySelectorAll('.case-card__name').length).toBe(8);
    expect(container.textContent).toContain('Novus Guard Control');
    expect(container.textContent).toContain('Novus Guard Pro');
    expect(container.textContent).toContain('Rayan Driving Instructor');
    expect(container.textContent).toContain('Optima AI Factory');
    // Landing shows no paragraph case copy
    expect(container.querySelector('.case-modal')).toBeNull();
  });

  test('clicking a case card opens the full case study in a modal', () => {
    openCase('Novus Guard Control');

    expect(container.querySelector('.case-modal')).toBeTruthy();
    expect(container.querySelector('.case-modal__name').textContent).toBe('Novus Guard Control');
    expect(
      container.querySelector('a[href="https://apps.apple.com/us/app/novus-control/id1464115021"]')
    ).toBeTruthy();
    expect(
      container.querySelector('a[href="https://play.google.com/store/apps/details?id=com.novus.novuscontrol&hl=en"]')
    ).toBeTruthy();
    expect(container.querySelectorAll('.case-modal__feature').length).toBe(3);
    expect(container.querySelector('.case-modal__lens')).toBeTruthy();
  });

  test('Optima opens with its workflow instead of a gallery', () => {
    openCase('Optima AI Factory');

    expect(container.querySelector('.case-modal__name').textContent).toBe('Optima AI Factory');
    expect(container.querySelectorAll('.case-modal__workflow-step').length).toBe(5);
    expect(container.querySelector('.case-modal__lens')).toBeNull();
    expect(container.textContent).toContain('Verify, review, and learn');
  });

  test('the gallery inside the modal swaps screens when a thumbnail is selected', () => {
    openCase('Novus Guard Control');

    const lensImage = () =>
      container.querySelector('.case-modal__device .lens__image');
    expect(lensImage().alt).toBe('Novus Guard Control app screen: Secure sign-in');
    expect(container.querySelectorAll('.case-modal__thumb').length).toBe(17);

    const thumb = container.querySelector(
      'button[aria-label="Show Novus Guard Control Module shortcuts"]'
    );
    act(() => {
      thumb.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });

    expect(lensImage().alt).toBe('Novus Guard Control app screen: Module shortcuts');
  });

  test('chips open the remaining products and link out to web work', () => {
    expect(container.textContent).toContain('LDS E-Invoicing System');
    expect(container.textContent).toContain('Foods Spot');
    expect(container.textContent).toContain('Al-Madina');

    act(() => {
      const chip = [...container.querySelectorAll('button.projects__chip')].find((el) =>
        el.textContent.includes('LDS')
      );
      chip.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });

    expect(container.querySelector('.case-modal__name').textContent).toBe('LDS E-Invoicing System');
    expect(
      container.querySelector('a[href="https://github.com/zaibiiiiiii/LDS-"]')
    ).toBeTruthy();

    act(() => {
      container.querySelector('.case-modal__close').dispatchEvent(
        new MouseEvent('click', { bubbles: true })
      );
    });

    act(() => {
      const chip = [...container.querySelectorAll('button.projects__chip')].find((el) =>
        el.textContent.includes('Foods Spot')
      );
      chip.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });

    expect(
      container.querySelector('a[href="https://github.com/zaibiiiiiii/FoodsSpot"]')
    ).toBeTruthy();

    expect(
      container.querySelector('a[href="https://dsi-hospital.vercel.app/"]')
    ).toBeTruthy();
  });
});
