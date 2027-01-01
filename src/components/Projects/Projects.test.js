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

describe('project gallery widget', () => {
  let container;
  let root;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
    act(() => {
      root.render(<Projects />);
    });
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  test('renders a phone preview and real app store links for published apps', () => {
    // Control and Pro keep the lens device; Rayan renders a card stack.
    expect(container.querySelectorAll('.app-project__device').length).toBe(2);
    expect(container.querySelectorAll('.app-project__caption').length).toBe(2);
    expect(container.querySelectorAll('.card-stack__card').length).toBeGreaterThanOrEqual(4);
    expect(
      container.querySelector(
        'a[href="https://apps.apple.com/us/app/novus-control/id1464115021"]'
      )
    ).toBeTruthy();
    expect(
      container.querySelector(
        'a[href="https://play.google.com/store/apps/details?id=com.novusguard&hl=en"]'
      )
    ).toBeTruthy();
    expect(
      container.querySelectorAll('.app-project__stores').length
    ).toBe(2);
  });

  test('highlights distinctive app capabilities and keeps deeper implementation notes expandable', () => {
    expect(container.querySelectorAll('.app-project__feature').length).toBe(13);
    expect(container.textContent).toContain('Checkpoint verification without geofencing');
    expect(container.textContent).toContain('Indoor positioning and 3D routes');
    expect(container.textContent).toContain('Wearable safety integrations');
    expect(container.textContent).toContain('Site cameras without GPS');
    expect(container.querySelectorAll('.app-project__details').length).toBe(4);
    expect(container.querySelector('.app-project__details').open).toBe(false);
  });

  test('features Optima AI Factory with a grounded, reviewable delivery workflow', () => {
    expect(container.textContent).toContain('Optima AI Factory');
    expect(container.querySelectorAll('.app-project').length).toBe(4);
    expect(container.querySelectorAll('.app-project__name')[0].textContent).toBe('Optima AI Factory');
    expect(container.querySelector('.app-project__workflow')).toBeTruthy();
    expect(container.textContent).toContain('Repository-grounded agents');
    expect(container.textContent).toContain('GLiNER helps match a task');
    expect(container.textContent).toContain('Optima and subagents over MCP');
    expect(container.textContent).toContain('Verify, review, and learn');
    expect(container.textContent).toContain('Repository-grounded agents');
    expect(container.textContent.toLowerCase()).toContain('isolated docker sandboxes');
  });

  test('changes the featured screenshot when a thumbnail is selected', () => {
    const galleryProject = [...container.querySelectorAll('.app-project')].find(
      (project) => project.querySelector('.app-project__thumb')
    );
    const screenshot = galleryProject.querySelector('.app-project__device-screen .lens__image');
    const thumbnail = galleryProject.querySelector(
      'button[aria-label="Show Novus Guard Control Module shortcuts"]'
    );

    expect(screenshot.alt).toBe(
      'Novus Guard Control app screen: Secure sign-in'
    );
    expect(galleryProject.querySelectorAll('.app-project__thumb').length).toBe(17);
    expect(thumbnail.getAttribute('aria-pressed')).toBe('false');
    expect(thumbnail.getAttribute('aria-label')).toBe(
      'Show Novus Guard Control Module shortcuts'
    );

    act(() => {
      thumbnail.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });

    expect(galleryProject.querySelector('.app-project__device-screen .lens__image').alt).toBe(
      'Novus Guard Control app screen: Module shortcuts'
    );
    expect(
      galleryProject.querySelector(
        'button[aria-label="Show Novus Guard Control Module shortcuts"]'
      ).getAttribute('aria-pressed')
    ).toBe('true');
  });

  test('shows code-backed patrol and control-room capabilities', () => {
    expect(container.textContent).toContain('floor plans');
    expect(container.textContent).toContain('remaining route');
    expect(container.textContent).toContain('nearest waypoint');
    expect(container.textContent).toContain('room, door, and stair detection');
    expect(container.textContent).toContain('3D previews');
    expect(container.textContent).toContain('RSSI-based WKNN');
    expect(container.textContent).toContain('J-Style 2208A/V1S');
    expect(container.textContent).toContain('Eview 4G pendants');
    expect(container.textContent).toContain('IP cameras and NVRs');
    expect(container.textContent).toContain('without needing GPS');
    expect(container.textContent).toContain('release-dependent');
  });

  test('renders the added public projects and their source links', () => {
    expect(container.textContent).toContain('Foods Spot');
    expect(container.textContent).toContain('Al-Madina');
    expect(
      container.querySelector('a[href="https://github.com/zaibiiiiiii/FoodsSpot"]')
    ).toBeTruthy();
    expect(
      container.querySelector('a[href="https://github.com/zaibiiiiiii/LDS-"]')
    ).toBeTruthy();
    expect(
      container.querySelector('a[href="https://github.com/zaibiiiiiii/Al-Madina"]')
    ).toBeTruthy();
  });
});
